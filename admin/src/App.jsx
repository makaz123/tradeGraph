import { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import Navbar from './components/Narbar';
import Header from './components/Header';
import Dashboard from "./pages/Dashboard";
import Member from "./pages/Member";
import Profile from "./pages/Profile";
import Agent from "./pages/Agent";
import PendingRecharge from "./pages/PendingRecharge";
import PendingWithdraw from "./pages/PendingWithdraw";
import RechargeList from "./pages/RechargeList";
import WithdrawList from "./pages/WithdrawList";
import TradeList from "./pages/TradeList";
import Login from "./pages/Login";

// Layout component that wraps everything except /Login
const Layout = ({ showText, setShowText }) => (
  <div className="flex">
    <Navbar showText={showText} setShowText={setShowText} />
    <div className="flex-1 overflow-hidden">
      <Header showText={showText} setShowText={setShowText} />
      <div className="p-4 bg-[url('./images/graphbg.jpg')] bg-cover bg-center h-[calc(100vh-55px)] mt-[55px] w-full">
        <div className="mainContent hiddenScrollBar px-5 py-10 h-[calc(100vh-87px)] rounded-md overflow-scroll">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/Member" element={<Member />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/Agents" element={<Agent />} />
            <Route path="/pendingRecharge" element={<PendingRecharge />} />
            <Route path="/pendingWithdraw" element={<PendingWithdraw />} />
            <Route path="/rechargeList" element={<RechargeList />} />
            <Route path="/withdrawList" element={<WithdrawList />} />
            <Route path="/tradeList" element={<TradeList />} />
          </Routes>
        </div>
      </div>
    </div>
  </div>
);

const App = () => {
  const [showText, setShowText] = useState(true);

  useEffect(() => {
    if (window.matchMedia("(max-width: 768px)").matches) {
      setShowText(false);
    }
  }, []);

  return (
    <Router>
      <Routes>
        <Route path="/Login" element={<Login />} />
        <Route path="/*" element={<Layout showText={showText} setShowText={setShowText} />} />
      </Routes>
    </Router>
  );
};

export default App;
