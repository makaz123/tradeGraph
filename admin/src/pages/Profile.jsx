import { useParams, useLocation } from "react-router-dom";

const Profile = () => {
    const { userId } = useParams();
    const { state } = useLocation();
    
    const user = state?.user || memberList.find(u => u.user_id === Number(userId));
    if (!user) {
        return <div>User not found</div>;
    }

    return (
        <>
            <div className="flex flex-col md:flex-row gap-5">
                <div class="w-full md:w-1/3 p-4 bg-[#3c1c56] text-white rounded-lg shadow-lg" bis_skin_checked="1">
                    <div class="flex items-center gap-4 mb-4" bis_skin_checked="1">
                        <div class="bg-white text-[#400128] rounded-full p-2" bis_skin_checked="1">
                            <svg stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 24 24" class="text-3xl" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                                <path fill="none" d="M0 0h24v24H0z"></path>
                                <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"></path>
                            </svg>
                        </div>
                        <div bis_skin_checked="1">
                            <h2 class="text-xl font-bold">Memberundefined</h2>
                            <p class="text-sm">ID: {user.user_id}</p>
                            <p class="text-sm">Mobile: Not available</p>
                        </div>
                    </div>
                    <div class="bg-white text-[#3c1c56] p-4 rounded-lg shadow-md" bis_skin_checked="1">
                        <p class="flex justify-between border-b p-2"><span class="font-medium">Balance:</span><span class="font-bold">₹{user.amount}</span></p>
                        <p class="flex justify-between border-b p-2"><span>Total Recharge:</span><span>₹0.0</span></p>
                        <p class="flex justify-between border-b p-2"><span>Total Withdrawals:</span><span>₹20000.00</span></p>
                        <p class="flex justify-between border-b p-2"><span>Referral Code:</span><span class="font-mono">None</span></p>
                        <p class="flex justify-between border-b p-2"><span>Referred By:</span><span>None</span></p>
                        <p class="flex justify-between border-b p-2"><span>Status:</span><span class="font-semibold text-red-600">{user.status}</span></p>
                        <button class="mt-4 p-2 rounded w-full text-white font-semibold transition bg-[#400128] hover:bg-[#400128c4]">ADMIN</button>
                    </div>
                </div>

                <div class="flex flex-col w-full space-y-6" bis_skin_checked="1">
                    <div class="bg-[#3c1c56] text-white p-4 rounded-lg shadow-lg" bis_skin_checked="1">
                        <h3 class="font-bold text-lg text-center mb-4">Withdrawal History</h3>
                        <div class="overflow-x-auto" bis_skin_checked="1">
                            <table class="min-w-full bg-white text-[#311449] rounded-md">
                                    <tr class="bg-[#311449] text-white">
                                        <th class="p-3">ID</th>
                                        <th class="p-3">Amount</th>
                                        <th class="p-3">Bank</th>
                                        <th class="p-3">Status</th>
                                        <th class="p-3">Time</th>
                                    </tr>
                                    <tr class="border-b border-orange-100 hover:bg-orange-50 text-center">
                                        <td class="p-3">2</td>
                                        <td class="p-3">₹123.00</td>
                                        <td class="p-3"></td>
                                        <td class="p-3"><span class="px-2 py-1 rounded-full text-xs bg-red-100 text-red-800">1</span></td>
                                        <td class="p-3"></td>
                                    </tr>
                                    <tr class="border-b border-orange-100 hover:bg-orange-50 text-center">
                                        <td class="p-3">1</td>
                                        <td class="p-3">₹100.50</td>
                                        <td class="p-3">Bank of India</td>
                                        <td class="p-3"><span class="px-2 py-1 rounded-full text-xs bg-red-100 text-red-800">1</span></td>
                                        <td class="p-3"></td>
                                    </tr>
                            </table>
                        </div>
                    </div>
                    <div class="bg-[#3c1c56] text-white p-4 rounded-lg shadow-lg" bis_skin_checked="1">
                        <h3 class="font-bold text-lg text-center mb-4">Recharge History</h3>
                        <div class="overflow-x-auto" bis_skin_checked="1">
                            <table class="min-w-full bg-white text-[#311449] rounded-md">
                                <thead>
                                    <tr class="bg-[#311449] text-white">
                                        <th class="p-3">ID</th>
                                        <th class="p-3">Amount</th>
                                        <th class="p-3">Code</th>
                                        <th class="p-3">Status</th>
                                        <th class="p-3">Time</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td colspan="5" class="text-center p-4 text-gray-500">No recharge records found</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                    <div class="bg-[#3c1c56] text-white p-4 rounded-lg shadow-lg" bis_skin_checked="1">
                        <h3 class="font-bold text-lg text-center mb-4">Bet History</h3>
                        <div class="overflow-x-auto" bis_skin_checked="1">
                            <table class="min-w-full bg-white text-[#311449] rounded-md">
                                <thead>
                                    <tr class="bg-[#311449] text-white">
                                        <th class="p-3">Periods</th>
                                        <th class="p-3">Amount</th>
                                        <th class="p-3">Type</th>
                                        <th class="p-3">Status</th>
                                        <th class="p-3">Time</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td colspan="5" class="text-center p-4 text-gray-500">No bet records found</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

            </div>
        </>
    )
}
export default Profile;