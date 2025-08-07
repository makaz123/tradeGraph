import icons from "./icons"
const Order = () => {
    return (
        <div className="flex justify-between text-sm font-bold border-b-1 border-gray-600 p-3">
        
            <div className="flex flex-col gap-1">
                <div className="text-gray-400">SJJRBVU549U</div>
                <div className="items-center flex gap-1">
                    <span className="bg-[#0285025c] text-green-700 p-1 rounded-full inline-block"><icons.FaArrowUp className="text-[10px]"/></span>
                    <span className="text-green-700">150 ₹</span>
                </div>
            </div>
            <div className="flex flex-col justify-center">
                <div className="text-gray-400">00:01:02</div>
            </div>
        </div>
    )
}

export default Order;