"use client";
import { AlertCircle, Copy, CheckCircle, Landmark, X } from 'lucide-react';
import { useState } from 'react';

export default function DepositModal({ onClose, onSuccess }) {
  const [copied, setCopied] = useState(false);
  const refNumber = "DEP-JHB-7719";

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-[32px] max-w-md w-full p-8 relative animate-in fade-in zoom-in duration-300">
        <button onClick={onClose} className="absolute top-6 right-6 text-gray-400 hover:text-gray-600">
          <X size={24} />
        </button>

        <div className="text-center">
          <div className="w-16 h-16 bg-amber-50 rounded-full flex items-center justify-center mx-auto mb-4">
            <AlertCircle className="text-amber-600" size={32} />
          </div>
          <h2 className="text-2xl font-bold text-gray-900">Registration Required</h2>
          <p className="text-gray-500 mt-2 text-sm">To bid in this auction, you must pay a refundable R5,000 deposit.</p>
        </div>

        <div className="mt-8 bg-green-50 rounded-2xl p-6 border border-green-100">
          <div className="flex items-center gap-3 mb-4">
            <Landmark className="text-green-700" size={20} />
            <p className="font-bold text-green-900 text-sm">Payment Reference Number</p>
          </div>
          
          <div className="flex items-center justify-between bg-white border border-green-200 p-4 rounded-xl">
            <span className="font-mono text-lg font-bold text-gray-800">{refNumber}</span>
            <button 
              onClick={() => {
                navigator.clipboard.writeText(refNumber);
                setCopied(true);
                setTimeout(() => setCopied(false), 2000);
              }}
              className="text-green-600 hover:text-green-700"
            >
              {copied ? <CheckCircle size={20} /> : <Copy size={20} />}
            </button>
          </div>
          <p className="text-[10px] text-green-600 mt-3 font-medium uppercase tracking-wider">Use this reference for your EFT payment</p>
        </div>

        <div className="mt-8 space-y-3">
          <button 
            onClick={onSuccess} // Simulated for this project
            className="w-full bg-green-600 text-white py-4 rounded-2xl font-bold hover:bg-green-700 shadow-lg shadow-green-100 transition"
          >
            I've Paid My Deposit
          </button>
          <button 
            onClick={onClose}
            className="w-full py-2 text-sm text-gray-400 font-bold hover:text-gray-600"
          >
            Dismiss
          </button>
        </div>
      </div>
    </div>
  );
}