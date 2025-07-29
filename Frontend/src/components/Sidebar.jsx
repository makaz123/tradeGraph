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
    <div className="flex flex-col" style={{ width: "15%" }}>
   
      <div className="px-3 py-4 bg-[#2b3040] rounded-md w-full min-w-[200px] ml-2">
       
        <label className="flex border border-gray-600 rounded-sm relative mt-2 px-2 py-3">
          <span className="absolute -top-3 bg-[#2b3040] px-2 text-gray-500 ml-2 text-sm font-bold">Time</span>
          <button onClick={decrement} className="bg-gray-600 rounded-full h-[24px] min-w-[24px] text-white">-</button>
          <input className="w-full text-white px-2 bg-transparent text-center" value={formatTime(minutes)} readOnly />
          <button onClick={increment} className="bg-gray-600 rounded-full h-[24px] min-w-[24px] text-white">+</button>
        </label>

   
        <label className="flex border border-gray-600 rounded-sm relative mt-6 px-2 py-3">
          <span className="absolute -top-3 bg-[#2b3040] px-2 text-gray-500 ml-2 text-sm font-bold">Investment</span>
          <button onClick={investDecrement} className="bg-gray-600 rounded-full h-[24px] min-w-[24px] text-white">-</button>
          <div className="relative w-full">
            <input
              type="number"
              className="w-full text-white px-2 bg-transparent text-center pr-5"
              value={invest}
              onChange={handleInputChange}
            />
            <span className="absolute right-2 top-1/2 -translate-y-1/2 text-white">₹</span>
          </div>
          <button onClick={investIncrement} className="bg-gray-600 rounded-full h-[24px] min-w-[24px] text-white">+</button>
        </label>


        <button
          onClick={() => handleBet("up")}
          className="bg-green-500 hover:bg-green-600 rounded-sm py-3 px-4 w-full mt-5 text-white font-bold flex justify-between items-center"
        >
          <span>Up</span>
          <span className="bg-[#ffffff3c] p-1 rounded-full">
            <icons.FaArrowUp className="text-[10px]" />
          </span>
        </button>

        <button
          onClick={() => handleBet("down")}
          className="bg-red-500 hover:bg-red-600 rounded-sm py-3 px-4 w-full mt-3 text-white font-bold flex justify-between items-center"
        >
          <span>Down</span>
          <span className="bg-[#ffffff3c] p-1 rounded-full">
            <icons.FaArrowDown className="text-[10px]" />
          </span>
        </button>

        <div className="mt-3 text-white text-sm">
          <h1>updatedPrice: {livePrice}</h1>
        </div>
      </div>

      <div className="px-3 py-4 bg-[#2b3040] rounded-md w-full min-w-[200px] flex-1 ml-2 mt-3">
        <h3 className="text-white mb-2">Your Bets</h3>
        <ul>
          {bets.map((bet, idx) => (
            <li key={bet._id || idx} className="text-white text-xs mb-1">
              ₹{bet.betAmount} on {bet.betType} (Round: {bet.roundId}  Entry Price: {bet.entryPrice}  Profit: {bet.profit}  Result: {bet.result})
            </li>
          ))}
        </ul>

      
        <div className="flex text-white justify-between text-xs mt-4">
          <div
            onClick={() => setActiveTab("tab1")}
            className={`flex p-2 font-medium rounded-sm gap-1 ${
              activeTab === "tab1"
                ? "border-t-2 border-blue-500 bg-[#2b3040]"
                : "border-t-2 border-[#2b3040] bg-white/4"
            }`}
          >
            <span>Trades</span>
            <span className="w-5 h-5 bg-white/8 rounded-full text-xs flex justify-center items-center">
              {bets.length}
            </span>
          </div>
          <div
            onClick={() => setActiveTab("tab2")}
            className={`flex p-2 font-medium rounded-sm gap-1 ${
              activeTab === "tab2"
                ? "border-t-2 border-blue-500 bg-[#2b3040]"
                : "border-t-2 border-[#2b3040] bg-white/4"
            }`}
          >
            <span>Orders</span>
            <span className="w-5 h-5 bg-white/8 rounded-full text-xs flex justify-center items-center">0</span>
          </div>
        </div>

 
        {activeTab === "tab1" && <Trade />}
        {activeTab === "tab2" && <Order />}
      </div>
    </div>
  );
};

export default Sidebar;
