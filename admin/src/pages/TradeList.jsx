import { useState } from 'react';
const tradeEnteries = [
  {
    "orderId": "ORD1001",
    "userId": "user001",
    "betAmount": 100,
    "result": "Win",
    "winningAmount": 200,
    "tradeType": "Up",
    "time": "2025-07-28 10:15",
    "status": "Completed"
  },
  {
    "orderId": "ORD1002",
    "userId": "user002",
    "betAmount": 150,
    "result": "Lose",
    "winningAmount": 0,
    "tradeType": "Down",
    "time": "2025-07-28 10:20",
    "status": "Completed"
  },
  {
    "orderId": "ORD1003",
    "userId": "user003",
    "betAmount": 200,
    "result": "Win",
    "winningAmount": 400,
    "tradeType": "Up",
    "time": "2025-07-28 10:25",
    "status": "Completed"
  },
  {
    "orderId": "ORD1004",
    "userId": "user004",
    "betAmount": 300,
    "result": "Lose",
    "winningAmount": 0,
    "tradeType": "Down",
    "time": "2025-07-28 10:30",
    "status": "Completed"
  },
  {
    "orderId": "ORD1005",
    "userId": "user005",
    "betAmount": 250,
    "result": "Win",
    "winningAmount": 500,
    "tradeType": "Up",
    "time": "2025-07-28 10:35",
    "status": "Completed"
  },
  {
    "orderId": "ORD1006",
    "userId": "user006",
    "betAmount": 180,
    "result": "Lose",
    "winningAmount": 0,
    "tradeType": "Down",
    "time": "2025-07-28 10:40",
    "status": "Completed"
  },
  {
    "orderId": "ORD1007",
    "userId": "user007",
    "betAmount": 120,
    "result": "Win",
    "winningAmount": 240,
    "tradeType": "Up",
    "time": "2025-07-28 10:45",
    "status": "Completed"
  },
  {
    "orderId": "ORD1008",
    "userId": "user008",
    "betAmount": 160,
    "result": "Lose",
    "winningAmount": 0,
    "tradeType": "Down",
    "time": "2025-07-28 10:50",
    "status": "Completed"
  }
]
;

const PAGE_SIZE = 7;

const TradeList = () => {
    const [page, setPage] = useState(1);
    const totalPages = Math.ceil(tradeEnteries.length / PAGE_SIZE);
    const pageData = tradeEnteries.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

    return (
        <>
            <div className="flex flex-col gap-2 lg:flex-row justify-between items-start lg:items-center mb-8">
                <h1 className="text-3xl font-bold">Betting List</h1>
                <input type="text" className="border border-[#9c9c9c] py-2 rounded-md px-2 outline-[#511d1d] md:w-100 w-full" placeholder="Search by User ID, Order ID, Phone
"/>
            </div>
            <div className='w-full block md:table rounded-md overflow-y-hidden border border-[#511d1d1e]' >
                <table className='w-full'>
                    <tr className=' bg-[#511d1d] text-white whitespace-nowrap'>
                        <th className='p-2'>Order ID</th>
                        <th className='p-2'>User ID</th>
                        <th className='p-2'>Bet Amount</th>
                        <th className='p-2'>Result</th>
                        <th className='p-2'>Winning Amount</th>
                        <th className='p-2'>Trade Type</th>
                        <th className='p-2'>Time</th>
                        <th className='p-2'>Status</th>
                    </tr>
                
                {pageData.length > 0 ? (
                    pageData.map((list,ids)=>(
                    <tr className='text-center border-t border-[#511d1d1e] whitespace-nowrap'  id={ids} key={list.userId + ids}>
                        <td className='p-2'>{list.orderId}</td>
                        <td className='p-2'>{list.userId}</td>
                        <td className='p-2'>{list.betAmount}</td>
                        <td className='p-2'>{list.result}</td>
                        <td className='p-2'>{list.winningAmount}</td>
                        <td className='p-2'>{list.tradeType}</td>
                        <td className='p-2'>{list.time}</td>
                        <td className='p-2'><span className="px-3 py-1 text-green-500 rounded-md">{list.status}</span></td>
                    </tr>
                    )) 
                    ) : (
                        <tr className='text-center'>
                            <td className='p-2'colspan={7}>No Betting List found</td>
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
export default TradeList;