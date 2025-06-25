import React, { useEffect, useRef, useState, useCallback, useContext } from 'react';
import axios from 'axios';
import { createChart, ColorType, CandlestickSeries } from 'lightweight-charts';
import GlobalTimer from './GlobalTimer';
import { SocketContext } from '../context/socketContext';

export default function LiveCandlestickChart() {
  const chartContainerRef = useRef();
  const chartRef = useRef();
  const candleSeriesRef = useRef();
  const currentPriceRef = useRef();
  const earliestTimeRef = useRef(null);

  const [candles, setCandles] = useState([]);
  const [lastPrice, setLastPrice] = useState(null);
  const [selectedCandle, setSelectedCandle] = useState(null);
  const [globalTimer, setGlobalTimer] = useState(0);

  // Use the context socket (connected to /public)
  const socket = useContext(SocketContext);

  // Callback from GlobalTimer component
  const handleTimerUpdate = useCallback((val) => {
    setGlobalTimer(val);
  }, []);

  const handleCandleUpdate = useCallback((newCandle) => {
    setCandles(prevCandles => {
      const index = prevCandles.findIndex(c => c.time === newCandle.time);
      if (index >= 0) {
        const updated = [...prevCandles];
        updated[index] = newCandle;
        return updated;
      } else {
        return [...prevCandles, newCandle];
      }
    });
  }, []);

  //  Fetch historical candles on mount
  useEffect(() => {
    const fetchHistoricalCandles = async () => {
      try {
        const res = await axios.get(`http://localhost:3000/candles/historicalCandles?days=2`);
        const raw = res?.data?.data || [];
        const formatted = raw.map(c => ({
          time: Math.floor(new Date(c.time).getTime() / 1000),
          open: parseFloat(c.open.toFixed(4)),
          high: parseFloat(c.high.toFixed(4)),
          low: parseFloat(c.low.toFixed(4)),
          close: parseFloat(c.close.toFixed(4)),
        }));

        setCandles(formatted);
        currentPriceRef.current = formatted.at(-1)?.close || 0;
        earliestTimeRef.current = formatted[0]?.time || 0;
      } catch (error) {
        console.error('Error loading historical candles:', error.message);
      }
    };

    fetchHistoricalCandles();
  }, []);

  //  Create chart and series
  useEffect(() => {
    const chart = createChart(chartContainerRef.current, {
      width: chartContainerRef.current.clientWidth,
      height: 500,
      layout: {
        background: { type: ColorType.Solid, color: '#1c1f2d' },
        textColor: '#fff',
      },
      grid: {
        vertLines: { color: '#2A2E39' },
        horzLines: { color: '#2A2E39' },
      },
      timeScale: {
        timeVisible: true,
        tickMarkFormatter: (time) => {
          const date = new Date(time * 1000);
          return `${date.getHours().toString().padStart(2, '0')}:${date.getMinutes().toString().padStart(2, '0')}`;
        },
      },
    });

    chartRef.current = chart;

    const candlestickSeries = chart.addSeries(CandlestickSeries, {
      upColor: '#01c301',
      downColor: '#EF5350',
      wickUpColor: '#26A69A',
      wickDownColor: '#EF5350',
      borderVisible: false,
    });

    candleSeriesRef.current = candlestickSeries;
    chart.timeScale().fitContent();

    // Crosshair Tooltip
    chart.subscribeCrosshairMove(param => {
      if (param.time) {
        const data = param.seriesData.get(candlestickSeries);
        if (data) {
          setSelectedCandle({ ...data, timestamp: new Date(param.time * 1000) });
        }
      }
    });

    const handleResize = () => {
      chart.applyOptions({ width: chartContainerRef.current.clientWidth });
    };

    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
      chart.remove();
    };
  }, []);

  //  Update chart data when `candles` state changes
  useEffect(() => {
    if (candleSeriesRef.current && candles.length) {
      // Remove duplicates by time
      const uniqueCandles = candles.filter((c, i, arr) =>
        i === 0 || c.time > arr[i - 1].time
      );
      candleSeriesRef.current.setData(uniqueCandles);
    }
  }, [candles]);

  //  Real-time updates via Socket.IO (use context socket)
  useEffect(() => {
    socket.on('newCandle', (newCandle) => {
      const formatted = {
        time: Math.floor(new Date(newCandle.time).getTime() / 1000),
        open: parseFloat(newCandle.open.toFixed(4)),
        high: parseFloat(newCandle.high.toFixed(4)),
        low: parseFloat(newCandle.low.toFixed(4)),
        close: parseFloat(newCandle.close.toFixed(4)),
      };
      handleCandleUpdate(formatted);
      currentPriceRef.current = formatted.close;
    });

    socket.on('latestCandle', (latest) => {
      const formatted = {
        time: Math.floor(new Date(latest.time).getTime() / 1000),
        open: parseFloat(latest.open.toFixed(4)),
        high: parseFloat(latest.high.toFixed(4)),
        low: parseFloat(latest.low.toFixed(4)),
        close: parseFloat(latest.close.toFixed(4)),
      };
      handleCandleUpdate(formatted);
      currentPriceRef.current = formatted.close;
    });

    return () => {
      socket.off('newCandle');
      socket.off('latestCandle');
    };
  }, [handleCandleUpdate, socket]);

  //  Animate the current price every second
  useEffect(() => {
    const interval = setInterval(() => {
      const last = candles.at(-1);
      const change = (Math.random() - 0.5) * 0.25;
      const price = parseFloat((currentPriceRef.current + change).toFixed(4));
      currentPriceRef.current = price;
      setLastPrice(price);

      const updated = {
        ...last,
        high: Math.max(last.high, price),
        low: Math.min(last.low, price),
        close: price,
      };
      setCandles(prev => [...prev.slice(0, -1), updated]);
    }, 1000);

    return () => clearInterval(interval);
  }, [candles]);

  return (
    <div className="flex-1">
      <div style={{ display: 'flex', justifyContent: 'space-between', color: '#fff', marginBottom: 10 }}>
        {/* <div>
          <h2>Live Trading Chart</h2>
          {selectedCandle && (
            <div style={{ fontSize: '12px' }}>
              O: {selectedCandle.open.toFixed(4)} | H: {selectedCandle.high.toFixed(4)} | L: {selectedCandle.low.toFixed(4)} | C: {selectedCandle.close.toFixed(4)} | Time: {selectedCandle.timestamp.toLocaleTimeString()}
            </div>
          )}
        </div> */}
        <div style={{ fontSize: 20, color: lastPrice > (candles[candles.length - 2]?.close || 0) ? '#01c301' : '#EF5350' }}>
          ₹ {lastPrice?.toFixed(4) || '---'}
          <div style={{ fontSize: 14, color: 'yellow', marginTop: 5 }}>
            Timer: 00:{globalTimer.toString().padStart(2, '0')}
          </div>
        </div>
      </div>

      <div ref={chartContainerRef} style={{
        width: '100%',
        height: 'calc(100vh - 220px)',
        border: '1px solid #2A2E39',
        borderRadius: '4px',
      }} />

      <GlobalTimer onTick={handleTimerUpdate} onCandleUpdate={handleCandleUpdate} />
    </div>
  );
}
