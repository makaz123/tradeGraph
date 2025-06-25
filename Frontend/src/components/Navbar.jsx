import icons from "./icons";

const Navbar = () => {
    return (
        <aside className="bg-[#1c1f2d] text-white px-4 flex flex-col">
            <span className="flex items-center justify-center h-[62px] w-[60px] px-2"><icons.RxHamburgerMenu className="text-[24px]"/></span>
            <span className="text-[10px] font-bold flex gap-1 mb-[10px] flex-col items-center justify-center h-[62px] w-[60px] px-2">
                <icons.AiFillPicture className="text-[20px]"/>
                <label>TRADE</label>
            </span>
            <span className="text-[10px] font-bold flex gap-1 mb-[10px] flex-col items-center justify-center h-[62px] w-[60px] px-2">
                <icons.MdOutlineSupportAgent className="text-[20px]"/>
                <label>SUPPORT</label>
            </span>
            <span className="text-[10px] font-bold flex gap-1 mb-[10px] flex-col items-center justify-center h-[62px] w-[60px] px-2">
                <icons.FaUser className="text-[20px]"/>
                <label>ACCOUNT</label>
            </span>
            <span className="text-[10px] text-center gap-1 mb-[10px] font-bold flex flex-col items-center justify-center h-[62px] w-[60px] px-2">
                <icons.IoTrophy className="text-[20px]"/>
                <label>TOURNA-MENT</label>
            </span>
            <span className="text-[10px] font-bold flex gap-1 mb-[10px] flex-col items-center justify-center h-[62px] w-[60px] px-2">
                <icons.FaCoins className="text-[20px]"/>
                <label>MARKET</label>
            </span>
        </aside>
    )
}
export default Navbar;