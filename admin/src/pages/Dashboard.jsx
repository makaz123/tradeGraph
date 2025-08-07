import Swal from 'sweetalert2';
import { useState , useEffect} from 'react';
import axios from 'axios';

const data=[
  {
    "order_id": "ORD12345",
    "user_id": "USR1001",
    "amount": 1500.75,
    "type": "Buy",
    "trade": "BTC/USD",
    "status": "Completed",
    "time": "2025-07-17T13:45:30Z"
  },
  {
    "order_id": "ORD12346",
    "user_id": "USR1002",
    "amount": 250.00,
    "type": "Sell",
    "trade": "ETH/USD",
    "status": "Pending",
    "time": "2025-07-17T13:50:12Z"
  },
  {
    "order_id": "ORD12347",
    "user_id": "USR1003",
    "amount": 900.00,
    "type": "Buy",
    "trade": "XRP/USD",
    "status": "Failed",
    "time": "2025-07-17T14:05:45Z"
  },
  {
    "order_id": "ORD12347",
    "user_id": "USR1003",
    "amount": 900.00,
    "type": "Buy",
    "trade": "XRP/USD",
    "status": "Failed",
    "time": "2025-07-17T14:05:45Z"
  },
  {
    "order_id": "ORD12347",
    "user_id": "USR1003",
    "amount": 900.00,
    "type": "Buy",
    "trade": "XRP/USD",
    "status": "Failed",
    "time": "2025-07-17T14:05:45Z"
  },
  {
    "order_id": "ORD12347",
    "user_id": "USR1003",
    "amount": 900.00,
    "type": "Buy",
    "trade": "XRP/USD",
    "status": "Failed",
    "time": "2025-07-17T14:05:45Z"
  },
  {
    "order_id": "ORD12347",
    "user_id": "USR1003",
    "amount": 1900.00,
    "type": "Buy",
    "trade": "XRP/USD",
    "status": "Failed",
    "time": "2025-07-17T14:05:45Z"
  },
  {
    "order_id": "ORD12346",
    "user_id": "USR1002",
    "amount": 250.00,
    "type": "Sell",
    "trade": "ETH/USD",
    "status": "Pending",
    "time": "2025-07-17T13:50:12Z"
  },
  {
    "order_id": "ORD12347",
    "user_id": "USR1003",
    "amount": 1900.00,
    "type": "Buy",
    "trade": "XRP/USD",
    "status": "Failed",
    "time": "2025-07-17T14:05:45Z"
  },
  {
    "order_id": "ORD12346",
    "user_id": "USR1002",
    "amount": 250.00,
    "type": "Sell",
    "trade": "ETH/USD",
    "status": "Pending",
    "time": "2025-07-17T13:50:12Z"
  },
  {
    "order_id": "ORD12346",
    "user_id": "USR1002",
    "amount": 250.00,
    "type": "Sell",
    "trade": "ETH/USD",
    "status": "Pending",
    "time": "2025-07-17T13:50:12Z"
  }
]

const PAGE_SIZE = 5;
const Dashboard = () => {
    
    const [changeMode,setChangeMode]=useState(true);
    const [page, setPage] = useState(1);
    const [searchQuery, setSearchQuery] = useState("");

    const [history, setHistory] = useState(null);
    const [loading, setLoading] = useState(true);


    const filteredData = data.filter((item) =>
        Object.values(item).some((value) =>
            String(value).toLowerCase().includes(searchQuery.toLowerCase())
        )
    );


    const totalPages = Math.ceil(filteredData.length / PAGE_SIZE);
    const paginatedData = filteredData.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
    const handleModeChange = (mode) => {
        setChangeMode(mode);
        Swal.fire({
            title: "Success!",
            icon: "success",
            text: `Mode Change to ${mode ? "Control" : "Random"}`,
            draggable: true
        });
    };



useEffect(() => {
  const fetchHistories = async () => {
    try {
      const token = localStorage.getItem("token");

      if (!token) {
        throw new Error("No token found in localStorage");
      }

      const [upRes, downRes , allRes] = await Promise.all([
        axios.get(`${import.meta.env.VITE_BASE_URL}/admin/up-history`, {
          headers: { Authorization: `Bearer ${token}` },
        }),
        axios.get(`${import.meta.env.VITE_BASE_URL}/admin/down-history`, {
          headers: { Authorization: `Bearer ${token}` },
        }),
        axios.get(`${import.meta.env.VITE_BASE_URL}/admin/pending-bets`, {
          headers: { Authorization: `Bearer ${token}` },
        })
      ]);

      // Combine or structure the data as needed
      setHistory({
        up: upRes.data,
        down: downRes.data,
        all: allRes.data,
        totalAmount: (upRes.data?.totalUpAmount || 0) + (downRes.data?.totalDownAmount || 0),
      });

    } catch (error) {
      console.error("❌ API Fetch Error:", error);
      Swal.fire({
        title: "Error",
        text: "Failed to fetch history. Check console for details.",
        icon: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  fetchHistories();
}, []);

    if (loading) return <div className="p-4 text-white">Loading...</div>;

    return (
         <>
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold">Trade Dashboard</h1>
                    <p>Moniter and manage all Trade activities</p>
                </div>
                <div className="flex flex-col sm:flex-row mt-3 lg:mt-0 gap-2 h-fit items-center justify-end">
                    <input type="text" className="border border-[#9c9c9c] py-2 rounded-md px-2 outline-[#511d1d]" placeholder="Enter Trade Result" value={searchQuery}
                        onChange={(e) => {
                            setSearchQuery(e.target.value);
                            setPage(1);
                        }}/>
                    <button className="bg-gradient-to-r from-[#511d1d] to-violet-950 px-6 py-2 text-white rounded-md font-medium w-full" >Submit</button>
                </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6  mb-8 text-white">
                <div className="bg-gradient-to-r from-[#511d1d] to-violet-950 p-5 rounded-md grid gap-2">
                    <div>UP BETS <span className='text-red-400 bg-white font-semibold text-md px-2 pb-1 pt-0.5 rounded-sm leading-none inline-flex ml-2'>{history?.up?.totalBets || 0}</span></div>
                    <div className="text-2xl font-medium">₹{history?.up?.totalUpAmount || 0}</div>
                </div>
                <div className="bg-gradient-to-r from-[#511d1d] to-violet-950 p-5 rounded-md grid gap-2">
                    <div>DOWN BETS <span className='text-red-400 bg-white font-semibold text-md px-2 pb-1 pt-0.5 rounded-sm leading-none inline-flex ml-2'>{history?.down?.totalBets || 0}</span></div>
                    <div className="text-2xl font-medium">₹{history?.down?.totalDownAmount || 0}</div>
                </div>
                <div className="bg-gradient-to-r from-[#511d1d] to-violet-950 p-5 rounded-md grid gap-2">
                    <div>ALL BETS <span className='text-red-400 bg-white font-semibold text-md px-2 pb-1 pt-0.5 rounded-sm leading-none inline-flex ml-2'>{history?.all?.totalBets || 0}</span></div>
                    <div className="text-2xl foant-medium">₹{history?.totalAmount || 0}</div>
                </div>
                <div className="flex gap-2">
                    <div className={` rounded-4xl w-18 h-10 flex items-center relative ${changeMode ? 'bg-[#656565]' : 'bg-[#511d1d]'}`} 
                    onClick={() => handleModeChange(!changeMode)}>
                        {changeMode ? <span className="w-8 h-8 block rounded-full bg-white left-1 absolute"></span> : <span className="w-8 h-8 block rounded-full bg-white absolute right-1"></span>}
                        
                    </div>
                    <div className={`px-4 py-2 rounded-md h-fit ${changeMode ? 'bg-[#656565]' :'bg-[#511d1d]'}`}>{changeMode ? "Control" : "Random"}</div>
                </div>
            </div>
            
            <div className='boxShadow p-3 rounded-lg bg-white'>
                <div className='flex justify-between mb-3'>
                    <div>Pending Bets</div>
                    <div><span className='font-bold'>{filteredData.length}</span> Records</div>
                </div>
                <table className='w-full tableSection overflow-x-auto block md:table'>
                    <tr className='border-y-1 border-gray-300 whitespace-nowrap'>
                        <th className='p-2'>Order Id</th>
                        <th className='p-2'>User Id</th>
                        <th className='p-2'>Amount</th>
                        <th className='p-2'>type</th>
                        <th className='p-2'>Trade</th>
                        <th className='p-2'>Status</th>
                        <th className='p-2'>Time</th>
                    </tr>
                    
                    {paginatedData.length > 0 ? (
                        paginatedData.map((itm,idx)=>(
                        <tr className='text-center whitespace-nowrap' id={idx} key={itm.order_id + idx}>
                            <td className='p-2'>{itm.order_id}</td>
                            <td className='p-2'>{itm.user_id}</td>
                            <td className='p-2'>{itm.amount}</td>
                            <td className='p-2'>{itm.type}</td>
                            <td className='p-2'>{itm.trade}</td>
                            <td className='p-2'>{itm.status}</td>
                            <td className='p-2'>{itm.time}</td>
                        </tr>
                    ))
                    ) : (
                        <tr className='text-center'>
                            <td className='p-2'colspan={7}>No pending bets found</td>
                        </tr>
                    )}   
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
export default Dashboard;