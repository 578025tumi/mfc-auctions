"use client";
import { useState } from 'react';
import { Calendar, MapPin, CheckCircle2, Lock, AlertCircle, CreditCard } from 'lucide-react';

const upcomingAuctions = [
  { id: 'JHB-001', location: 'Johannesburg South', date: '25 Oct 2023', cars: 142, status: 'Open' },
  { id: 'CPT-002', location: 'Cape Town (Belhar)', date: '28 Oct 2023', cars: 85, status: 'Open' },
];

export default function RegisterAuction() {
  const [selectedAuction, setSelectedAuction] = useState(null);
  const [paymentStatus, setPaymentStatus] = useState('idle'); // idle, paying, confirmed

  const handlePayment = () => {
    setPaymentStatus('paying');
    // Simulate a payment gateway delay
    setTimeout(() => {
      setPaymentStatus('confirmed');
    }, 2000);
  };

  return (
    <main className="min-h-screen bg-gray-50 p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Auction Registration</h1>
          <p className="text-gray-600">Select an upcoming auction and pay your refundable deposit to participate.</p>
        </header>

        <div className="grid gap-6">
          {upcomingAuctions.map((auction) => (
            <div key={auction.id} className="bg-white border rounded-2xl p-6 shadow-sm flex flex-col md:flex-row justify-between items-center gap-4">
              <div className="flex gap-4 items-center">
                <div className="bg-blue-100 p-4 rounded-xl text-blue-700">
                  <Calendar size={32} />
                </div>
                <div>
                  <h3 className="font-bold text-xl">{auction.location}</h3>
                  <div className="flex gap-4 text-sm text-gray-500 mt-1">
                    <span className="flex items-center gap-1"><MapPin size={14} /> {auction.id}</span>
                    <span className="flex items-center gap-1"><CheckCircle2 size={14} /> {auction.cars} Vehicles</span>
                  </div>
                  <p className="text-blue-600 font-semibold mt-1">{auction.date} @ 10:00 AM</p>
                </div>
              </div>

              {paymentStatus === 'confirmed' && selectedAuction === auction.id ? (
                <div className="bg-green-100 text-green-700 px-6 py-2 rounded-full font-bold flex items-center gap-2">
                  <CheckCircle2 size={18} /> Registered
                </div>
              ) : (
                <button 
                  onClick={() => setSelectedAuction(auction.id)}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-bold transition shadow-lg shadow-blue-200"
                >
                  Register Now
                </button>
              )}
            </div>
          ))}
        </div>

        {/* PAYMENT MODAL (Only shows if an auction is selected) */}
        {selectedAuction && paymentStatus !== 'confirmed' && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-3xl max-w-md w-full p-8 shadow-2xl">
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Lock className="text-blue-600" />
                </div>
                <h2 className="text-2xl font-bold">Secure Deposit</h2>
                <p className="text-gray-500 mt-2">Auction: {selectedAuction}</p>
              </div>

              <div className="bg-gray-50 rounded-xl p-4 mb-6">
                <div className="flex justify-between mb-2">
                  <span>Registration Deposit</span>
                  <span className="font-bold">R 5,000.00</span>
                </div>
                <div className="flex justify-between text-xs text-green-600 font-medium">
                  <span>Refundable Status</span>
                  <span>100% Refundable</span>
                </div>
              </div>

              <div className="space-y-4">
                <div className="p-4 border rounded-xl flex items-center gap-3 bg-blue-50 border-blue-200">
                  <CreditCard className="text-blue-600" />
                  <div>
                    <p className="text-sm font-bold text-blue-900">Instant EFT / Card</p>
                    <p className="text-xs text-blue-700">Immediate access to bidding</p>
                  </div>
                </div>

                <div className="flex items-start gap-2 text-[10px] text-gray-400">
                  <AlertCircle size={14} className="shrink-0" />
                  <p>By clicking "Pay Now", you agree to the Auction Terms & Conditions. The R5,000 deposit will be refunded within 48 hours if no purchase is made.</p>
                </div>

                <button 
                  onClick={handlePayment}
                  disabled={paymentStatus === 'paying'}
                  className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-blue-700 disabled:bg-gray-400 transition shadow-xl"
                >
                  {paymentStatus === 'paying' ? 'Processing...' : 'Pay R5,000 Deposit'}
                </button>
                
                <button 
                  onClick={() => setSelectedAuction(null)}
                  className="w-full text-gray-500 font-medium py-2"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}