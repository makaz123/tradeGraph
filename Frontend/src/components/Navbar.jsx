import icons from "./icons";
import { useState,useEffect } from "react";
import {useNavigate,useLocation} from "react-router-dom"
export const Navbar = ({open,setOpen,isAudioEnabled,setIsAudioEnabled,activeAside,setActiveAside}) => {

    const[rotateArrow,setRotateArrow]=useState(false);
      const navigate=useNavigate();
      const location=useLocation();
      const isActive = (path) => location.pathname === path



    function toggleFullscreen() {
    if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen(); // enter fullscreen
    } else {
        if (document.exitFullscreen) {
        document.exitFullscreen(); // exit fullscreen
        }
    }
    }

    // file upload start
    const [files, setFiles] = useState(null);
        useEffect(() => {
            const storedFile = localStorage.getItem("uploadedFile");
            if (storedFile) {
                setFiles(JSON.parse(storedFile));
            }
        }, []);
    const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
    const fileData = {
        name: file.name,
        size: file.size,
        type: file.type,
        lastModified: file.lastModified
    };
    // Save file data in local storage
    localStorage.setItem("uploadedFile", JSON.stringify(fileData));
    setFiles(fileData);
    }

  if (!file) return;
    setFiles(file);
    const reader = new FileReader();
        reader.onloadend = () => {
            localStorage.setItem("uploadedBg", reader.result);

            // 🔹 Trigger custom event so other components update instantly
            window.dispatchEvent(new Event("bgImageUpdated"));
        };
        reader.readAsDataURL(file);
    };
    const handleDelete = () => {
   
        setFiles(null);
        localStorage.removeItem("uploadedFile");
        localStorage.removeItem("uploadedBg");
        window.dispatchEvent(new Event("bgImageUpdated"));

    };
    // file upload end
    return (
        <>
        <aside className={`
        bg-[#1c1f2d] text-white px-1 hidden md:flex flex-col justify-between items-center 
        h-screen overflow-y-auto scrollbar-w 
    
        ${activeAside ? "w-[70px]" : open ? "w-[120px] fixed" : "w-[70px]"} 
        transition-[width] duration-600 ease-in-out z-12
        `}>
            <div>
                <div className={`flex items-center justify-center ${!rotateArrow?"h-[62px] w-[60px]":"h-[62px] w-[50px]"}  px-2`}>
                    <button
                        onClick={() => {

                            setOpen(prev => {
                            const newOpen = !prev;
                            if (newOpen) setActiveAside(false);
                            return newOpen;
                            });

                        }}
                        className="relative flex flex-col justify-between group gap-[4px]"
                        >
                        {!open || activeAside
                            ? <icons.RxHamburgerMenu className="text-[20px]" />
                            : <icons.AiOutlineClose className="text-[20px] transition-all duration-300" />}
                        </button>
                </div>
                <div className={`text-[10px] font-bold flex gap-1 mb-[10px] flex-col items-center justify-center hover:bg-blue-600 rounded-md ${isActive('/trade')?"bg-blue-600":""}  ${!rotateArrow?"h-[62px] w-[60px]":"h-[32px] w-[50px]"}`} onClick={()=> navigate("/trade")}>
                    <icons.AiFillPicture className="text-[20px]"/>
                    {!rotateArrow ? <label>TRADE</label> : ""}
                </div>
                <div className={`
                    text-[10px] font-bold flex gap-1 mb-[10px] flex-col items-center justify-center hover:bg-blue-600 rounded-md
                     ${!rotateArrow?"h-[62px] w-[60px]":"h-[32px] w-[50px]"} ${activeAside === 'aside1' ? "bg-gray-700":""} ` } 
                    onClick={() => {
                        setActiveAside(prev => {
                            const isSame = prev === "aside1";
                            const newValue = isSame ? false : "aside1";
                            if (newValue) setOpen(false);
                            return newValue;
                        });
                    }}
                    >
                    <icons.MdOutlineSupportAgent className="text-[20px]"/>
                    {!rotateArrow ? <label>SUPPORT</label> : ""}
                </div>
            
                <div className={`text-[10px] font-bold flex gap-1 mb-[10px] flex-col items-center justify-center hover:bg-blue-600 rounded-md ${isActive('/trade/account')?"bg-blue-600":""} ${!rotateArrow?"h-[62px] w-[60px]":"h-[32px] w-[50px]"}`} 
                onClick={() => navigate('/trade/account')}
                >
                    <icons.FaUser className="text-[20px]"/>
                    {!rotateArrow ? <label>ACCOUNT</label> : ""}
                </div>
 
                <div className={`text-[10px] font-bold flex gap-1 mb-[10px] flex-col items-center justify-center text-center hover:bg-blue-600 rounded-md ${!rotateArrow?"h-[62px] w-[60px]":"h-[32px] w-[50px]"}`}>
                    <icons.IoTrophy className="text-[20px]"/>
                    {!rotateArrow ? <label>TOURNA-MENT</label> : ""}
                </div>
                <div className={`text-[10px] font-bold flex gap-1 mb-[10px] flex-col items-center justify-center hover:bg-blue-600 rounded-md ${!rotateArrow?"h-[62px] w-[60px]":"h-[32px] w-[50px]"}`}>
                    <icons.FaCoins className="text-[20px]"/>
                    {!rotateArrow ? <label>MARKET</label> : ""}
                </div>
            </div>


    {
        open ? (
                <div className="flex flex-col gap-1 py-4">
                    <div className="text-[14px]">Deposit</div>
                    <div className="text-[14px]">Withdraw</div>
                    <div className="text-[14px]">Transection</div>
                    <div className="text-[14px]">Trade</div>
                    <div className="text-[14px]">Account</div>
                </div>
    )
    :
    (
                <div>
                    <div className="text-[8px] font-bold mb-[10px] h-[50px] w-[50px] grid grid-cols-2 items-center justify-items-center">
                        <icons.MdOutlineZoomOutMap className="text-[16px]" onClick={toggleFullscreen}/>
                        <icons.ImArrowLeft className={`text-[16px] ${rotateArrow?"rotate-y-180":""} transition-all duration-300`} onClick={() => setRotateArrow(prev => !prev)}/>
                        <icons.RiSettings3Fill className="text-[16px]"
             
                        onClick={() => {
                            setActiveAside(prev => {
                                const isSame = prev === "aside2";
                                const newValue = isSame ? false : "aside2";
                                if (newValue) setOpen(false);
                                return newValue;
                            });
                        }}
                        />
                        
                        <div onClick={() => setIsAudioEnabled(!isAudioEnabled)}>
                            {isAudioEnabled ? (
                                <icons.HiSpeakerWave className="text-[16px] cursor-pointer" />
                            ) : (
                                <icons.HiSpeakerXMark className="text-[16px] cursor-pointer text-gray-400"/>
                            )}
                        </div>
                        
                    </div>
                    <div className="text-[8px] font-bold flex mb-[10px] flex-col items-center justify-center h-[50px] w-[50px] border border-gray-700 rounded-md hover:bg-gray-800 duration-300 ease-in-out">
                        <svg width="20" height="20" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M15.1667 8.37424C15.1667 7.19296 16.1244 6.23535 17.3056 6.23535H25.8612C27.0425 6.23535 28.0001 7.19296 28.0001 8.37424V16.9298C28.0001 18.1111 27.0425 19.0687 25.8612 19.0687H17.3056C16.1244 19.0687 15.1667 18.1111 15.1667 16.9298V8.37424Z" fill="white"></path><path d="M21.5833 17.9991C24.5365 17.9991 26.9305 15.6051 26.9305 12.6519C26.9305 9.69872 24.5365 7.30469 21.5833 7.30469C18.6301 7.30469 16.2361 9.69872 16.2361 12.6519C16.2361 15.6051 18.6301 17.9991 21.5833 17.9991Z" fill="#026FD3"></path><path d="M24.252 10.4402C24.2978 10.1326 24.0163 9.88973 23.753 10.0098L18.5091 12.4019C18.3203 12.488 18.3341 12.7852 18.5299 12.8499L19.6113 13.2077C19.8178 13.276 20.0412 13.2407 20.2215 13.1113L22.6596 11.3613C22.7331 11.3085 22.8133 11.4171 22.7505 11.4844L20.9954 13.3643C20.8252 13.5467 20.859 13.8557 21.0638 13.9891L23.0287 15.2693C23.2491 15.4129 23.5326 15.2687 23.5738 14.992L24.252 10.4402Z" fill="white"></path><path d="M11.0834 2.73535H2.91675C1.95025 2.73535 1.16675 3.51885 1.16675 4.48535V12.652C1.16675 13.6185 1.95025 14.402 2.91675 14.402H11.0834C12.0499 14.402 12.8334 13.6185 12.8334 12.652V4.48535C12.8334 3.51885 12.0499 2.73535 11.0834 2.73535Z" fill="#026FD3"></path><path d="M9.26953 10.255L9.5293 8.56885H7.91146V7.4751C7.91146 7.01481 8.13704 6.56364 8.86165 6.56364H9.59766V5.12809C9.59766 5.12809 8.93001 5.01416 8.29199 5.01416C6.95898 5.01416 6.08854 5.8208 6.08854 7.28369V8.56885H4.60742V10.255H6.08854V14.4022H7.91146V10.255H9.26953Z" fill="white"></path><path d="M7 15.0688C7 13.412 8.34315 12.0688 10 12.0688H18C19.6569 12.0688 21 13.412 21 15.0688V23.0688C21 24.7257 19.6569 26.0688 18 26.0688H10C8.34315 26.0688 7 24.7257 7 23.0688V15.0688Z" fill="#F14D5B"></path><path fill-rule="evenodd" clip-rule="evenodd" d="M12 14.0688H16C17.6569 14.0688 19 15.412 19 17.0688V21.0688C19 22.7257 17.6569 24.0688 16 24.0688H12C10.3431 24.0688 9 22.7257 9 21.0688V17.0688C9 15.412 10.3431 14.0688 12 14.0688ZM12 15.0688C10.8954 15.0688 10 15.9643 10 17.0688V21.0688C10 22.1734 10.8954 23.0688 12 23.0688H16C17.1046 23.0688 18 22.1734 18 21.0688V17.0688C18 15.9643 17.1046 15.0688 16 15.0688H12ZM14 21.5688C12.6193 21.5688 11.5 20.4496 11.5 19.0688C11.5 17.6881 12.6193 16.5688 14 16.5688C15.3807 16.5688 16.5 17.6881 16.5 19.0688C16.5 20.4496 15.3807 21.5688 14 21.5688ZM14 20.5688C14.8284 20.5688 15.5 19.8973 15.5 19.0688C15.5 18.2404 14.8284 17.5688 14 17.5688C13.1716 17.5688 12.5 18.2404 12.5 19.0688C12.5 19.8973 13.1716 20.5688 14 20.5688ZM16.5 17.0688C16.2239 17.0688 16 16.845 16 16.5688C16 16.2927 16.2239 16.0688 16.5 16.0688C16.7761 16.0688 17 16.2927 17 16.5688C17 16.845 16.7761 17.0688 16.5 17.0688Z" fill="white"></path></svg>
                        <label>JOIN US</label>
                    </div>
                    <div className="text-[8px] font-bold flex mb-[10px] flex-col items-center justify-center h-[50px] w-[50px] bg-green-600 rounded-md hover:bg-green-500 duration-300 ease-in-out">
                        <icons.TbHelpTriangleFilled className="text-[16px]"/>
                        <label>Help</label>
                    </div>
                </div>
    )
    }


            </aside>

            <div className={`
                bg-[#1c1f2d] text-white px-7 py-5 h-screen overflow-auto scrollbar-w 
                ${open ? "min-w-[0px] w-[0px] opacity-0" : activeAside ? "w-[240px] min-w-[240px] opacity-100" : "min-w-[0px] w-[0px] opacity-0"} fixed left-[70px] top-0 z-12 transition-all duration-300
                `}
                >

            {activeAside === "aside1" && (
                <>
                    <div className="text-lg font-semibold flex justify-between items-center w-full rrrrr">
                        <span>Help</span> 
                        <span onClick={() => setActiveAside(false)}><icons.IoMdClose/></span> 
                    </div>
                    <div className="grid justify-items-center pt-7 border-b-1 border-b-gray-700 pb-6">
                        <div><icons.HiMiniSquares2X2 className="text-[30px] text-blue-500"/></div>
                        <div className="text-[15px] font-bold pt-3">FAQs</div>
                        <div className="text-[14px] leading-none text-center text-gray-500 pt-2 font-semibold">Open the Database</div>
                    </div>
                    <div className="grid justify-items-center pt-3 border-b-1 border-b-gray-700 pb-6">
                        <div><icons.FaGraduationCap className="text-[30px] text-blue-500"/></div>
                        <div className="text-[15px] font-bold pt-3">Tutorial</div>
                        <div className="text-[14px] leading-none text-center text-gray-500 pt-2 font-semibold">Use the Hint</div>
                    </div>
                    <div className="grid justify-items-center pt-3 border-b-1 border-b-gray-700 pb-6">
                        <div><icons.BiSupport className="text-[30px] text-blue-500"/></div>
                        <div className="text-[15px] font-bold pt-3">Support</div>
                        <div className="text-[14px] leading-none text-center text-gray-500 pt-2 font-semibold">Submit a ticket</div>
                    </div>
                    <div className="grid justify-items-center pt-3 pb-6">
                        <div><icons.FaCircleQuestion className="text-[30px] text-red-500"/></div>
                        <div className="text-[14px] font-bold pt-3 text-center">Didn't find an answer to your question?</div>
                        <div className="text-[14px] leading-none text-center text-gray-500 pt-2 font-semibold">Contact support</div>
                    </div>
                </>
            )}  

            {activeAside==="aside2" && (
                <>
                <div className="text-lg font-semibold flex justify-between items-center w-full">
                    <span>Setting</span> 
                    <span onClick={() => setActiveAside(false)}><icons.IoMdClose/></span> 
                </div>

                <div className="w-full max-w-sm">

                    <div className=" mt-10 pb-4 text-[12px] font-bold">BACKGROUND</div>
                    {!files ? (
                        <label className="border-2 border-dashed border-blue-800 px-4 py-2 w-full flex justify-center items-center gap-1 leading-1.2 text-center rounded cursor-pointer hover:bg-[#1d2236] transition">
                        <input
                            type="file"
                            className="hidden"
                            onChange={handleImageChange}
                        />
                        <icons.AiFillPicture/>
                        <span className="text-white font-bold text-[12px]"> Choose file</span>
                        </label>
                    ) : (
                        <div className="flex items-center justify-between border-2 border-dashed border-blue-800 py-2 px-3 rounded">
                        <span className=" text-[10px] leading-1.2 font-semibold truncate max-w-[70%] bg-gray-700 rounded-full px-2 py-1">
                            File: {files.name}
                        </span>
                        <button
                            onClick={handleDelete}
                            className="bg-red-500 hover:bg-red-600 text-white p-1 rounded-full transition"
                        >
                            <icons.MdDeleteForever size={12} />
                        </button>
                        </div>
                        
                    )}
                </div>
                </>
            )}
            
            </div>
        </>

    )
}

export const MobNav = () => {
    const [activeAside,setActiveAside]=useState(false);
    const navigate = useNavigate();
    return (
<>
            
        <div className="flex justify-between bg-[#1c1f2d] py-3 fixed bottom-0 w-full left-0 px-5 z-20">
            <icons.AiFillPicture
                className="text-[20px] text-gray-200"
                onClick={() => navigate('/trade')}
            />
            <icons.MdOutlineSupportAgent
                className={`text-[20px] ${activeAside ? "text-white" : "text-gray-400"}`}
                onClick={()=>setActiveAside(!activeAside)}
            />
            <icons.FaUser
                className="text-[20px] text-gray-400"
                onClick={() => navigate('/trade/account')}
            />
            <icons.IoTrophy className="text-[20px] text-gray-400" />
            <icons.TbHelpTriangleFilled className="text-[16px] text-gray-400" />
        </div>

           
                <div className={`
                    bg-[#1c1f2d] text-white h-screen overflow-auto scrollbar-w 
                     fixed z-12 transition-all duration-300 ${activeAside?"w-full left-0 px-5 py-3":" -left-96"}
                    `}
                    >
                    <div className="text-lg font-semibold flex justify-between items-center w-full rrrrr">
                        <span>Help</span> 
                        <span onClick={() => setActiveAside(false)}><icons.IoMdClose/></span> 
                    </div>
                    <div className="grid justify-items-center pt-7 border-b-1 border-b-gray-700 pb-6">
                        <div><icons.HiMiniSquares2X2 className="text-[30px] text-blue-500"/></div>
                        <div className="text-[15px] font-bold pt-3">FAQs</div>
                        <div className="text-[14px] leading-none text-center text-gray-500 pt-2 font-semibold">Open the Database</div>
                    </div>
                    <div className="grid justify-items-center pt-3 border-b-1 border-b-gray-700 pb-6">
                        <div><icons.FaGraduationCap className="text-[30px] text-blue-500"/></div>
                        <div className="text-[15px] font-bold pt-3">Tutorial</div>
                        <div className="text-[14px] leading-none text-center text-gray-500 pt-2 font-semibold">Use the Hint</div>
                    </div>
                    <div className="grid justify-items-center pt-3 border-b-1 border-b-gray-700 pb-6">
                        <div><icons.BiSupport className="text-[30px] text-blue-500"/></div>
                        <div className="text-[15px] font-bold pt-3">Support</div>
                        <div className="text-[14px] leading-none text-center text-gray-500 pt-2 font-semibold">Submit a ticket</div>
                    </div>
                    <div className="grid justify-items-center pt-3 pb-6">
                        <div><icons.FaCircleQuestion className="text-[30px] text-red-500"/></div>
                        <div className="text-[14px] font-bold pt-3 text-center">Didn't find an answer to your question?</div>
                        <div className="text-[14px] leading-none text-center text-gray-500 pt-2 font-semibold">Contact support</div>
                    </div>
                    </div>
               
            

        </>
    );
};