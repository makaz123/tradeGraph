import React, { useState, useEffect, useRef  } from "react";
import LiveCandlestickChart from "../components/Graph";
import Header from "../components/Header";
import {Navbar,MobNav} from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useDispatch, useSelector } from "react-redux";
import useBetSocket from "../hooks/useBetSocket";
import { Routes, Route  } from "react-router-dom";
import Account from "./Account";
import Deposit from "./Deposit";

const Home = () => {
  const [open, setOpen] = useState(false);
  const [media, setMedia] = useState(true);
  const[activeAside,setActiveAside]=useState(false);

  const [isAudioEnabled, setIsAudioEnabled] = useState(false);
  const audioRef = useRef({});
  const handleFirstClick = () => {
    setIsAudioEnabled(true);

    audioRef.current.info = new Audio('/toastSound2.mp3');

    Object.values(audioRef.current).forEach(audio => {
      if (audio) {
        audio.preload = 'auto';
      }
    });
  };


  useEffect(() => {
    handleFirstClick();
    if (window.matchMedia("(max-width: 768px)").matches) {
      setMedia(false);
    }
    
  }, []);


    const playToastSound = (toastInfo) => {
    if (!isAudioEnabled) return;

    const toastType = toastInfo?.type || 'info'; // default to 'info'
    const audio = audioRef.current[toastType];

    if (audio) {
      audio.currentTime = 0;
      audio.play().catch((err) => {
        console.warn(`Failed to play ${toastType} sound:`, err);
      });
    }
  };
  useBetSocket()

  return (
    <>
    <ToastContainer autoClose={500} onOpen={playToastSound}/>
    
    <div className={`flex min-h-screen ${(open||activeAside) ? "before:fixed before:left-0 before:top-0 before:w-full before:h-full before:backdrop-blur-sm before:content-[''] before:z-12" : ""}`}>
      
      {media ? (
          <Navbar 
          open={open} 
          setOpen={setOpen} 
          isAudioEnabled={isAudioEnabled} 
          setIsAudioEnabled={setIsAudioEnabled} 
          activeAside={activeAside}
          setActiveAside={setActiveAside}
          />
        ) : (
          <MobNav />
        )}
      { 
        <div className="flex-1 flex flex-col">
          <Header/>
          <div className="bg-[#1c1f2d] px-3 h-[calc(100vh-70px)] lg:flex overflow-y-auto scrollbar-w">
            <Routes>
              <Route index element={<LiveCandlestickChart />} />
              <Route path="/account" element={<Account />} />
              <Route path="/deposit" element={<Deposit />} />
            </Routes>
          </div>
        </div>
        
      }
      
    </div>
    
    </>
  );
};

export default Home;
