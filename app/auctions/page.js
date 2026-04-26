"use client";
import { useState, useEffect } from 'react';
import { Gavel, Eye, CreditCard, User, ChevronDown, AlertCircle, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';
import DepositModal from './components/DepositModal';

export default function AuctionsDashboard() {
  const [showDepositPopup, setShowDepositPopup] = useState(false);
  const [hasPaidDeposit, setHasPaidDeposit] = useState(false); // Simulated state
  const [isAccountMenuOpen, setIsAccountMenuOpen] = useState(false);

  // Trigger pop-up on login
  useEffect(() => {
    if (!hasPaidDeposit) {
      const timer = setTimeout(() => setShowDepositPopup(true), 1000);
      return () => clearTimeout(timer);
    }
  }, [hasPaidDeposit]);

  const auctions = [
    { id: 'JHB001', title: 'Johannesburg Repo Auction', date: 'Oct 25, 2023', cars: 142, type: 'Live' },
    { id: 'CPT002', title: 'Cape Town Repo Auction', date: 'Oct 28, 2023', cars: 88, type: 'Upcoming' }
  ];

  return (
    <main className="min-h-screen bg-gray-50">
      {/* AUTHENTICATED HEADER */}
      <nav className="bg-white border-b border-green-100 p-4 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <h1 className="text-xl font-black text-green-700 italic">MFC <span className="text-gray-900">AUCTIONS</span></h1>
          
          <div className="relative">
            <button 
              onClick={() => setIsAccountMenuOpen(!isAccountMenuOpen)}
              className="flex items-center gap-2 bg-green-50 px-4 py-2 rounded-full border border-green-100 hover:bg-green-100 transition"
            >
              <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center text-white font-bold text-xs">JD</div>
              <span className="text-sm font-bold text-green-800">My Account</span>
              <ChevronDown size={16} className="text-green-700" />
            </button>

            {/* MY ACCOUNT DROPDOWN (Option 2) */}
            {isAccountMenuOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-100 rounded-2xl shadow-xl py-2 z-50">
                <Link href="/auctions" className="block px-4 py-3 text-sm text-gray-700 hover:bg-green-50">My Bids</Link>
                <Link href="/auctions" className="block px-4 py-3 text-sm text-gray-700 hover:bg-green-50 font-bold text-green-700 flex items-center gap-2">
                  <CreditCard size={14} /> My Deposits
                </Link>
                <hr className="my-1 border-gray-100" />
                <Link href="/login" className="block px-4 py-3 text-sm text-red-600 hover:bg-red-50">Logout</Link>
              </div>
            )}
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <header className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900">Live & Upcoming Auctions</h2>
          <p className="text-gray-500">Select an auction to participate or watch live proceedings.</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {auctions.map((auction) => (
            <div key={auction.id} className="bg-white border border-gray-200 rounded-3xl p-6 shadow-sm hover:shadow-md transition">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <span className="bg-green-100 text-green-700 text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider">
                    {auction.type} Auction
                  </span>
                  <h3 className="text-xl font-bold text-gray-900 mt-2">{auction.title}</h3>
                  <p className="text-sm text-gray-500">{auction.date} • {auction.cars} Vehicles</p>
                </div>
                <div className="text-right">
                   <p className="text-xs text-gray-400 font-bold uppercase">Auction ID</p>
                   <p className="text-sm font-mono font-bold text-gray-800">{auction.id}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {/* WATCH BUTTON (No deposit needed) */}
                <Link href={`/live-auction/${auction.id}?mode=watch`}>
                  <button className="w-full flex items-center justify-center gap-2 border-2 border-gray-100 hover:bg-gray-50 py-3 rounded-2xl font-bold text-gray-600 transition">
                    <Eye size={18} /> Watch
                  </button>
                </Link>

                {/* JOIN/REGISTER BUTTON (Option 1) */}
                {hasPaidDeposit ? (
                   <Link href={`/auctions/registration/${auction.id}`}>
    <button className="w-full flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white py-3 rounded-2xl font-bold shadow-lg shadow-green-100 transition">
       Register
    </button>
  </Link>
) : (
  <button 
    onClick={() => setShowDepositPopup(true)}
    className="w-full flex items-center justify-center gap-2 bg-white border-2 border-green-600 text-green-700 hover:bg-green-50 py-3 rounded-2xl font-bold transition"
  >
    Register
  </button>
)}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* DEPOSIT REMINDER MODAL */}
      {showDepositPopup && (
        <DepositModal 
          onClose={() => setShowDepositPopup(false)} 
          onSuccess={() => {
            setHasPaidDeposit(true);
            setShowDepositPopup(false);
          }}
        />
      )}
    </main>
  );
}