import React, { createContext, useContext } from 'react';
import { getPublicSocket } from '../socket/socket.public';

const PublicSocketContext = createContext(null);


export const usePublicSocket = () => useContext(PublicSocketContext);


const PublicSocketProvider = ({ children }) => {
  const socket = getPublicSocket(); 

  return (
    <PublicSocketContext.Provider value={socket}>
      {children}
    </PublicSocketContext.Provider>
  );
};

export default PublicSocketProvider;
