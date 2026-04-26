"use client";
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ShieldCheck, CheckCircle2, Gavel, FileText, ArrowRight } from 'lucide-react';

export default function AuctionSpecificRegistration({ params }) {
  const [step, setStep] = useState(1); // 1: T&Cs, 2: Buyer Number
  const [agreed, setAgreed] = useState(false);
  const router = useRouter();

  // Generate a random Buyer Number for this project
  const buyerNumber = "771";

  return (
    <main className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="max-w-xl w-full">
        
        {/* STEP 1: TERMS AND CONDITIONS */}
        {step === 1 && (
          <div className="bg-white rounded-[32px] shadow-xl p-8 md:p-12 border border-gray-100 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FileText className="text-green-600" size={32} />
              </div>
              <h1 className="text-2xl font-bold text-gray-900">Final Registration</h1>
              <p className="text-gray-500 text-sm mt-2">Auction ID: {params.id}</p>
            </div>

            <div className="bg-gray-50 rounded-2xl p-6 h-64 overflow-y-auto mb-8 border border-gray-100 text-xs text-gray-600 leading-relaxed space-y-4">
              <p className="font-bold text-gray-800">1. RIGHT TO BID</p>
              <p>The auctioneer reserves the right to refuse any bid. Only registered users with a confirmed deposit and buyer number may participate.</p>
              <p className="font-bold text-gray-800">2. BUYER'S PREMIUM</p>
              <p>A buyer's premium of 10% plus VAT will be added to the knock-down price of every vehicle purchased.</p>
              <p className="font-bold text-gray-800">3. PAYMENT & COLLECTION</p>
              <p>Full payment via EFT is required within 48 hours. Vehicles will only be released once funds reflect in the MFC bank account.</p>
              <p className="font-bold text-gray-800">4. FICA COMPLIANCE</p>
              <p>All transactions are subject to FICA regulations. Your uploaded documents will be verified before release notes are issued.</p>
            </div>

            <label className="flex items-start gap-3 cursor-pointer group mb-8">
              <input 
                type="checkbox" 
                checked={agreed} 
                onChange={() => setAgreed(!agreed)}
                className="mt-1 w-5 h-5 rounded border-gray-300 text-green-600 focus:ring-green-500" 
              />
              <span className="text-sm text-gray-700 font-medium group-hover:text-gray-900 transition">
                I confirm that I have read, understood, and accept the Terms and Conditions for this specific auction.
              </span>
            </label>

            <button 
              disabled={!agreed}
              onClick={() => setStep(2)}
              className="w-full bg-green-600 hover:bg-green-700 disabled:bg-gray-300 text-white py-4 rounded-2xl font-bold text-lg transition shadow-lg shadow-green-100 flex items-center justify-center gap-2"
            >
              Confirm Acceptance <ArrowRight size={20} />
            </button>
          </div>
        )}

        {/* STEP 2: BUYER NUMBER REVEAL */}
        {step === 2 && (
          <div className="bg-white rounded-[40px] shadow-2xl p-10 text-center border-4 border-green-600 animate-in zoom-in duration-500">
            <div className="w-24 h-24 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-xl shadow-green-100">
              <CheckCircle2 className="text-white" size={48} />
            </div>
            
            <h2 className="text-3xl font-black text-gray-900 uppercase tracking-tight">Registration Complete</h2>
            <p className="text-gray-500 font-medium mt-2">You are officially registered for the auction.</p>

            <div className="my-10 p-8 bg-green-50 rounded-[32px] border border-green-100 relative overflow-hidden">
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-green-200/20 rounded-full blur-2xl"></div>
              <p className="text-[10px] font-black text-green-700 uppercase tracking-widest mb-2">Your Official Buyer Number</p>
              <p className="text-7xl font-black text-green-800 tracking-tighter">#{buyerNumber}</p>
            </div>

            <p className="text-xs text-gray-400 mb-8 max-w-xs mx-auto">
              Please use this number for all bidding activity. Your number is unique to this auction session.
            </p>

            <button 
              onClick={() => router.push(`/live-auction/${params.id}`)}
              className="w-full bg-slate-900 hover:bg-green-700 text-white py-5 rounded-2xl font-black text-xl shadow-xl transition-all flex items-center justify-center gap-3 active:scale-95"
            >
              <Gavel /> JOIN AUCTION NOW
            </button>
          </div>
        )}

      </div>
    </main>
  );
}