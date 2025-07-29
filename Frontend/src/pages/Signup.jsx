import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import icons from "../components/icons";
import { useDispatch, useSelector } from "react-redux";
import { userRegister } from "../redux/slices/authSlice";
import { toast } from "react-toastify";

const Signup = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isLoading } = useSelector((state) => state.auth);

  const [formData, setFormData] = useState({
    phoneNumber: "",
    password: "",
    confirmPassword: "",
    otp: "",
    refer: "",
    isAdult: false,
  });

  const handleChange = (e) => {
    const { name, type, checked, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();


    if (formData.password !== formData.confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    if (!/^\d{10}$/.test(formData.phoneNumber)) {
      toast.error("Phone number must be 10 digits");
      return;
    }

    if (formData.otp.length !== 4) {
      toast.error("OTP must be 4 digits");
      return;
    }

    if (!formData.isAdult) {
      toast.error("You must be 18 years or older");
      return;
    }

    try {

      await dispatch(userRegister(formData)).unwrap();
      toast.success("Signup Successful");
      navigate('/trade');


 

    
    } catch (error) {
      if (Array.isArray(error.errors)) {
        error.errors.forEach((e) => toast.error(e.msg));
      } else {
        toast.error(error.message || "Something went wrong");
      }
    }
  };

  return (
    <form onSubmit={handleSubmit} className="py-4 px-7">
    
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
            onChange={handleChange}
            value={formData.phoneNumber}
            className="w-full pl-7 outline-none"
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
            type="password"
            id="password"
            name="password"
            onChange={handleChange}
            value={formData.password}
            placeholder="••••••••"
            className="w-full pl-7 outline-none"
            required
          />
        </div>
      </div>

  
      <div className="mt-3">
        <label htmlFor="confirmPassword">Confirm Password</label>
        <div className="relative p-2 border border-gray-600 rounded-md mt-2 bg-gray-700">
          <span className="absolute top-1/2 -translate-y-1/2">
            <icons.FaLock className="text-lg" />
          </span>
          <input
            type="password"
            id="confirmPassword"
            name="confirmPassword"
            onChange={handleChange}
            value={formData.confirmPassword}
            placeholder="••••••••"
            className="w-full pl-7 outline-none"
            required
          />
        </div>
      </div>

  
      <div className="mt-3">
        <label htmlFor="otp">OTP</label>
        <div className="relative p-2 border border-gray-600 rounded-md mt-2 bg-gray-700">
          <span className="absolute top-1/2 -translate-y-1/2">
            <icons.TbPasswordUser className="text-lg" />
          </span>
          <input
            type="text"
            id="otp"
            name="otp"
            value={formData.otp}
            onChange={handleChange}
            placeholder="****"
            className="w-full pl-7 outline-none"
            required
          />
        </div>
      </div>

      <div className="mt-3">
        <label htmlFor="refer">Referred By</label>
        <div className="relative p-2 border border-gray-600 rounded-md mt-2 bg-gray-700">
          <span className="absolute top-1/2 -translate-y-1/2">
            <icons.TbPasswordUser className="text-lg" />
          </span>
          <input
            type="text"
            id="refer"
            name="refer"
            placeholder="Referral code (optional)"
            value={formData.refer}
            onChange={handleChange}
            className="w-full pl-7 outline-none"
          />
        </div>
      </div>

 
      <div className="flex items-center mt-3 gap-2">
        <input
          type="checkbox"
          id="isAdult"
          name="isAdult"
          checked={formData.isAdult}
          onChange={handleChange}
          required
        />
        <label htmlFor="isAdult" className="leading-4 text-[13px]">
          I confirm that I am 18 years old or older and accept the Terms of Service
        </label>
      </div>


      <button
        type="submit"
        className="mt-3 bg-sky-500 text-white w-full rounded-md py-2 hover:bg-sky-600 flex items-center justify-center gap-2"
        disabled={isLoading}
      >
        {isLoading ? "Signing...." : "Sign Up"}
        <icons.IoMdArrowRoundForward className="text-md" />
      </button>

  
      <div className="mt-3 text-center">
        Already have an account?{" "}
        <Link to="/login" className="text-blue-500">
          Sign in
        </Link>
      </div>
    </form>
  );
};

export default Signup;
