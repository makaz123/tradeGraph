import icons from "./icons"
import Trade from "./Trade"
import Order from "./Orders.jsx"
import React, { useState } from "react";

const Sidebar = () => {

    const now = new Date();
    const initialMinutes = now.getHours() * 60 + now.getMinutes();
    const [minutes, setMinutes] = useState(initialMinutes);
    const [invest, setInvest] = useState(70);
    const [activeTab, setActiveTab] = useState('tab1');

    // Format minutes to HH:MM
    const formatTime = (mins) => {
        const h = String(Math.floor(mins / 60)).padStart(2, '0');
        const m = String(mins % 60).padStart(2, '0');
        return `${h}:${m}`;
    };

    // time Handlers
    const increment = () => setMinutes((m) => (m + 1) % (24 * 60));
    const decrement = () => setMinutes((m) => (m > initialMinutes ? m - 1 : m));

     // investment Handlers
    const investDecrement = () => setInvest((prev) => Math.max(70, prev - 70));
    const investIncrement = () => setInvest((prev) => prev + 70);

    return (
        <div className="flex flex-col">
            <div className="px-3 py-4 bg-[#2b3040] rounded-md max-w-[200px] min-w-[200px] ml-2">
                <label className="flex border border-gray-600 rounded-sm d-block relative mt-2 px-2 py-3">
                    <span className="absolute -top-3 bg-[#2b3040] px-2 text-gray-500 ml-2 text-sm font-bold">Time</span>
                    <button type="button" onClick={decrement} className="bg-gray-600 rounded-full leading-[1.2] h-[24px] min-w-[24px] flex justify-center text-white">-</button>
                    <input type="text" className="w-full outline-none text-white px-2 bg-transparent" value={formatTime(minutes)} readOnly />
                    <button type="button" onClick={increment} className="bg-gray-600 rounded-full leading-[1.2] h-[24px] min-w-[24px] flex justify-center text-white">+</button>
                </label>

                <label className="flex border border-gray-600 rounded-sm d-block relative mt-4 px-2 py-3 mt-6">
                    <span className="absolute -top-3 bg-[#2b3040] px-2 text-gray-500 ml-2 text-sm font-bold">Investment</span>
                    <button type="button" onClick={investDecrement} className="bg-gray-600 rounded-full leading-[1.2] h-[24px] min-w-[24px] flex justify-center text-white">-</button>
                    <input type="text" className="w-full outline-none text-white px-2 bg-transparent" value={invest+ ' ₹'} readOnly />
                    <button type="button" onClick={investIncrement} className="bg-gray-600 rounded-full leading-[1.2] h-[24px] min-w-[24px] flex justify-center text-white">+</button>
                </label>

                <button className="bg-green-500 hover:bg-green-600 rounded-sm py-3 px-4 w-full mt-5 flex items-center justify-between text-white font-bold">
                    <span>Up</span>
                    <span className="bg-[#ffffff3c] text-white p-1 rounded-full"><icons.FaArrowUp className="text-[10px]"/></span>
                </button>

                <button className="bg-red-500 hover:bg-red-600 rounded-sm py-3 px-4 w-full mt-5 flex items-center justify-between text-white font-bold">
                    <span>Down</span>
                    <span className="bg-[#ffffff3c] text-white p-1 rounded-full"><icons.FaArrowDown className="text-[10px]"/></span>
                </button>
            </div>
            <div className="px-3 py-4 bg-[#2b3040] rounded-md max-w-[200px] min-w-[200px] flex-1 ml-2 mt-3">
                <div className="flex text-white justify-between text-xs">
                    <div className={`flex justify-center p-2 items-center leading-none font-medium rounded-sm gap-1 ${activeTab === 'tab1'? 'border-t-2 border-blue-500 flex-1 bg-[#2b3040]' : 'border-t-2 border-[#2b3040] bg-white/4'}`} onClick={() => setActiveTab('tab1')}>{activeTab === 'tab1' ?  <span>Trades</span> : <icons.TbSwitch2 className="text-sm"/>} <span className="w-5 h-5 rounded-full bg-white/8 text-white text-xs flex justify-center items-center">0</span></div>
                    <div className={`flex justify-center p-2 items-center leading-none font-medium rounded-sm gap-1 ${activeTab === 'tab2'? 'border-t-2 border-blue-500 flex-1 bg-[#2b3040]' : 'border-t-2 border-[#2b3040] bg-white/4'}`} onClick={() => setActiveTab('tab2')}>{activeTab === 'tab2' ? <span>Orders</span> : <icons.IoMdTime className="text-sm"/>} <span className="w-5 h-5 rounded-full bg-white/8 text-white text-xs flex justify-center items-center">0</span></div>
                </div>



                {activeTab === 'tab1' && 
                <div>
                    <Trade/>
                </div>
                }
                {activeTab === 'tab2' && 
                <div>
                    <Order/>
                </div>
                }

                
            </div>
        </div>
    );
}

export default Sidebar;