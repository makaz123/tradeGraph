import Icon from "../components/Icons";
import { useState } from 'react';
const agentList = [
  {
    "sno": 1,
    "userId": "user001",
    "position": "Manager",
    "amount": 2500,
    "password": "pass123",
    "status": "Active",
    "action": "Edit"
  },
  {
    "sno": 2,
    "userId": "user002",
    "position": "Developer",
    "amount": 1800,
    "password": "devpass",
    "status": "Inactive",
    "action": "Edit"
  },
  {
    "sno": 3,
    "userId": "user003",
    "position": "Tester",
    "amount": 1500,
    "password": "test@321",
    "status": "Active",
    "action": "Edit"
  }
]

const PAGE_SIZE = 7;
const Agent = () => {
    const [page, setPage] = useState(1);
    const totalPages = Math.ceil(agentList.length / PAGE_SIZE);
    const pageData = agentList.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
    return (
        <>
            <div className="flex flex-col gap-2 lg:flex-row justify-between items-start lg:items-center mb-8">
                <h1 className="text-3xl font-bold">Agents</h1>
                <input type="text" className="border border-[#9c9c9c] py-2 rounded-md px-2 outline-[#511d1d] md:w-100 w-full" placeholder="Search Agents ...."/>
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
                        <td className='p-2'>{list.sno}</td>
                        <td className='p-2'>{list.userId}</td>
                        <td className='p-2'>{list.position}</td>
                        <td className='p-2'>{list.amount}</td>
                        <td className='p-2'>{list.password}</td>
                        <td className='p-2'><span className="px-3 py-1 bg-red-500 rounded-md text-white">{list.status}</span></td>
                        
                        <td className='p-2 flex gap-2 justify-center'>
                            <span className="px-3 py-1 rounded-md text-white flex gap-1 items-center bg-red-500">{list.action}</span>
                        </td>
                    </tr>
                    )) 
                    ) : (
                        <tr className='text-center'>
                            <td className='p-2'colspan={7}>No Agent found</td>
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
export default Agent;