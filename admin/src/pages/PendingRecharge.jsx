import Swal from 'sweetalert2';
import Icon from "../components/Icons";
import { useState } from 'react';
const pendingRechargeList = [
  {
    "s_no": 1,
    "user_id": 1064,
    "type": "PhonePe",
    "utr_no": "743123",
    "amount": 12.0,
    "time": "2025-04-01",
    "order": "W20250405600414",
    "status": "0"
  },
  {
    "s_no": 2,
    "user_id": 1065,
    "type": "PayTM",
    "utr_no": "845672",
    "amount": 25.0,
    "time": "2025-04-02",
    "order": "W20250405600415",
    "status": "1"
  },
  {
    "s_no": 3,
    "user_id": 1066,
    "type": "Google Pay",
    "utr_no": "956783",
    "amount": 15.5,
    "time": "2025-04-03",
    "order": "W20250405600416",
    "status": "0"
  },
  {
    "s_no": 4,
    "user_id": 1067,
    "type": "Bank Transfer",
    "utr_no": "647382",
    "amount": 30.0,
    "time": "2025-04-04",
    "order": "W20250405600417",
    "status": "1"
  },
  {
    "s_no": 5,
    "user_id": 1068,
    "type": "PhonePe",
    "utr_no": "738492",
    "amount": 18.0,
    "time": "2025-04-05",
    "order": "W20250405600418",
    "status": "0"
  },
  {
    "s_no": 6,
    "user_id": 1069,
    "type": "PayTM",
    "utr_no": "829374",
    "amount": 40.0,
    "time": "2025-04-06",
    "order": "W20250405600419",
    "status": "1"
  },
  {
    "s_no": 7,
    "user_id": 1070,
    "type": "Google Pay",
    "utr_no": "912837",
    "amount": 22.0,
    "time": "2025-04-07",
    "order": "W20250405600420",
    "status": "0"
  },
  {
    "s_no": 8,
    "user_id": 1071,
    "type": "Bank Transfer",
    "utr_no": "654321",
    "amount": 35.0,
    "time": "2025-04-08",
    "order": "W20250405600421",
    "status": "1"
  },
  {
    "s_no": 9,
    "user_id": 1072,
    "type": "PhonePe",
    "utr_no": "789012",
    "amount": 10.0,
    "time": "2025-04-09",
    "order": "W20250405600422",
    "status": "0"
  },
  {
    "s_no": 10,
    "user_id": 1073,
    "type": "PayTM",
    "utr_no": "890123",
    "amount": 50.0,
    "time": "2025-04-10",
    "order": "W20250405600423",
    "status": "1"
  }
];
const PAGE_SIZE = 7;

const PendingRecharge = () => {

    const [rechargeStatus,setRechargeStatus] = useState(false);
    const [page, setPage] = useState(1);
    const totalPages = Math.ceil(pendingRechargeList.length / PAGE_SIZE);
    const pageData = pendingRechargeList.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

    const handleApprove = (userId) => {
        Swal.fire({
            title: "Are you sure?",
            text: "Do you want to approve this recharge?",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, approve it!"
            }).then((result) => {
            if (result.isConfirmed) {
                setRechargeStatus(prev => ({ ...prev, [userId]:true}));
                Swal.fire({
                title: "Approved",
                text: "The user has been approved successfully.",
                icon: "success"
                });
            }
        });
    };

    const handleReject = (userId) => {
        Swal.fire({
            title: "Are you sure?",
            text: "Do you want to reject this recharge?",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, reject it!"
            }).then((result) => {
            if (result.isConfirmed) {
                setRechargeStatus(prev => ({ ...prev, [userId]:false}));
                Swal.fire({
                title: "Rejected",
                text: "The user has been rejected successfully.",
                icon: "success"
                });
            }
        });
    };
    return (
        <>
            <div className="flex flex-col gap-2 lg:flex-row justify-between items-start lg:items-center mb-8">
                <h1 className="text-3xl font-bold">Pending Recharge</h1>
                <input type="text" className="border border-[#9c9c9c] py-2 rounded-md px-2 outline-[#511d1d] md:w-100 w-full" placeholder="Search Agents ...."/>
            </div>
            <div className='w-full block md:table rounded-md overflow-y-hidden border border-[#511d1d1e]' >
                <table className='w-full'>
                    <tr className=' bg-[#511d1d] text-white whitespace-nowrap'>
                        <th className='p-2'>#</th>
                        <th className='p-2'>User ID</th>
                        <th className='p-2'>Type</th>
                        <th className='p-2'>Amount</th>
                        <th className='p-2'>UTR No</th>
                        <th className='p-2'>Time</th>
                        <th className='p-2'>Order ID</th>
                        <th className='p-2'>Status</th>
                        <th className='p-2'>Action</th>
                    </tr>
                
                {pageData.length > 0 ? (
                    pageData.map((list,ids)=>(
                    <tr className='text-center border-t border-[#511d1d1e] whitespace-nowrap'  id={ids} key={list.user_id + ids}>
                        <td className='p-2'>{list.s_no}</td>
                        <td className='p-2'>{list.user_id}</td>
                        <td className='p-2'>{list.type}</td>
                        <td className='p-2'>{list.amount}</td>
                        <td className='p-2'>{list.utr_no}</td>
                        <td className='p-2'>{list.time}</td>
                        <td className='p-2'>{list.order}</td>
                        <td className='p-2'>
                            <span className={`px-3 py-1 ${rechargeStatus[list.user_id] === true ? "bg-green-500" : rechargeStatus[list.user_id] === false ? "bg-red-500" : "bg-yellow-400" } rounded-md text-white`}>
                                {rechargeStatus[list.user_id] === true ? "Approved" : rechargeStatus[list.user_id] === false ? "Rejected" : "Pending"}
                            </span>
                            </td>
                        <td className='p-2 flex gap-2 justify-center'>
                            <span className="px-3 py-1 rounded-md text-white flex gap-1 items-center bg-green-500" onClick={() => handleApprove(list.user_id,!rechargeStatus[list.user_id])}><Icon.IoCheckmark/></span>
                            <span className="px-3 py-1 rounded-md text-white flex gap-1 items-center bg-red-500" onClick={() => handleReject(list.user_id,!rechargeStatus[list.user_id])}><Icon.MdDeleteForever/></span>
                        </td>

                    </tr>
                    )) 
                    ) : (
                        <tr className='text-center'>
                            <td className='p-2'colspan={7}>No Pending Recharge found</td>
                        </tr>
                    )
                }
                    
                </table>
            </div>

            <div className='flex justify-between mt-5'>
                <div>
                    Showing Page <span>{page}</span> of <span>{totalPages}</span>
                </div>
                <div className='flex gap-2'>
                    <button
                        className={`px-3 py-1 rounded bg-gray-200 ${page == 1 ? "bg-gray-200 border border-gray-300":"bg-gray-700 text-white"}`}
                        onClick={() => setPage(page - 1)}
                        disabled={page === 1}
                    >
                        Prev
                    </button>
                    <button
                        className={`px-3 py-1 rounded bg-gray-200 ${page == totalPages ? "bg-gray-200 border border-gray-300":"bg-gray-700 text-white"}`}
                        onClick={() => setPage(page + 1)}
                        disabled={page === totalPages}
                    >
                        Next
                    </button>
                </div>
            </div>
        </>
    )
}
export default PendingRecharge;