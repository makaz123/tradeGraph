import { useEffect, useRef } from "react";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import { addBet, updateBetResult, setBetError } from "../redux/slices/betSlice";
import { getPrivateSocket } from "../socket/socket.private";
import { usePublicSocket } from "../context/publicSocketContext";

const useBetSocket = () => {
  const dispatch = useDispatch();
  const publicSocket = usePublicSocket();


  const privateSocketRef = useRef(getPrivateSocket());

  useEffect(() => {

    if (!privateSocketRef.current && !publicSocket) return;

  
    const handleBetPlacedGlobal = (data) => {
      console.log("[SOCKET] Global bet placed:", data);
      toast.info(data.message || "A new bet was placed!");
    };


    const handleBetPlaced = (data) => {
      console.log("[SOCKET] Received betPlaced event:", data);
      dispatch(addBet(data));
      if (data.error) {
        dispatch(setBetError(data.error));
        toast.error(data.error);
      }
    };


    const handleBetResult = (data) => {
      console.log("[SOCKET] Received betResult:", data);
      const latency = Date.now() - data.sentAt;
      console.log("[METRIC] Socket latency:", latency, "ms");

      dispatch(updateBetResult(data));
      toast.success(
        `Result: ${data.result} | startingPrice:${data.startingPrice} | EndingPrice: ${data.endingPrice}`
      );
    };


    const handleBetError = (data) => {
      console.error("[SOCKET] betError:", data);
      dispatch(setBetError(data.error));
      toast.error(data.message || "Bet failed!");
    };

  
    publicSocket?.on("betPlacedGlobal", handleBetPlacedGlobal);
    privateSocketRef.current?.on("betPlaced", handleBetPlaced);
    privateSocketRef.current?.on("betResult", handleBetResult);
    privateSocketRef.current?.on("betError", handleBetError);

    return () => {
      publicSocket?.off("betPlacedGlobal", handleBetPlacedGlobal);
      privateSocketRef.current?.off("betPlaced", handleBetPlaced);
      privateSocketRef.current?.off("betResult", handleBetResult);
      privateSocketRef.current?.off("betError", handleBetError);
    };
  }, [dispatch, publicSocket]);

  return {
    publicSocket,
    privateSocket: privateSocketRef.current,
  };
};

export default useBetSocket;
