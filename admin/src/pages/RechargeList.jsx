import { useState } from 'react';
const PAGE_SIZE = 7;
const rechargeEntries = []
const RechargeList = () => {

    const [page, setPage] = useState(1);
    const totalPages = Math.ceil(rechargeEntries.length / PAGE_SIZE);
    const pageData = rechargeEntries.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

    return (
        <>
            <div className="flex flex-col gap-2 lg:flex-row justify-between items-start lg:items-center mb-8">
                <h1 className="text-3xl font-bold">Recharge List</h1>
                <input type="text" className="border border-[#9c9c9c] py-2 rounded-md px-2 outline-[#511d1d] md:w-100 w-full" placeholder="Search by User ID, Order ID, Phone
"/>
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
                        <td className='p-2'><span className={`px-3 py-1 ${list.status === "Approved" ? "text-green-500" : "text-red-500"} rounded-md`}>{list.status}</span></td>
                    </tr>
                    )) 
                    ) : (
                        <tr className='text-center'>
                            <td className='p-2'colspan={8}>No Recharge Entries found</td>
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
export default RechargeList;