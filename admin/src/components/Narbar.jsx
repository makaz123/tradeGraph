import Icon from "./Icons";
import { Link , useLocation , useNavigate} from "react-router-dom";
import { IconContext } from "react-icons";
import Swal from 'sweetalert2';
import { toast } from 'react-toastify'
const Navbar = ({ showText , setShowText}) => {

    const location = useLocation(); 
    const navigate = useNavigate();
    const handleMenuClick = () => {
        if (window.innerWidth <= 768) {
            setShowText(false);
        }
    };
    
    const handleLogout = () => {
        Swal.fire({
            title: "Are you sure?",
            text: "You will be logged out!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, logout!"
        }).then((result) => {
            if (result.isConfirmed) {
            toast.success("Logout Successfully")
            localStorage.removeItem("token");
            navigate("/Login");
            }
        });
    };


    return (
        <IconContext.Provider value={{ size: "20px"}}>
        <div className={`
                h-[100vh] bg-gradient-to-b from-[#511d1d] to-violet-950 fixed top-0 left-0 z-51
                transition-transform duration-300
                ${showText ? "translate-x-0" : "-translate-x-full"}
                md:relative md:translate-x-0  md:left-auto
            `}>
            <button className="md:hidden absolute top-4 right-4 text-white"
                onClick={() => setShowText(false)} 
            > ✕ </button> 
            <div className="px-4 min-h-[55px] text-2xl font-medium text-white flex items-center">{showText ? "MAKAZ 2.0" : "M"}
            </div>
            <ul className="text-white space-y-2 mt-4 px-2 overflow-auto h-[calc(100vh-87px)] hiddenScrollBar">
                <Link to="/Dashboard">
                    <li className={`flex gap-2 items-center leading-none p-2 ${location.pathname==="/Dashboard" ? "text-[#511d1d] bg-white font-medium rounded-md" : ""}`} onClick={handleMenuClick}>
                        <Icon.MdDashboard/>
                        {showText && <span>Trade</span>}
                    </li>
                </Link>
                <Link to="/Member">
                    <li className={`flex gap-2 items-center leading-none p-2 ${location.pathname==="/Member" ? "text-[#511d1d] bg-white font-medium rounded-md" : ""}`} onClick={handleMenuClick}>
                        <Icon.FaCircleUser/>
                        {showText && <span>Member</span>}
                    </li>
                </Link>
                <Link to="/Agents">
                    <li className={`flex gap-2 items-center leading-none p-2 ${location.pathname==="/Agents" ? "text-[#511d1d] bg-white font-medium rounded-md" : ""}`} onClick={handleMenuClick}>
                        <Icon.FaPeopleGroup/>
                        {showText && <span>Agents</span>}
                    </li>
                </Link>
                <Link to="/PendingRecharge">
                    <li className={`flex gap-2 items-center leading-none p-2 ${location.pathname==="/PendingRecharge" ? "text-[#511d1d] bg-white font-medium rounded-md" : ""}`} onClick={handleMenuClick}>
                        <Icon.MdAutoGraph/>
                        {showText && <span>Pending Recharge</span>}
                    </li>
                </Link>
                <Link to="/RechargeList">
                    <li className={`flex gap-2 items-center leading-none p-2 ${location.pathname==="/RechargeList" ? "text-[#511d1d] bg-white font-medium rounded-md" : ""}`} onClick={handleMenuClick}>
                        <Icon.FaCreditCard/>
                        {showText && <span>Recharge List</span>}
                    </li>
                </Link>
                <Link to="/PendingWithdraw">
                    <li className={`flex gap-2 items-center leading-none p-2 ${location.pathname==="/PendingWithdraw" ? "text-[#511d1d] bg-white font-medium rounded-md" : ""}`} onClick={handleMenuClick}>
                        <Icon.PiHandWithdrawFill/>
                        {showText && <span>Pending Withdrawal</span>}
                    </li>
                </Link>
                <Link to="/WithdrawList">
                    <li className={`flex gap-2 items-center leading-none p-2 ${location.pathname==="/WithdrawList" ? "text-[#511d1d] bg-white font-medium rounded-md" : ""}`} onClick={handleMenuClick}>
                        <Icon.PiHandWithdrawFill/>
                        {showText && <span>Withdrawal List</span>}
                    </li>
                </Link>
                <Link to="/TradeList">
                    <li className={`flex gap-2 items-center leading-none p-2 ${location.pathname==="/TradeList" ? "text-[#511d1d] bg-white font-medium rounded-md" : ""}`} onClick={handleMenuClick}>
                        <Icon.FaExchangeAlt/>
                        {showText && <span>Trade History</span>}
                    </li>
                </Link>
                
                    <li className={`flex gap-2 items-center leading-none p-2`} onClick={handleLogout}>
                        <Icon.IoLogOut/>
                        {showText && <span>Logout</span>}
                    </li>
                
            </ul>
        </div>
        </IconContext.Provider>
    )
}

export default Navbar;