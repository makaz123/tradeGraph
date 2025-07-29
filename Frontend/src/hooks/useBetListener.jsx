import { useEffect, useRef, useCallback } from "react";
import { toast } from "react-toastify";
import { usePrivateSocket } from "../context/privateSocketContext";
import { usePublicSocket } from "../context/publicSocketContext";

export default function useBetListener() {
  const socket = usePrivateSocket();
  const sockets = usePublicSocket();
  const shownBetIds = useRef(new Set());

  //  Corrected function signature and logic
  const showToast = useCallback((betId, label) => {
    if (document.visibilityState !== "visible") return;
    toast.info(`${label}`, { toastId: betId }); 
  }, []);

  const handleRound = useCallback(
    (data, label) => {
      const { betId } = data || {};
      if (!betId) return;

      if (shownBetIds.current.has(betId)) return;

      if (document.visibilityState === "visible") {
        shownBetIds.current.add(betId);
        showToast(betId, label);
      }
    },
    [showToast]
  );

  useEffect(() => {
    if (!socket || !sockets) return;

    socket.on("betPlaced", (data) => {
      handleRound(data, "Trade has been created");
    });

    sockets.on("betPlacedGlobal", (data) => {
      handleRound(data, "A new Bet has been Placed");
    });

    return () => {
      socket.off("betPlaced");
      sockets.off("betPlacedGlobal");
    };
  }, [socket, sockets, handleRound]);
}
