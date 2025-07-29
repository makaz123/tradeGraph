import Icon from "./Icons";

const Header = ({setShowText }) => {
    return (
        <div className="px-4 min-h-[55px] bg-[#511d1d] text-white flex items-center gap-2 text-md font-medium fixed w-full z-50">
            <button onClick={() => setShowText((prev) => !prev)} className="focus:outline-none">
                <Icon.GiHamburgerMenu />
            </button>
            <span>Dashboard</span>
        </div>
    );
};

export default Header;