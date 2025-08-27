import React, { useEffect, useRef, useState, useCallback, useContext } from 'react';
import axios from 'axios';
import { createChart, ColorType, CandlestickSeries } from 'lightweight-charts';
import GlobalTimer from './GlobalTimer';
import Sidebar from './Sidebar'
import { usePublicSocket } from '../context/publicSocketContext';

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


  const socket = usePublicSocket();

  // Callback from GlobalTimer component
  const handleTimerUpdate = useCallback((val) => {
    setGlobalTimer(val);
    console.log('Global Timer updated:',val);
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
      layout: {
        // background: { type: ColorType.Solid, color: '#1c1f2d' },
        background: { type: ColorType.Solid, color: 'transparent' },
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

  //  Update chart data when candles state changes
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
      //hii
    });

    return () => {
      socket.off('newCandle');
      socket.off('latestCandle');
    };
  }, [handleCandleUpdate, socket]);

  //The animation should be come from backend
  useEffect(() => {
  if (!socket) return;

  const handleTick = ({ price }) => {
    const last = candles.at(-1);
    if (!last) return;

    const updated = {
      ...last,
      high: Math.max(last.high, price),
      low: Math.min(last.low, price),
      close: price,
    };

    setCandles((prev) => [...prev.slice(0, -1), updated]);
    currentPriceRef.current = price;
    setLastPrice(price);
  };

  socket.on("priceTick", handleTick);

  return () => {
    socket.off("priceTick", handleTick);
  };
}, [candles, socket]);


const [bgImage, setBgImage] = useState(localStorage.getItem("uploadedBg") || "");

useEffect(() => {
  const updateImage = () => {
    const storedImage = localStorage.getItem("uploadedBg");
    setBgImage(storedImage || "");
  };

  // Listen for both storage (cross-tab) and custom event (same tab)
  window.addEventListener("storage", updateImage);
  window.addEventListener("bgImageUpdated", updateImage);

  return () => {
    window.removeEventListener("storage", updateImage);
    window.removeEventListener("bgImageUpdated", updateImage);
  };
}, []);


  return (
    
    <>
    <style>
      {`
        div[style*="--before-bg"]::before {
          background-image: var(--before-bg);
        }
      `}
    </style>
    <div
      className={`flex flex-1 flex-col relative before:content-[''] before:absolute before:top-0 before:left-0 before:w-full before:h-full before:bg-no-repeat before:bg-center before:bg-cover before:z-[1]`}
      style={{ "--before-bg": `url(${bgImage})` }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', color: '#fff', marginBottom: 10 }} className='z-10'>
        {/* <div>
          <h2>Live Trading Chart</h2>
          {selectedCandle && (
            <div style={{ fontSize: '12px' }}>
              O: {selectedCandle.open.toFixed(4)} | H: {selectedCandle.high.toFixed(4)} | L: {selectedCandle.low.toFixed(4)} | C: {selectedCandle.close.toFixed(4)} | Time: {selectedCandle.timestamp.toLocaleTimeString()}
            </div>
          )}
        </div> */}
  
        <div style={{ fontSize: 20, color: lastPrice > (candles[candles.length - 2]?.close || 0) ? '#01c301' : '#ffff' }}>
          ₹ {lastPrice?.toFixed(4) || '---'}
          <div style={{ fontSize: 14, color: 'yellow', marginTop: 5 }}>
            Timer: 00:{globalTimer.toString().padStart(2, '0')}
          </div>
        </div>
      </div>

      <div ref={chartContainerRef} className='h-100 lg:flex-1 relative' style={{
        width: '100%',
        border: '1px solid #2A2E39',
        borderRadius: '4px',
      }} />

      {/* OHLC Tooltip */}
      {selectedCandle && (
        <div className='
          flex flex-col gap-1 absolute left-[20px] top-[100px] md:left-[250px] md:top-[100px] bg-[rgb(35_40_65_/_65%)] border border-[rgb(255_244_244_/_15%)] text-white rounded-[10px] px-[15px] py-[10px] shadow-[0_2px_12px_#000a] text-[12px] font-medium z-10 pointer-events-none'
        >
          <div>Open: <b className='text-amber-400'>{selectedCandle.open?.toFixed(5)}</b></div>
          <div>High: <b className='text-amber-500'>{selectedCandle.high?.toFixed(5)}</b></div>
          <div>Low: <b className='text-blue-400'>{selectedCandle.low?.toFixed(5)}</b></div>
          <div>Close: <b className='text-red-400'>{selectedCandle.close?.toFixed(5)}</b></div>
        </div>
      )}


      <GlobalTimer onTick={handleTimerUpdate} onCandleUpdate={handleCandleUpdate} />

    </div>
    <Sidebar/>
    </>
  );
}
