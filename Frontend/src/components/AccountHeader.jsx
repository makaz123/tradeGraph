import { useNavigate ,useLocation } from "react-router-dom"
const AccountNav = () => {
    const navigate = useNavigate ()
    const location = useLocation ()
    const isActive = (path) => location.pathname === path;
    return (
        
        <div className="flex gap-6 bg-[#2b3040] text-white py-2 px-3 h-fit w-fit rounded-md font-bold text-[12px]">
            <div className={`${isActive("/trade/account")?"bg-gray-700":""} px-3 py-2 rounded-md`} onClick={() => navigate('/trade/account')}>Account</div>
            <div className={`${isActive("/trade/deposit")?"bg-gray-700":""} px-3 py-2 rounded-md`} onClick={() => navigate('/trade/deposit')}>Deposit</div>
            <div className="px-3 py-2 rounded-md">Withdraw</div>
            <div className="px-3 py-2 rounded-md">Transaction</div>
        </div>
        
    )
}
export default AccountNav