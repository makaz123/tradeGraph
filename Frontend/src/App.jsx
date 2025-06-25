import React from 'react'
import "./App.css"
import LiveCandlestickChart from './components/Graph';
import Header from './components/Header';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import {SocketProvider} from './context/socketContext';

const App = () => {
  return (
    <div className='flex'>
      <SocketProvider>
      <Navbar />
      <div className='flex-1'>
        <Header/>
        <div className='flex bg-[#1c1f2d] p-2 h-[calc(100vh-70px)]'>
          <LiveCandlestickChart/>
          <Sidebar/>
        </div>
      </div>
      </SocketProvider>
    </div>
  )
}

export default App