"use client";
import { useState, useEffect } from 'react';
import { Gavel, Users, Clock, ShieldCheck, AlertCircle, CheckCircle2, TrendingUp } from 'lucide-react';

export default function LiveBiddingRoom({ params }) {
  // 1. STATE MANAGEMENT
  const [currentBid, setCurrentBid] = useState(250000);
  const [bidIncrement, setBidIncrement] = useState(1000); // Fixed Increment
  const [lastBidder, setLastBidder] = useState("Bidder #402");
  const [userStatus, setUserStatus] = useState("idle"); // idle, winning, outbid
  const [bidHistory, setBidHistory] = useState([
    { id: 1, bidder: "Bidder #402", amount: 250000, time: "10:05:01" },
    { id: 2, bidder: "Bidder #112", amount: 249000, time: "10:04:55" },
  ]);

  const buyerNumber = "771"; // Your assigned number from the previous step

  // 2. BIDDING LOGIC
  const handlePlaceBid = () => {
    const newAmount = currentBid + bidIncrement;
    setCurrentBid(newAmount);
    setLastBidder(`Bidder #${buyerNumber} (YOU)`);
    setUserStatus("winning");

    // Add to History (Newest at top)
    const newEntry = {
      id: Date.now(),
      bidder: `Bidder #${buyerNumber}`,
      amount: newAmount,
      time: new Date().toLocaleTimeString([], { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' })
    };
    setBidHistory([newEntry, ...bidHistory]);
  };

  // Simulate being outbid after 5 seconds (for testing the UI)
  useEffect(() => {
    if (userStatus === "winning") {
      const timer = setTimeout(() => {
        const outbidAmount = currentBid + bidIncrement;
        setCurrentBid(outbidAmount);
        setLastBidder("Bidder #882");
        setUserStatus("outbid");
        setBidHistory([{
          id: Date.now(),
          bidder: "Bidder #882",
          amount: outbidAmount,
          time: new Date().toLocaleTimeString([], { hour12: false })
        }, ...bidHistory]);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [userStatus, currentBid]);

  return (
    <main className="min-h-screen bg-gray-50 text-gray-900">
      {/* 1. TOP LIVE BAR */}
      <div className="bg-green-700 text-white p-3 flex justify-between items-center px-6 sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse shadow-[0_0_10px_red]"></div>
          <span className="font-black text-sm uppercase tracking-tighter">Live: {params.id}</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-xs font-bold bg-green-800 px-3 py-1 rounded-full border border-green-600">
            Your Buyer No: #{buyerNumber}
          </span>
          <span className="flex items-center gap-1 text-xs font-medium"><Users size={14}/> 142 Active Bidders</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 p-4 lg:p-8">
        
        {/* 2. LEFT: VEHICLE DISPLAY (Lot & Images) */}
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-white rounded-[32px] overflow-hidden shadow-xl border border-gray-100">
            <div className="relative aspect-video bg-gray-200">
              <img 
                src="/teamimages/greyhilux/front-view.jpg" 
                className="w-full h-full object-cover"
                alt="Lot 14"
              />
              <div className="absolute top-6 left-6 bg-green-600 text-white px-4 py-2 rounded-xl font-black text-xl shadow-lg">
                LOT #14
              </div>
            </div>
            <div className="p-8">
              <h1 className="text-3xl font-black text-gray-900 leading-tight">2021 Toyota Hilux 2.8GD-6 Legend 4x4 Auto</h1>
              <div className="flex gap-4 mt-4">
                <span className="bg-gray-100 px-4 py-1 rounded-full text-sm font-bold text-gray-600 tracking-wide">42,000 KM</span>
                <span className="bg-gray-100 px-4 py-1 rounded-full text-sm font-bold text-gray-600 tracking-wide">DIESEL</span>
                <span className="bg-gray-100 px-4 py-1 rounded-full text-sm font-bold text-gray-600 tracking-wide">AUTOMATIC</span>
              </div>
            </div>
          </div>
        </div>

        {/* 3. RIGHT: BIDDING CONSOLE */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Main Bidding Card */}
          <div className="bg-white rounded-[32px] shadow-2xl border-2 border-green-600 p-8 flex flex-col items-center">
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Current Bid</p>
            <h3 className="text-5xl font-black text-green-700 mb-6 tracking-tighter">
              R {currentBid.toLocaleString()}
            </h3>

            {/* STATUS MESSAGES */}
            <div className="w-full mb-6">
              {userStatus === "winning" && (
                <div className="bg-green-100 text-green-700 p-4 rounded-2xl flex items-center gap-3 animate-bounce">
                  <CheckCircle2 size={24} />
                  <p className="font-black text-sm uppercase">You are the high bidder!</p>
                </div>
              )}
              {userStatus === "outbid" && (
                <div className="bg-red-50 text-red-600 p-4 rounded-2xl flex items-center gap-3 animate-pulse border border-red-100">
                  <AlertCircle size={24} />
                  <p className="font-black text-sm uppercase">You have been outbid!</p>
                </div>
              )}
              {userStatus === "idle" && (
                <div className="bg-gray-50 text-gray-500 p-4 rounded-2xl flex items-center gap-3 border border-gray-100">
                  <TrendingUp size={24} />
                  <p className="font-bold text-sm">Bidding is open</p>
                </div>
              )}
            </div>

            {/* PLACE BID BUTTON */}
            <button 
              onClick={handlePlaceBid}
              className="w-full bg-green-600 hover:bg-green-700 text-white py-6 rounded-3xl font-black text-2xl shadow-xl shadow-green-100 transition-all active:scale-95 flex flex-col items-center leading-none"
            >
              PLACE BID
              <span className="text-xs font-medium opacity-80 mt-1 uppercase tracking-widest">Next increment: + R{bidIncrement.toLocaleString()}</span>
            </button>
            
            <p className="mt-6 text-[10px] text-gray-400 font-bold uppercase tracking-widest flex items-center gap-2">
              <ShieldCheck size={14}/> Secure Bidding Active
            </p>
          </div>

          {/* BID HISTORY BLOCK (Right) */}
          <div className="bg-white rounded-[32px] shadow-lg border border-gray-100 overflow-hidden">
            <div className="bg-gray-50 px-6 py-4 border-b border-gray-100">
              <h4 className="font-black text-gray-800 uppercase text-xs tracking-widest">Bid History</h4>
            </div>
            <div className="h-64 overflow-y-auto">
              {bidHistory.map((bid, index) => (
                <div 
                  key={bid.id} 
                  className={`flex justify-between items-center px-6 py-4 border-b border-gray-50 transition-colors ${index === 0 ? 'bg-green-50/50' : ''}`}
                >
                  <div>
                    <p className={`text-sm font-bold ${index === 0 ? 'text-green-700' : 'text-gray-900'}`}>
                      {bid.bidder} {index === 0 && <span className="text-[10px] ml-2 bg-green-200 text-green-800 px-2 py-0.5 rounded italic">LATEST</span>}
                    </p>
                    <p className="text-[10px] text-gray-400 font-medium">{bid.time}</p>
                  </div>
                  <span className="font-mono font-black text-gray-900">R {bid.amount.toLocaleString()}</span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </main>
  );
}