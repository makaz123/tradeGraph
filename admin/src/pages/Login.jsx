import Icon from "../components/Icons"
import { useState } from "react"
import { Link , useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
const Login = () => {
    const [eye, setEye] = useState(false);
    const [form, setForm] = useState({ username: '', password: '', remember: false });
    const navigate = useNavigate();

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setForm(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (form.username==="1234567890" && form.password==="1234567890") {
            console.log('Login success:', form);
            navigate('/');
        } else {
            Swal.fire({
                icon: 'error',
                title: 'Oops...',
                text: 'Please enter both phone and password!',
            });
        }
    };
    return (
        <form onSubmit={handleSubmit}>
            <div className="bg-cover bg-center h-screen" style={{ backgroundImage: "url('./src/assets/loginBg.jpg')" }}>
                <div className="w-100 p-6 rounded-md top-1/2 left-1/2 -translate-1/2 fixed backdrop-blur-sm text-white border border-gray-600" style={{boxShadow:'rgba(255, 255, 255, 10%) 0px 5px 15px',}}>
                    <div className="text-3xl font-bold text-center mb-8">Login</div>
                    <div className="mb-4 relative">
                        <input type="text" placeholder="UserName" id="username" value={form.username} name="username" onChange={handleChange} className="border border-gray-400 w-full py-3 px-4 rounded-full placeholder-gray-300 text-sm"/>
                        <Icon.FaUser className="absolute right-4 top-1/2 -translate-y-1/2"/>
                    </div>
                    <div className="relative">
                        <input type={eye ? 'text' : 'password'} id="password" name="password" value={form.password} onChange={handleChange} placeholder="Password" className="border border-gray-400 w-full py-3 px-4 rounded-full placeholder-gray-300 text-sm"/>
                        <span className="absolute right-4 top-1/2 -translate-y-1/2" onClick={()=> setEye(!eye)}>
                            {
                                eye ? <Icon.FaEye/> : <Icon.FaEyeSlash/>
                            }
                        </span>
                        
                    </div>
                    <div className="flex justify-between text-sm mt-4">
                        <div className="flex items-center gap-1"><input type="checkbox" name="remember" checked={form.remember} onChange={handleChange}/> Remember Me</div>
                        <div className="text-blue-500 cursor-pointer font-medium">Forget Password?</div>
                    </div>
                    <button className="cursor-pointer mt-6 text-center font-medium w-[90%] m-auto text-white block rounded-full bg-gradient-to-r from-[#ba2f01] to-violet-600 p-3 bg-[length:150%_200%] bg-left hover:bg-right transition-all duration-500 ease-in-out">LOGIN</button>
                </div>
            </div>
        </form>
    )
}
export default Login