import React, { useState, useEffect } from "react";
import LiveCandlestickChart from "../components/Graph";
import Header from "../components/Header";
import {Navbar,MobNav} from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useDispatch, useSelector } from "react-redux";
// import { getLiveRoundInfo } from "../redux/slices/betSlice";
// import useBetSocket from "../hooks/useBetSocket";
import useBetSocket from "../hooks/useBetSocket";

const Home = () => {

  const [media, setMedia] = useState(true);
  useEffect(() => {
    if (window.matchMedia("(max-width: 768px)").matches) {
      setMedia(false);
    }
  }, []);

  // const dispatch = useDispatch();

  useBetSocket()
  // const { liveRoundInfo } = useSelector((state) => state.bet);
  // console.log("The liveRoundInfo is", liveRoundInfo);

  // useEffect(() => {
  //   dispatch(getLiveRoundInfo());
  // }, [dispatch]);

  // Show a toast notification with the live round info
  // useEffect(() => {
  //   if (liveRoundInfo) {
  //     toast.info(`Live Round Info: ${liveRoundInfo?.roundId}`);
  //   }
  // }, [liveRoundInfo]);

  return (
    <>
    <ToastContainer />
    <div className="flex min-h-screen">
      
      {media ?  <Navbar /> : <MobNav/>}
      
      <div className="flex-1 flex flex-col">
        <Header/>
        <div className="bg-[#1c1f2d] px-3 h-[calc(100vh-70px)] lg:flex overflow-y-auto scrollbar-w">
          <LiveCandlestickChart />
        </div>
      </div>
    </div>
    </>
  );
};

export default Home;
