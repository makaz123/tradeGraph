import { useSelector } from "react-redux";

import icons from "./icons"
const Trade = () => {
    const {bets} = useSelector((state) => state.bet);
    return (
        <>
        {bets.slice(0,10).map((bet, idx) => (
            <div key={bet._id || idx} className="flex justify-between text-sm font-bold border-b-1 border-gray-600 p-3">
                <div className="flex flex-col gap-1">
                    <div className="text-gray-400">AUD/CAD</div>
                    <div className="items-center flex gap-1">
                            <span className={"bg-[#0285025c] text-green-700 p-1 rounded-full inline-block"}>
                            {bet.betType === "UP" ? <icons.FaArrowUp className="text-[10px]"/> : <icons.FaArrowDown className="text-[10px]"/>}
                            </span>
                        <span className="text-green-700">{bet.betAmount} ₹</span>
                    </div>
                </div>
                <div className="flex flex-col gap-1">
                    <div className="text-gray-400 text-end">00:01:02</div>
                    <div className={`${bet.result==="win"? "text-green-500":"text-red-500"}`}>{bet.profit}.00 ₹</div>
                </div>
            </div>
        ))}
        </>
    )
}

export default Trade;