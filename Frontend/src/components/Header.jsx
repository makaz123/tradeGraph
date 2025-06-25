import icons from "./icons";

const Header = () => {
    return (
        <div className="flex bg-[#1c1f2d] text-white items-center p-3 justify-between h-[70px]">
            <div className="flex gap-7 items-center">
                <div className="text-xl font-medium flex"><img src="./src/assets/logo.png" alt="" className="w-30 d-block"/></div>
                <div className="text-gray-600 uppercase font-bold text-sm">Web Trading Platform</div>
            </div>

            <div className="flex gap-1 items-center bg-green-600 p-2 rounded-full text-[12px]">
                <icons.HiMiniRocketLaunch className="text-[20px] text-gray-800"/>
                <div>Get a 30% bonus on your first deposit</div>
                <div className="rounded-full bg-[#2b3040] py-1 px-2">30%</div>
            </div>


            <div className="flex gap-4">
                <div className="bg-[#2b3040] hover:bg-gray-950 py-2 px-3 rounded-sm">
                    <icons.FaRegBell  className="text-[20px]"/>
                </div>
                <div className="flex items-center gap-1 bg-[#2b3040] hover:bg-gray-950 py-2 px-3 rounded-sm">
                    <div>
                        <icons.HiAcademicCap  className="text-[24px]"/>
                    </div>
                    <div className="flex flex-col">
                        <span className="text-[10px] text-orange-400 font-bold leading-none">DEMO ACCOUNT</span>
                        <span className="text-[13px] font-bold leading-none">₹ 7200,000.00</span>
                    </div>
                    <div>
                        <icons.FaAngleDown  className="text-[16px]"/>
                    </div>
                </div>
                <div className="flex gap-2 bg-green-600 py-2 px-3 items-center rounded-sm font-bold leading-none">
                    <div>
                        <icons.FaPlus className="text-[12px]"/>
                    </div>
                    <div>Deposit</div>
                </div>
                <div className="bg-[#2b3040] hover:bg-gray-950 rounded-sm py-2 px-3 font-bold">Withdraw</div>
            </div>
        </div>
    )
}

export default Header;