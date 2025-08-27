import icons from "./icons";

const Header = () => {
    return (
        <div className="flex bg-[#1c1f2d] text-white items-center md:py-3 py-1 px-2 md:px-3 justify-between md:h-[70px] text-[10px] md:text-[12px]">
            <div className="flex gap-7 items-center">
                <div className="text-xl font-medium hidden md:flex"><img src="../src/assets/logo.png" alt="" className="w-30 d-block"/></div>
                <div className="text-gray-600 uppercase font-bold text-sm hidden xl:inline">Web Trading Platform</div>
            </div>

            <div className=" gap-1 items-center bg-green-600 p-2.5 rounded-full font-medium hidden md:flex" 
            style={{
                backgroundImage: `url(../src/assets/e24d8105d045f4014524.png)`,
                backgroundSize: "cover",
                backgroundPosition: "center",
            }}
            >
                <img src="../src/assets/561ff9732b7ce13acc53.png" alt="" className="block w-7 mr-1"/>
                <div className="hidden lg:inline">Get a 30% bonus on your first deposit</div>
                <div className="rounded-full bg-gradient-to-b from-[#515976] to-[#373d56] px-2.5 pb-1.5 pt-1 ml-1">30%</div>
            </div>


            <div className="flex md:gap-4 gap-2 w-full md:w-auto justify-between md:justify-end">
                <div className="flex md:gap-4 gap-2 flex-row-reverse md:flex-row">
                    <div className="bg-[#2b3040] hover:bg-gray-950 py-2 md:px-3 px-1.5 rounded-sm flex items-center">
                        <icons.FaRegBell  className="text-[12px] md:text-[16px]"/>
                    </div>
                    <div className="flex items-center gap-1 bg-[#2b3040] hover:bg-gray-950 py-2 md:px-3 px-1.5 rounded-sm">
                        <div>
                            <icons.FaTelegramPlane  className="text-[14px] md:text-[18px] md:mr-2 text-green-400"/>
                        </div>
                        <div className="flex gap-1.5 md:gap-0.5 md:flex-col">
                            <span className="text-[10px] text-green-600 font-bold leading-none">DEMO ACCOUNT</span>
                            <span className="text-[10px] md:text-[13px] font-bold leading-none">₹ 72.00</span>
                        </div>
                        <div>
                            <icons.FaAngleDown  className="text-[12px] md:text-[16px]"/>
                        </div>
                    </div>
                </div>
                <div className="flex gap-1 bg-green-600 py-2 md:px-3 px-1.5 items-center rounded-sm font-bold leading-none">
                    <div>
                        <icons.FaPlus className="text-[10px] md:text-[12px]"/>
                    </div>
                    <div>Deposit</div>
                </div>
                <div className="bg-[#2b3040] hover:bg-gray-950 rounded-sm py-2 px-3 font-bold hidden lg:flex items-center">Withdraw</div>
            </div>
        </div>
    )
}

export default Header;