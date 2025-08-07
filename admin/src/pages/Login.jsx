import Icon from "../components/Icons"
import { useState } from "react"
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify'
import axios from 'axios'
const Login = () => {
    const [eye, setEye] = useState(false);
    const navigate = useNavigate();
    const [mobileNumber, setMobileNumber]= useState('');
    const [password, setPassword]= useState('');

    const handleLogin=async(e)=>{
        e.preventDefault()

        if (!/^\d{10}$/.test(mobileNumber)) {
            toast.error('Phone number must be 10 digits');
            return;
        }
        if (!/(?=.*[a-zA-Z])(?=.*\d)/.test(password)) {
            toast.error('Password must contain at least one letter and one number');
            return;
        }
        
        try {
            const response = await axios.post(`${import.meta.env.VITE_BASE_URL}/admin/login`, {
                mobileNumber,
                password
            });

                if (response.status === 200) {
                    const { accessToken } = response.data;
                    localStorage.setItem("token", accessToken);
                    toast.success("Login Successfully");
                    navigate("/Dashboard");
                }
            } catch (error) {
                toast.error("Invalid credentials or server error");
                console.error(error);
            }
    }

    return (
        <form onSubmit={handleLogin}>
            <div className="bg-cover bg-center h-screen" style={{ backgroundImage: "url('./src/assets/loginBg.jpg')" }}>
                <div className="w-100 p-6 rounded-md top-1/2 left-1/2 -translate-1/2 fixed backdrop-blur-sm text-white border border-gray-600" style={{boxShadow:'rgba(255, 255, 255, 10%) 0px 5px 15px',}}>
                    <div className="text-3xl font-bold text-center mb-8">Login</div>
                    <div className="mb-4 relative">
                        <input type="text" 
                            placeholder="Phone" 
                            value={mobileNumber} 
                            onChange={(e)=>setMobileNumber(e.target.value)} 
                            className="border border-gray-400 w-full py-3 px-4 rounded-full placeholder-gray-300 text-sm"/>
                            <Icon.FaUser className="absolute right-4 top-1/2 -translate-y-1/2"/>
                    </div>
                    <div className="relative">
                        <input type={eye ? 'text' : 'password'} 
                            value={password} 
                            onChange={(e)=>setPassword(e.target.value)}  
                            placeholder="Password" 
                            className="border border-gray-400 w-full py-3 px-4 rounded-full placeholder-gray-300 text-sm"/>
                        <span className="absolute right-4 top-1/2 -translate-y-1/2" onClick={()=> setEye(!eye)}>
                            {
                                eye ? <Icon.FaEye/> : <Icon.FaEyeSlash/>
                            }
                        </span>
                    </div>
                    <div className="flex justify-between text-sm mt-4">
                        <div className="flex items-center gap-1"><input type="checkbox"/> Remember Me</div>
                        <div className="text-blue-500 cursor-pointer font-medium">Forget Password?</div>
                    </div>
                    <button className="cursor-pointer mt-6 text-center font-medium w-[90%] m-auto text-white block rounded-full bg-gradient-to-r from-[#ba2f01] to-violet-600 p-3 bg-[length:150%_200%] bg-left hover:bg-right transition-all duration-500 ease-in-out" type="submit">LOGIN</button>
                </div>
            </div>
      </form>
    )
}
export default Login