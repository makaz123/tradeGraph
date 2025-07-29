import React, { createContext, useContext } from 'react';
import { getPrivateSocket } from '../socket/socket.private';


const PrivateSocketContext = createContext(null);

// Custom hook
export const usePrivateSocket = () => useContext(PrivateSocketContext);


const PrivateSocketProvider = ({ children }) => {
  const socket = getPrivateSocket(); 

  return (
    <PrivateSocketContext.Provider value={socket}>
      {children}
    </PrivateSocketContext.Provider>
  );
};

export default PrivateSocketProvider;
