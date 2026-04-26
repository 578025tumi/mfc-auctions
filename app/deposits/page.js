"use client";
import { useState } from 'react';
import { Landmark, Copy, CheckCircle, Upload, ExternalLink, ArrowLeft, Info } from 'lucide-react';
import Link from 'next/link';

export default function DepositPayment() {
  const [copied, setCopied] = useState('');
  const [file, setFile] = useState(null);
  
  // The 6-character PA number generated during registration
  const paNumber = "PA6683"; 

  const copyToClipboard = (text, type) => {
    navigator.clipboard.writeText(text);
    setCopied(type);
    setTimeout(() => setCopied(''), 2000);
  };

  const banks = [
    { name: 'ABSA', url: 'https://www.absa.co.za' },
    { name: 'Capitec', url: 'https://www.capitecbannk.co.za' },
    { name: 'FNB', url: 'https://www.fnb.co.za' },
    { name: 'Nedbank', url: 'https://www.nedbank.co.za' },
    { name: 'Standard Bank', url: 'https://www.standardbank.co.za' },
  ];

  return (
    <main className="min-h-screen bg-gray-50 pb-20">
      <div className="bg-green-700 text-white pt-12 pb-20 px-4">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Auction Deposit</h1>
            <p className="text-green-100 mt-2">Pay your R5,000 refundable deposit to start bidding.</p>
          </div>
          <Link href="/auctions" className="bg-white/10 hover:bg-white/20 p-3 rounded-full transition">
            <ArrowLeft size={24} />
          </Link>
        </div>
      </div>

      <div className="max-w-4xl mx-auto -mt-12 px-4 grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* LEFT COLUMN: BANKING DETAILS */}
        <div className="md:col-span-2 space-y-6">
          <div className="bg-white rounded-3xl shadow-xl p-8 border border-green-100">
            <div className="flex items-center gap-3 mb-6 border-b border-green-50 pb-4">
              <div className="bg-green-100 p-2 rounded-lg text-green-700">
                <Landmark size={24} />
              </div>
              <h2 className="text-xl font-bold text-gray-900">EFT Payment Details</h2>
            </div>

            <div className="space-y-4">
              {/* Reference Number - HIGH PRIORITY */}
              <div className="bg-amber-50 border border-amber-200 p-5 rounded-2xl">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs font-black text-amber-700 uppercase tracking-widest">Crucial: Payment Reference</span>
                  <Info size={16} className="text-amber-500" />
                </div>
                <div className="flex justify-between items-center bg-white p-4 rounded-xl border border-amber-200 shadow-sm">
                  <span className="text-2xl font-mono font-black text-gray-900">{paNumber}</span>
                  <button onClick={() => copyToClipboard(paNumber, 'ref')} className="text-amber-600 font-bold text-sm flex items-center gap-1">
                    {copied === 'ref' ? <CheckCircle size={18} /> : <Copy size={18} />} {copied === 'ref' ? 'Copied' : 'Copy'}
                  </button>
                </div>
                <p className="text-[11px] text-amber-800 mt-3 italic font-medium">Capture exactly this 6-character PA number as your beneficiary reference.</p>
              </div>

              {/* Nedbank Details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                <DetailBox label="Bank" value="Nedbank" />
                <DetailBox label="Branch Code" value="196005" onCopy={() => copyToClipboard('196005', 'br')} copied={copied === 'br'} />
                <DetailBox label="Account Holder" value="MFC Auction House" />
                <DetailBox label="Account Number" value="5179920053883941" onCopy={() => copyToClipboard('5179920053883941', 'acc')} copied={copied === 'acc'} />
              </div>
            </div>
          </div>

          {/* BANK SHORTCUTS */}
          <div className="bg-white rounded-3xl shadow-lg p-8 border border-gray-100">
            <h3 className="font-bold text-gray-900 mb-6 flex items-center gap-2">
               <ExternalLink size={18} className="text-green-600" /> Internet Banking Links
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {banks.map((bank) => (
                <a 
                  key={bank.name} 
                  href={bank.url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center justify-center p-4 border border-gray-100 rounded-2xl hover:bg-green-50 hover:border-green-200 transition font-bold text-gray-700 text-sm shadow-sm"
                >
                  {bank.name}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: UPLOAD POP */}
        <div className="space-y-6">
          <div className="bg-green-800 text-white rounded-3xl p-8 shadow-xl sticky top-24">
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-green-700 rounded-full flex items-center justify-center mb-4">
                <Upload size={32} className="text-green-300" />
              </div>
              <h3 className="text-xl font-bold">Upload POP</h3>
              <p className="text-green-200 text-sm mt-2 mb-8">Upload your Proof of Payment to activate your bidding profile.</p>
              
              <label className="w-full">
                <input 
                  type="file" 
                  className="hidden" 
                  onChange={(e) => setFile(e.target.files[0])} 
                  accept=".pdf,.jpg,.jpeg,.png"
                />
                <div className="w-full bg-white text-green-800 py-4 rounded-2xl font-bold cursor-pointer hover:bg-green-50 transition flex items-center justify-center gap-2">
                  {file ? 'Change File' : 'Select File'}
                </div>
              </label>

              {file && (
                <div className="mt-4 p-3 bg-green-900/50 rounded-xl w-full border border-green-700">
                  <p className="text-xs font-mono truncate">{file.name}</p>
                  <button className="w-full mt-3 bg-green-500 py-2 rounded-lg font-bold text-sm hover:bg-green-400 transition">
                    Submit to MFC
                  </button>
                </div>
              )}

              <p className="text-[10px] text-green-400 mt-6 leading-relaxed italic">
                Cash payments at Nedbank branches may take up to 24 hours to clear. Instant EFT is recommended for immediate access.
              </p>
            </div>
          </div>
        </div>

      </div>
    </main>
  );
}

// Sub-component for clean banking details layout
function DetailBox({ label, value, onCopy, copied }) {
  return (
    <div className="p-4 bg-gray-50 rounded-xl border border-gray-100">
      <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">{label}</p>
      <div className="flex justify-between items-center">
        <span className="font-bold text-gray-800">{value}</span>
        {onCopy && (
          <button onClick={onCopy} className="text-green-600">
            {copied ? <CheckCircle size={16} /> : <Copy size={16} />}
          </button>
        )}
      </div>
    </div>
  );
}