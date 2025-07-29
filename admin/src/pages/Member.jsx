import Swal from 'sweetalert2';
import { useState } from 'react';
import Icon from "../components/Icons";
import { Link } from "react-router-dom";
const memberList = [
  {
    "s_no": 1,
    "user_id": 1064,
    "position": "User",
    "amount": 12.0,
    "password": "6543",
    "status": "Inactive",
  },
  {
    "s_no": 2,
    "user_id": 1065,
    "position": "Admin",
    "amount": 25.0,
    "password": "1234",
    "status": "Active",
  },
  {
    "s_no": 3,
    "user_id": 1066,
    "position": "User",
    "amount": 15.5,
    "password": "7890",
    "status": "Inactive",
  },
  {
    "s_no": 4,
    "user_id": 1067,
    "position": "Manager",
    "amount": 30.0,
    "password": "4567",
    "status": "Active",
  },
  {
    "s_no": 5,
    "user_id": 1068,
    "position": "User",
    "amount": 18.0,
    "password": "8520",
    "status": "Inactive",
  },
  {
    "s_no": 6,
    "user_id": 1069,
    "position": "Admin",
    "amount": 40.0,
    "password": "9632",
    "status": "Active",
  },
  {
    "s_no": 7,
    "user_id": 1070,
    "position": "User",
    "amount": 22.0,
    "password": "7412",
    "status": "Inactive",
  },
  {
    "s_no": 8,
    "user_id": 1071,
    "position": "Manager",
    "amount": 35.0,
    "password": "1597",
    "status": "Active",
  },
  {
    "s_no": 9,
    "user_id": 1072,
    "position": "User",
    "amount": 10.0,
    "password": "7531",
    "status": "Inactive",
  },
  {
    "s_no": 10,
    "user_id": 1073,
    "position": "Admin",
    "amount": 50.0,
    "password": "2584",
    "status": "Active",
  }
]

const PAGE_SIZE = 7;
const Member = () => {
    const [blockedUsers,setBlockedUsers] = useState(false);
    const [page, setPage] = useState(1);
    const totalPages = Math.ceil(memberList.length / PAGE_SIZE);
    const pageData = memberList.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

   const handleBlockedUser = (userId,action) => {
        Swal.fire({
            title: "Are you sure?",
            text: `Do you want to ${action ? "block":"unblock"} this user?`,
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: `Yes, ${action ? "block":"unblock"} it!`
            }).then((result) => {
            if (result.isConfirmed) {
                setBlockedUsers(prev => ({ ...prev, [userId]: action }));
                Swal.fire({
                title: `${action ? "Blocked" : "Unblocked"}`,
                text: `The user has been ${action ? " blocked" : "unblocked"} successfully.`,
                icon: "success"
                });
            }
        });
    };
    return (
        <>
            <div className="flex flex-col gap-2 lg:flex-row justify-between items-start lg:items-center mb-8">
                <h1 className="text-3xl font-bold">Member List</h1>
                <input type="text" className="border border-[#9c9c9c] py-2 rounded-md px-2 outline-[#511d1d] md:w-100 w-full" placeholder="Search for a Member"/>
            </div>
            <div className='w-full block md:table rounded-md overflow-y-hidden border border-[#511d1d1e]' >
                <table className='w-full'>
                    <tr className=' bg-[#511d1d] text-white whitespace-nowrap'>
                        <th className='p-2'>S no.</th>
                        <th className='p-2'>User ID</th>
                        <th className='p-2'>Position</th>
                        <th className='p-2'>Amount</th>
                        <th className='p-2'>Password</th>
                        <th className='p-2'>Status</th>
                        <th className='p-2'>Action</th>
                    </tr>
                
                {pageData.length > 0 ? (
                    pageData.map((list,ids)=>(
                    <tr className='text-center border-t border-[#511d1d1e] whitespace-nowrap'  id={ids} key={list.user_id + ids}>
                        <td className='p-2'>{list.s_no}</td>
                        <td className='p-2'>{list.user_id}</td>
                        <td className='p-2'>{list.position}</td>
                        <td className='p-2'>{list.amount}</td>
                        <td className='p-2'>{list.password}</td>
                        <td className='p-2'><span className="px-3 py-1 bg-red-500 rounded-md text-white">{list.status}</span></td>
                        
                        <td className='p-2 flex gap-2 justify-center'>
                            <Link to='/profile' state={{ user: list }}><span className="px-3 py-1 rounded-md text-white flex gap-1 items-center bg-sky-600"><Icon.FaUserAlt /> Profile</span></Link>
                            <span className={`px-3 py-1 rounded-md text-white flex gap-1 items-center  ${blockedUsers[list.user_id] ? "bg-red-500":"bg-green-500"}`}   onClick={()=> handleBlockedUser(list.user_id,!blockedUsers[list.user_id])} > {blockedUsers[list.user_id]? (<><Icon.FaLock /> Block</>):(<><Icon.FaUnlock /> Unblock</>)  }</span>
                        </td>
                    </tr>
                    )) 
                    ) : (
                        <tr className='text-center'>
                            <td className='p-2'colspan={7}>No Member found</td>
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
export default Member;