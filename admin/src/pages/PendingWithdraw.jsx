import Swal from 'sweetalert2';
import Icon from "../components/Icons";
import { useState } from 'react';
const pendingWithdrawList = [
  {
    "sNo": 1,
    "userId": "user123",
    "amount": 500,
    "type": "Deposit",
    "usdt": "Yes",
    "utr": "TXN001",
    "status": "Completed",
    "date": "2025-07-27 14:35",
    "action": "View"
  },
  {
    "sNo": 2,
    "userId": "user456",
    "amount": 300,
    "type": "Withdraw",
    "usdt": "No",
    "utr": "TXN002",
    "status": "Pending",
    "date": "2025-07-26 11:20",
    "action": "Approve"
  },
  {
    "sNo": 3,
    "userId": "user789",
    "amount": 750,
    "type": "Deposit",
    "usdt": "Yes",
    "utr": "TXN003",
    "status": "Failed",
    "date": "2025-07-25 09:50",
    "action": "Retry"
  },
  {
    "sNo": 4,
    "userId": "user321",
    "amount": 1200,
    "type": "Withdraw",
    "usdt": "Yes",
    "utr": "TXN004",
    "status": "Completed",
    "date": "2025-07-24 16:10",
    "action": "View"
  },
  {
    "sNo": 5,
    "userId": "user654",
    "amount": 100,
    "type": "Deposit",
    "usdt": "No",
    "utr": "TXN005",
    "status": "Processing",
    "date": "2025-07-23 18:25",
    "action": "Cancel"
  }
];
const PAGE_SIZE = 7;

const PendingWithdraw = () => {

    const [pendingWithdraw,setPendingWithdraw] = useState(false);

    const [page, setPage] = useState(1);
    const totalPages = Math.ceil(pendingWithdrawList.length / PAGE_SIZE);
    const pageData = pendingWithdrawList.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);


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
                setPendingWithdraw(prev => ({ ...prev, [userId]:true}));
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
                setPendingWithdraw(prev => ({ ...prev, [userId]:false}));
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
                <h1 className="text-3xl font-bold">Pending Withdraw</h1>
                <input type="text" className="border border-[#9c9c9c] py-2 rounded-md px-2 outline-[#511d1d] md:w-100 w-full" placeholder="Enter Phone Number, User ID, or Order ID to search"/>
            </div>
            <div className='w-full block md:table rounded-md overflow-y-hidden border border-[#511d1d1e]' >
                <table className='w-full'>
                    <tr className=' bg-[#511d1d] text-white whitespace-nowrap'>
                        <th className='p-2'>#</th>
                        <th className='p-2'>User ID</th>
                        <th className='p-2'>Amount</th>
                        <th className='p-2'>Type</th>
                        <th className='p-2'>USDT</th>
                        <th className='p-2'>UTR No</th>
                        <th className='p-2'>Status</th>
                        <th className='p-2'>Date</th>
                        <th className='p-2'>Action</th>
                    </tr>
                
                {pageData.length > 0 ? (
                    pageData.map((list,ids)=>(
                    <tr className='text-center border-t border-[#511d1d1e] whitespace-nowrap'  id={ids} key={list.userId + ids}>
                        <td className='p-2'>{list.sNo}</td>
                        
                        <td className='p-2'>{list.userId}</td>
                        <td className='p-2'>{list.amount}</td>
                        <td className='p-2'>{list.type}</td>
                        <td className='p-2'>{list.usdt}</td>
                        <td className='p-2'>{list.utr}</td>
                        <td className='p-2'><span className={`px-3 py-1 ${pendingWithdraw[list.userId] === true ? "bg-green-500" : pendingWithdraw[list.userId] === false ? "bg-red-500" : "bg-yellow-400" } rounded-md text-white`}>{pendingWithdraw[list.userId] === true ? "Approved" : pendingWithdraw[list.userId] === false ? "Rejected" : "Pending"}</span></td>
                        <td className='p-2'>{list.date}</td>
                        <td className='p-2 flex gap-2 justify-center'>
                            <span className="px-3 py-1 rounded-md text-white flex gap-1 items-center bg-green-500" onClick={() => handleApprove(list.userId,!pendingWithdraw[list.userId])}><Icon.IoCheckmark/></span>
                            <span className="px-3 py-1 rounded-md text-white flex gap-1 items-center bg-red-500" onClick={() => handleReject(list.userId,!pendingWithdraw[list.userId])}><Icon.MdDeleteForever/></span>
                        </td>
                    </tr>
                    )) 
                    ) : (
                        <tr className='text-center'>
                            <td className='p-2'colspan={9}>No Pending Withdraw found</td>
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
export default PendingWithdraw;