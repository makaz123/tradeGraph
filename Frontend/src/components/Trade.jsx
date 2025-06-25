import icons from "./icons"
const Trade = () => {
    return (
        <div className="flex justify-between text-sm font-bold border-b-1 border-gray-600 py-3">
            <div className="flex flex-col gap-1">
                <div className="text-gray-400">AUD/CAD</div>
                <div className="items-center flex gap-1">
                    <span className="bg-[#0285025c] text-green-700 p-1 rounded-full inline-block"><icons.FaArrowUp className="text-[10px]"/></span>
                    <span className="text-green-700">70 ₹</span>
                </div>
            </div>
            <div className="flex flex-col gap-1">
                <div className="text-gray-400">00:01:02</div>
                <div className="text-red-500">0.00 ₹</div>
            </div>
        </div>
    )
}

export default Trade;