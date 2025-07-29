import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import icons from '../components/icons';
import { useSelector, useDispatch } from 'react-redux';
import { toast } from 'react-toastify';
import {userLogin} from '../redux/slices/authSlice'


const Login = () => {
    
  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    phoneNumber: '',
    password: '',
    remember: false
  });

  const { isLoading } = useSelector((state) => state.auth);

  const dispatch = useDispatch();
  const navigate = useNavigate();


  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Client-side validation
    if (!/^\d{10}$/.test(formData.phoneNumber)) {
      toast.error('Phone number must be 10 digits');
      return;
    }

    if (!/(?=.*[a-zA-Z])(?=.*\d)/.test(formData.password)) {
      toast.error('Password must contain at least one letter and one number');
      return;
    }

    try {
      await dispatch(userLogin(formData)).unwrap();
      toast.success('Login Successful');

      if (formData.remember) {
        localStorage.setItem('rememberedPhone', formData.phoneNumber);
      } else {
        localStorage.removeItem('rememberedPhone');
      }
      navigate('/trade');
    } catch (error) {
      if (Array.isArray(error.errors)) {
        error.errors.forEach((e) => toast.error(e.msg));
      } else {
        toast.error(error.message || 'An error occurred during login');
      }
    }
  };

  return (
    <form onSubmit={handleSubmit} className='py-4 px-7'>
    
      <div>
        <label htmlFor="phone">Phone</label>
        <div className="relative p-2 border border-gray-600 rounded-md mt-2 bg-gray-700">
          <span className="absolute top-1/2 -translate-y-1/2">
            <icons.BsPhoneFill className="text-lg" />
          </span>
          <input
            type="text"
            id="phone"
            name="phoneNumber"
            placeholder="0000000000"
            className="w-full pl-7 outline-none bg-transparent"
            value={formData.phoneNumber}
            onChange={handleChange}
            pattern="\d{10}"
            required
          />
        </div>
      </div>

  
      <div className="mt-3">
        <label htmlFor="password">Password</label>
        <div className="relative p-2 border border-gray-600 rounded-md mt-2 bg-gray-700">
          <span className="absolute top-1/2 -translate-y-1/2">
            <icons.FaLock className="text-lg" />
          </span>
          <input
            type={showPassword ? 'text' : 'password'}
            id="password"
            name="password"
            placeholder="••••••••"
            className="w-full pl-7 outline-none"
            value={formData.password}
            onChange={handleChange}
            required
          />
          <span
            className="absolute top-1/2 -translate-y-1/2 right-2 cursor-pointer"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? <icons.FaEye /> : <icons.FaEyeSlash />}
          </span>
        </div>
      </div>

   
      <div className="mt-3 flex justify-between items-center">
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            name="remember"
            checked={formData.remember}
            onChange={handleChange}
          /> Remember me
        </label>
        <div className="text-blue-500 cursor-pointer">Forget Password?</div>
      </div>

  
      <button
        type="submit"
        disabled={isLoading}
        className="mt-3 bg-sky-500 text-white w-full rounded-md py-2 hover:bg-sky-600 flex items-center justify-center gap-2"
      >
        {isLoading ? "Signing..." : "Sign In"} <icons.IoMdArrowRoundForward className="text-md" />
      </button>

   
      <div className="mt-3 text-center">
        Don&apos;t have an account? <Link to="/signup" className="text-blue-500">Sign up</Link>
      </div>
    </form>
  );
};

export default Login;
