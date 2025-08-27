import React from "react";
import AccountNav from "../components/AccountHeader";

const Account = () => {
  return (
    <div className=" md:bg-[#181b29] text-white flex flex-col w-full h-fit mb-2 md:p-3 mt-2 md:mt-0">
      <AccountNav />
      <div className="w-full max-w-5xl flex flex-col lg:flex-row gap-3 mt-3">
        {/* Personal Data */}
        <div className="flex-1 bg-[#23263a] rounded-lg p-6 shadow-md">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-20 h-20 rounded-full bg-[#2b3040] flex items-center justify-center text-4xl">
              <span role="img" aria-label="avatar">👤</span>
            </div>
            <div>
              <div className="font-bold text-lg">makazrakesh@gmail.com</div>
              <div className="text-sm text-gray-400">ID: 64064785</div>
              <div className="mt-1 inline-block bg-red-600 text-xs px-2 py-1 rounded">Not verified</div>
            </div>
          </div>
          <form className="space-y-4">
            <div>
              <label className="block text-xs mb-1">Nickname</label>
              <input className="w-full bg-[#181b29] rounded px-3 py-2 text-sm" value="#64064785" disabled />
            </div>
            <div>
              <label className="block text-xs mb-1">First Name</label>
              <input className="w-full bg-[#181b29] rounded px-3 py-2 text-sm" placeholder="Empty" />
            </div>
            <div>
              <label className="block text-xs mb-1">Last Name</label>
              <input className="w-full bg-[#181b29] rounded px-3 py-2 text-sm" placeholder="Empty" />
            </div>
            <div>
              <label className="block text-xs mb-1">Date of birth</label>
              <input className="w-full bg-[#181b29] rounded px-3 py-2 text-sm" placeholder="dd-mm-yyyy" />
            </div>
            <div>
              <label className="block text-xs mb-1">Aadhaar</label>
              <input className="w-full bg-[#181b29] rounded px-3 py-2 text-sm" placeholder="Empty" />
            </div>
            <div>
              <label className="block text-xs mb-1">Email</label>
              <div className="flex items-center gap-2">
                <input className="w-full bg-[#181b29] rounded px-3 py-2 text-sm" value="makazrakesh@gmail.com" disabled />
                <span className="text-xs text-red-400">Unverified</span>
                <button type="button" className="text-xs bg-blue-700 px-2 py-1 rounded">RESEND</button>
              </div>
            </div>
            <div>
              <label className="block text-xs mb-1">Country</label>
              <select className="w-full bg-[#181b29] rounded px-3 py-2 text-sm">
                <option>India</option>
                {/* Add more countries as needed */}
              </select>
            </div>
          </form>
        </div>
        {/* Documents Verification */}
        <div className="flex-1 bg-[#23263a] rounded-lg p-6 shadow-md flex flex-col items-center">
          <div className="w-full">
            <div className="font-bold mb-4">Documents verification:</div>
            <div className="bg-red-900/60 border border-red-500 text-red-300 px-4 py-3 rounded">
              <span className="font-bold mr-2">!</span>
              You need fill identity information before verification your profile.
            </div>
          </div>
        </div>
        {/* Security */}
        <div className="flex-1 bg-[#23263a] rounded-lg p-6 shadow-md">
          <div className="font-bold mb-4">Security:</div>

          <form className="space-y-3">
            <div>
              <label className="block text-xs mb-1">Old password</label>
              <input type="password" className="w-full bg-[#181b29] rounded px-3 py-2 text-sm" />
            </div>
            <div>
              <label className="block text-xs mb-1">New password</label>
              <input type="password" className="w-full bg-[#181b29] rounded px-3 py-2 text-sm" />
            </div>
            <div>
              <label className="block text-xs mb-1">Confirm new password</label>
              <input type="password" className="w-full bg-[#181b29] rounded px-3 py-2 text-sm" />
            </div>
            <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 rounded py-2 font-bold mt-2">
              Change Password
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Account;