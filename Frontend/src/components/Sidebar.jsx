import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import icons from "./icons";
import Trade from "./Trade";
import Order from "./Orders.jsx";
import { placeBet, getAllTrades } from "../redux/slices/betSlice";
import { toast } from "react-toastify";
import useBetSocket from "../hooks/useBetSocket.jsx";
import useCurrentRound from '../hooks/useCurrentRound.jsx'
import useBetListener from "../hooks/useBetListener.jsx";




const Sidebar = ({ livePrice }) => {
  const dispatch = useDispatch();
  useBetListener();
  const {bets } = useSelector((state) => state.bet);
  

  

  useBetSocket(); 
  const roundId=useCurrentRound();

  const [minutes, setMinutes] = useState(new Date().getHours() * 60 + new Date().getMinutes());
  const [invest, setInvest] = useState(70);
  const [activeTab, setActiveTab] = useState("tab1");

 
  useEffect(() => {
    dispatch(getAllTrades());
  }, [dispatch]);



  const formatTime = (mins) => {
    const h = String(Math.floor(mins / 60)).padStart(2, "0");
    const m = String(mins % 60).padStart(2, "0");
    return `${h}:${m}`;
  };

  const increment = () => setMinutes((m) => (m + 1) % (24 * 60));
  const decrement = () => setMinutes((m) => (m > 0 ? m - 1 : m));
  const investDecrement = () => setInvest((prev) => Math.max(70, prev - 70));
  const investIncrement = () => setInvest((prev) => prev + 70);
  const handleInputChange = (e) => {
    let value = Number(e.target.value);
    setInvest(isNaN(value) || value < 70 ? 70 : value);
  };


  const handleBet = async (direction) => {
  if (!roundId) {
    toast.error("Round info not available");
    return;
  }

  try {
    const betPayload = {
      amount: invest,
      direction: direction.toUpperCase(),
      // entryPrice: livePrice,
      roundId:roundId,
    };

    const result = await dispatch(placeBet(betPayload)).unwrap();

    console.log("Unwrapped Result:", result);
  } catch (err) {
    toast.error(err || "Failed to place bet.");
    console.error("Bet placement error:", err);
  }
};

 

  return (
    <div className="flex flex-col lg:w-50 overflow-y-auto scrollbar-w">
   
      <div className="px-3 py-4 bg-[#2b3040] rounded-md w-full">
       
        <div className="flex gap-5 lg:flex-wrap mt-2">
          <label className="flex border border-gray-600 rounded-sm relative px-2 py-3 flex-1">
            <span className="absolute -top-3 bg-[#2b3040] px-2 text-gray-500 ml-2 text-sm font-bold">Time</span>
            <button onClick={decrement} className="bg-gray-600 rounded-full leading-[1.2] h-[24px] min-w-[24px] flex justify-center text-white">-</button>
            <input className="w-full text-white px-2 bg-transparent text-center" value={formatTime(minutes)} readOnly />
            <button onClick={increment} className="bg-gray-600 rounded-full leading-[1.2] h-[24px] min-w-[24px] flex justify-center text-white">+</button>
          </label>
          

          <label className="flex border border-gray-600 rounded-sm relative px-2 py-3 flex-1">
            <span className="absolute -top-3 bg-[#2b3040] px-2 text-gray-500 ml-2 text-sm font-bold">Investment</span>
            <button onClick={investDecrement} className="bg-gray-600 rounded-full leading-[1.2] h-[24px] min-w-[24px] flex justify-center text-white">-</button>
            <div className="relative w-full">
              <input
                type="number"
                className="w-full text-white px-2 bg-transparent text-center pr-5"
                value={invest}
                onChange={handleInputChange}
              />
              <span className="absolute right-2 top-1/2 -translate-y-1/2 text-white">₹</span>
            </div>
            <button onClick={investIncrement} className="bg-gray-600 rounded-full leading-[1.2] h-[24px] min-w-[24px] flex justify-center text-white">+</button>
          </label>
        </div>


      <div className="flex gap-3 lg:flex-col justify-center items-center mt-5">
        <button
          onClick={() => handleBet("up")}
          className="bg-green-500 hover:bg-green-600 rounded-sm py-3 px-4 w-full text-white font-bold flex justify-between items-center flex-1"
        >
          <span>Up</span>
          <span className="bg-[#ffffff3c] p-1 rounded-full">
            <icons.FaArrowUp className="text-[10px]" />
          </span>
        </button>
        <div className="text-white text-sm text-center">
          <h1 className="grid lg:flex lg:flex-row">Your payout: <span>{livePrice}0 ₹</span></h1>
        </div>
        <button
          onClick={() => handleBet("down")}
          className="bg-red-500 hover:bg-red-600 rounded-sm py-3 px-4 w-full text-white font-bold flex justify-between items-center flex-1"
        >
          <span>Down</span>
          <span className="bg-[#ffffff3c] p-1 rounded-full">
            <icons.FaArrowDown className="text-[10px]" />
          </span>
        </button>
      </div>
        
      </div>

      <div className="bg-[#2b3040] rounded-md w-full  flex-1 mt-3 overflow-y-auto scrollbar-w">
        {/* <h3 className="text-white mb-2">Your Bets</h3>
        <ul>
          {bets.map((bet, idx) => (
            <li key={bet._id || idx} className="text-white text-xs mb-1">
              ₹{bet.betAmount} on {bet.betType} (Round: {bet.roundId}  Entry Price: {bet.entryPrice}  Profit: {bet.profit}  Result: {bet.result} Time: {bet.time})
            </li>
          ))}
        </ul> */}

      
        <div className="flex text-white justify-between text-xs sticky top-0 bg-[#2b3040]">
            <div className=
              {`flex justify-center p-2 items-center leading-none font-medium rounded-sm gap-1 
                ${activeTab === 'tab1'? 'border-t-2 border-blue-500 flex-1 bg-[#2b3040]' 
                : 'border-t-2 border-[#2b3040] bg-white/4'}`} onClick={() => setActiveTab('tab1')}>
                  {activeTab === 'tab1' ?  <span>Trades</span> : <icons.TbSwitch2 className="text-sm"/>} 
                  <span className="px-1 pb-0.5 rounded-full bg-white/8 text-white text-xs flex justify-center items-center">
                  {bets.length}</span>
            </div>
            <div className=
            {`flex justify-center p-2 items-center leading-none font-medium rounded-sm gap-1 
              ${activeTab === 'tab2'? 'border-t-2 border-blue-500 flex-1 bg-[#2b3040]' 
              : 'border-t-2 border-[#2b3040] bg-white/4'}`} onClick={() => setActiveTab('tab2')}>
                {activeTab === 'tab2' ? <span>Orders</span> : <icons.IoMdTime className="text-sm"/>} 
                <span className="px-1 pb-0.5 rounded-full bg-white/8 text-white text-xs flex justify-center items-center">
                0</span>
            </div>
        </div>

 
        {activeTab === "tab1" && <Trade />}
        {activeTab === "tab2" && <Order />}
      </div>
    </div>
  );
};

export default Sidebar;
