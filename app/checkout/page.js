"use client";
import { useState } from 'react';
import { 
  Building2, User, Car, CheckCircle2, FileText, 
  Landmark, ArrowRight, Wallet, Download, Printer, ExternalLink
} from 'lucide-react';
import Link from 'next/link';

export default function CheckoutBasket() {
  const [step, setStep] = useState(1);
  const [entity, setEntity] = useState('Self');
  const [allocatedLots, setAllocatedLots] = useState([]);
  const [offsetDeposit, setOffsetDeposit] = useState(null); // null, 'offset', 'keep'
  
  // Mock data for vehicles won during the session
  const wonVehicles = [
    { id: 1, lot: "014", title: "2021 Toyota Hilux 2.8GD-6", price: 285000 },
    { id: 2, lot: "088", title: "2019 VW Polo Vivo 1.4", price: 145000 },
  ];

  // Financial Calculations
  const hammerPrice = allocatedLots.reduce((acc, car) => acc + car.price, 0);
  const commission = hammerPrice * 0.10; // 10% Buyer's Commission
  const docFee = allocatedLots.length > 0 ? 2500 : 0; // Standard Doc Fee
  const subtotal = hammerPrice + commission + docFee;
  const vat = subtotal * 0.15; // 15% VAT
  const totalInclVat = subtotal + vat;
  const depositAmount = 5000;
  const finalPayable = offsetDeposit === 'offset' ? totalInclVat - depositAmount : totalInclVat;

  const handleAllocate = (car) => {
    if (allocatedLots.find(item => item.id === car.id)) return;
    setAllocatedLots([...allocatedLots, car]);
  };

  return (
    <main className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-green-700 text-white py-10 px-4">
        <div className="max-w-5xl mx-auto flex justify-between items-end">
          <div>
            <h1 className="text-3xl font-black italic tracking-tighter">MY BASKET</h1>
            <p className="text-green-100 text-sm">Step {step} of 5: Generate Proforma Invoice</p>
          </div>
          <div className="flex gap-2">
            {[1, 2, 3, 4, 5].map(i => (
              <div key={i} className={`h-2 w-8 rounded-full ${step >= i ? 'bg-white' : 'bg-green-800'}`} />
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto -mt-8 px-4 grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* LEFT: STEP CONTENT */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* STEP 1: LEGAL ENTITY */}
          {step === 1 && (
            <div className="bg-white rounded-3xl shadow-xl p-8 border border-green-100 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                <Building2 className="text-green-600" /> 1. Select Legal Entity
              </h2>
              <div className="grid grid-cols-2 gap-4">
                <button 
                  onClick={() => setEntity('Self')}
                  className={`p-6 rounded-2xl border-2 transition flex flex-col items-center gap-3 ${entity === 'Self' ? 'border-green-600 bg-green-50' : 'border-gray-100'}`}
                >
                  <User size={32} className={entity === 'Self' ? 'text-green-600' : 'text-gray-300'} />
                  <span className="font-bold">Self / Private</span>
                </button>
                <button 
                  onClick={() => setEntity('Company')}
                  className={`p-6 rounded-2xl border-2 transition flex flex-col items-center gap-3 ${entity === 'Company' ? 'border-green-600 bg-green-50' : 'border-gray-100'}`}
                >
                  <Building2 size={32} className={entity === 'Company' ? 'text-green-600' : 'text-gray-300'} />
                  <span className="font-bold">Company Name</span>
                </button>
              </div>
              <button onClick={() => setStep(2)} className="w-full mt-8 bg-green-600 text-white py-4 rounded-xl font-bold shadow-lg shadow-green-100 transition">Continue to Allocation</button>
            </div>
          )}

          {/* STEP 2: AVAILABLE LOTS */}
          {step === 2 && (
            <div className="bg-white rounded-3xl shadow-xl p-8 border border-green-100 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <h2 className="text-xl font-bold mb-2 flex items-center gap-2">
                <Car className="text-green-600" /> 2. Available Lots
              </h2>
              <p className="text-sm text-gray-500 mb-6">Select vehicles to add to this specific Proforma Invoice.</p>
              
              <div className="space-y-3">
                {wonVehicles.map(car => (
                  <div key={car.id} className="flex items-center justify-between p-4 border rounded-2xl hover:border-green-200 transition">
                    <div className="flex gap-4 items-center">
                      <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center font-bold text-gray-400">#{car.lot}</div>
                      <div>
                        <p className="font-bold text-gray-900">{car.title}</p>
                        <p className="text-xs text-green-600 font-bold">R {car.price.toLocaleString()}</p>
                      </div>
                    </div>
                    {allocatedLots.find(item => item.id === car.id) ? (
                      <span className="text-green-600 font-bold text-sm flex items-center gap-1"><CheckCircle2 size={16}/> Allocated</span>
                    ) : (
                      <button onClick={() => handleAllocate(car)} className="bg-slate-900 text-white px-4 py-2 rounded-lg text-xs font-bold">Allocate</button>
                    )}
                  </div>
                ))}
              </div>
              <button 
                disabled={allocatedLots.length === 0}
                onClick={() => setStep(3)} 
                className="w-full mt-8 bg-green-600 text-white py-4 rounded-xl font-bold shadow-lg disabled:bg-gray-200 transition"
              >
                Proceed to Deposit Allocation
              </button>
            </div>
          )}

          {/* STEP 3: DEPOSITS AVAILABLE */}
          {step === 3 && (
            <div className="bg-white rounded-3xl shadow-xl p-8 border border-green-100 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                <Wallet className="text-green-600" /> 3. Deposit Allocation
              </h2>
              <div className="space-y-4">
                <div 
                  onClick={() => setOffsetDeposit('offset')}
                  className={`p-6 border-2 rounded-2xl cursor-pointer transition ${offsetDeposit === 'offset' ? 'border-green-600 bg-green-50' : 'border-gray-100'}`}
                >
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-bold text-gray-900">Offset Deposit</span>
                    <span className="text-green-700 font-black">- R 5,000.00</span>
                  </div>
                  <p className="text-xs text-gray-500">Reduce the total invoice amount by using your R5,000 refundable deposit now.</p>
                </div>

                <div 
                  onClick={() => setOffsetDeposit('keep')}
                  className={`p-6 border-2 rounded-2xl cursor-pointer transition ${offsetDeposit === 'keep' ? 'border-green-600 bg-green-50' : 'border-gray-100'}`}
                >
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-bold text-gray-900">Keep / Carry Forward</span>
                    <span className="text-gray-400 font-black">R 0.00</span>
                  </div>
                  <p className="text-xs text-gray-500">Keep your deposit with MFC for the next auction or request a separate refund later.</p>
                </div>
              </div>
              <button 
                disabled={!offsetDeposit}
                onClick={() => setStep(4)} 
                className="w-full mt-8 bg-green-600 text-white py-4 rounded-xl font-bold shadow-lg disabled:bg-gray-200 transition"
              >
                Generate Proforma Preview
              </button>
            </div>
          )}

          {/* STEP 4: GENERATE PROFORMA (INVOICE PREVIEW) */}
          {step === 4 && (
            <div className="bg-white rounded-3xl shadow-xl p-8 border border-green-100 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="flex justify-between items-start mb-8">
                <div>
                  <h2 className="text-2xl font-black text-gray-900">PROFORMA INVOICE</h2>
                  <p className="text-xs text-gray-400 uppercase font-bold tracking-widest mt-1">Ref: MFC-PR-9921</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-gray-900">Legal Entity: {entity}</p>
                  <p className="text-xs text-gray-500">Date: 25 Oct 2023</p>
                </div>
              </div>

              <div className="space-y-4 mb-8">
                <div className="flex justify-between text-sm font-medium border-b pb-2 text-gray-400 uppercase tracking-widest">
                  <span>Description</span>
                  <span>Amount (ZAR)</span>
                </div>
                <div className="flex justify-between text-gray-800 font-bold">
                  <span>Hammer Price ({allocatedLots.length} Vehicles)</span>
                  <span>R {hammerPrice.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-gray-600 text-sm">
                  <span>Buyer's Commission (10%)</span>
                  <span>R {commission.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-gray-600 text-sm">
                  <span>Documentation Fee</span>
                  <span>R {docFee.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-gray-600 text-sm">
                  <span>VAT (15%)</span>
                  <span>R {vat.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-lg font-black border-t pt-4 text-gray-900">
                  <span>Total Amount</span>
                  <span>R {totalInclVat.toLocaleString()}</span>
                </div>
                {offsetDeposit === 'offset' && (
                  <div className="flex justify-between text-green-700 font-bold bg-green-50 p-3 rounded-xl">
                    <span>Less Deposit Offset</span>
                    <span>- R {depositAmount.toLocaleString()}</span>
                  </div>
                )}
                <div className="flex justify-between text-2xl font-black text-green-700 bg-green-100 p-4 rounded-2xl">
                  <span>Balance Payable</span>
                  <span>R {finalPayable.toLocaleString()}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <button className="flex items-center justify-center gap-2 border-2 py-3 rounded-xl font-bold text-gray-600">
                  <Printer size={18} /> Print
                </button>
                <button 
                  onClick={() => setStep(5)}
                  className="bg-slate-900 text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2"
                >
                  Confirm & Checkout <ArrowRight size={18}/>
                </button>
              </div>
            </div>
          )}

          {/* STEP 5: CHECKOUT & PAYMENT */}
          {step === 5 && (
            <div className="bg-white rounded-3xl shadow-xl p-8 border border-green-600 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="text-center mb-8">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="text-green-600" size={32} />
                </div>
                <h2 className="text-2xl font-bold">Checkout Complete</h2>
                <p className="text-gray-500 text-sm">Your Proforma has been saved to your account.</p>
              </div>

              <div className="bg-slate-900 text-white p-6 rounded-2xl mb-8">
                <p className="text-[10px] uppercase font-black text-slate-400 mb-4 tracking-widest">EFT Payment Instruction</p>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between"><span className="text-slate-400">Account:</span> <span className="font-bold">MFC Auction House</span></div>
                  <div className="flex justify-between"><span className="text-slate-400">Bank:</span> <span className="font-bold">Nedbank</span></div>
                  <div className="flex justify-between"><span className="text-slate-400">Reference:</span> <span className="text-green-400 font-mono font-bold uppercase">MFC-PR-9921</span></div>
                </div>
              </div>

              <Link href="/auctions" className="block text-center w-full bg-green-600 text-white py-4 rounded-xl font-bold shadow-lg mb-4">
                Return to Dashboard
              </Link>
              
              <Link href="/auctions" className="block text-center w-full text-green-700 font-bold text-sm">
                View My Invoices in "My Account"
              </Link>
            </div>
          )}

        </div>

        {/* RIGHT: SUMMARY WIDGET */}
        <div className="space-y-6">
          <div className="bg-white rounded-3xl shadow-lg p-6 border border-gray-100">
            <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
              <FileText size={18} className="text-green-600" /> Summary
            </h3>
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Legal Entity</span>
                <span className="font-bold">{entity}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Lots Allocated</span>
                <span className="font-bold">{allocatedLots.length}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Deposit Strategy</span>
                <span className="font-bold text-green-700 uppercase text-[10px] tracking-wider">
                  {offsetDeposit === 'offset' ? 'Offset (R5k)' : offsetDeposit === 'keep' ? 'Carry Forward' : 'Not Set'}
                </span>
              </div>
              <hr />
              <div className="flex justify-between items-center">
                <span className="text-xs text-gray-400 font-bold">TOTAL DUE</span>
                <span className="text-xl font-black text-green-700 tracking-tighter">R {finalPayable.toLocaleString()}</span>
              </div>
            </div>
          </div>

          <div className="bg-green-50 p-6 rounded-3xl border border-green-100 flex gap-4">
            <div className="bg-white p-2 rounded-xl h-fit">
               <ExternalLink className="text-green-600" size={16} />
            </div>
            <div className="text-xs text-green-800 leading-relaxed">
              <strong>Need a Tax Invoice?</strong><br /> Final Tax Invoices are issued within 24 hours of funds reflecting in our account.
            </div>
          </div>
        </div>

      </div>
    </main>
  );
}