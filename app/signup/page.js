"use client";
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase'; // Ensure this file exists in /lib
import { User, FileText, Landmark, Upload, ShieldCheck, MapPin, ChevronLeft, Mail, CheckCircle } from 'lucide-react';
import Link from 'next/link';

export default function SignUp() {
  const [step, setStep] = useState(1);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [tempPass, setTempPass] = useState('');
  const router = useRouter();

  // State to capture all inputs
  const [formData, setFormData] = useState({
    firstName: '', surname: '', email: '', idNumber: '', phone: '',
    complex: '', streetNum: '', streetName: '', suburb: '', town: '', 
    postal: '', province: '', bank: '', account: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFinalSubmit = async () => {
    setLoading(true);
    
    // Generate Credentials as requested
    const generatedUsername = (formData.firstName + formData.surname).toLowerCase().replace(/\s/g, '');
    const generatedPassword = 'MFC-' + Math.random().toString(36).slice(-6).toUpperCase();
    setTempPass(generatedPassword);

    // 1. Create User in Supabase Auth (using email behind the scenes)
    const { data: authData, error: authError } = await supabase.auth.signUp({
      email: formData.email,
      password: generatedPassword,
    });

    if (authError) {
      alert(authError.message);
      setLoading(false);
      return;
    }

    // 2. Save all details to the 'profiles' table
    const { error: dbError } = await supabase.from('profiles').insert([{
      id: authData.user.id,
      username: generatedUsername,
      first_name: formData.firstName,
      surname: formData.surname,
      email: formData.email,
      id_number: formData.idNumber,
      phone: formData.phone,
      temp_password: generatedPassword,
      address_json: {
        complex: formData.complex,
        streetNum: formData.streetNum,
        streetName: formData.streetName,
        suburb: formData.suburb,
        town: formData.town,
        postal: formData.postal,
        province: formData.province
      },
      bank_details: {
        bank: formData.bank,
        account: formData.account
      }
    }]);

    if (dbError) {
      alert("Database Error: " + dbError.message);
    } else {
      setIsSubmitted(true); // Shows the success screen you approved
    }
    setLoading(false);
  };

  // SUCCESS SCREEN (Look remains exactly the same)
  if (isSubmitted) {
    return (
      <main className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-white rounded-3xl shadow-xl p-10 text-center animate-in fade-in zoom-in duration-500 border-t-8 border-green-600">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Mail className="text-green-600" size={40} />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Registration Successful!</h2>
          <p className="text-gray-600 mb-6 text-sm">Please check your email to confirm. Login with:</p>

          <div className="bg-gray-50 p-4 rounded-2xl mb-8 text-left border border-gray-100">
            <div className="flex justify-between mb-2">
              <span className="text-sm text-gray-500">Username:</span>
              <span className="text-sm font-bold text-gray-900">{(formData.firstName + formData.surname).toLowerCase()}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-gray-500">Temp Password:</span>
              <span className="text-sm font-bold text-green-700">{tempPass}</span>
            </div>
          </div>

          <Link href="/login">
            <button className="w-full bg-green-600 text-white py-4 rounded-xl font-bold hover:bg-green-700 transition">
              Proceed to Login
            </button>
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-green-700 text-white py-12 px-4 text-center">
        <h1 className="text-3xl font-bold italic">MFC AUCTIONS</h1>
        <p className="mt-2 text-green-100">Step {step} of 4: Buyer Registration</p>
      </div>

      <div className="max-w-3xl mx-auto -mt-8 px-4">
        <div className="bg-white rounded-2xl shadow-xl p-6 md:p-10">
          
          {/* PROGRESS TRACKER */}
          <div className="flex justify-between mb-10 relative">
            <div className="absolute top-1/2 left-0 w-full h-1 bg-gray-100 -translate-y-1/2 z-0"></div>
            {[1, 2, 3, 4].map((num) => (
              <div key={num} className={`relative z-10 w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all ${
                step >= num ? 'bg-green-600 text-white' : 'bg-gray-200 text-gray-500'
              }`}>{num}</div>
            ))}
          </div>

          {/* STEP 1: PERSONAL */}
          {step === 1 && (
            <div className="space-y-6">
              <div className="flex items-center gap-2 text-green-800 font-bold text-xl border-b pb-2 border-green-100"><User size={24} /> <h2>Personal Details</h2></div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input name="firstName" onChange={handleInputChange} className="p-3 border rounded-lg focus:ring-2 focus:ring-green-500 outline-none text-green-900 font-medium" placeholder="First Name" />
                <input name="surname" onChange={handleInputChange} className="p-3 border rounded-lg focus:ring-2 focus:ring-green-500 outline-none text-green-900 font-medium" placeholder="Surname" />
                <input name="email" onChange={handleInputChange} className="md:col-span-2 p-3 border rounded-lg focus:ring-2 focus:ring-green-500 outline-none text-green-900 font-medium" placeholder="Email Address" />
                <input name="idNumber" onChange={handleInputChange} className="p-3 border rounded-lg focus:ring-2 focus:ring-green-500 outline-none text-green-900 font-medium" placeholder="ID Number" />
                <input name="phone" onChange={handleInputChange} className="p-3 border rounded-lg focus:ring-2 focus:ring-green-500 outline-none text-green-900 font-medium" placeholder="Phone Number" />
              </div>
              <button type="button" onClick={() => setStep(2)} className="w-full bg-green-600 text-white py-4 rounded-xl font-bold">Next Step</button>
            </div>
          )}

          {/* STEP 2: ADDRESS (Incorporating your exact list) */}
          {step === 2 && (
            <div className="space-y-6">
              <div className="flex items-center gap-2 text-green-800 font-bold text-xl border-b pb-2 border-green-100"><MapPin size={24} /> <h2>Residential Address</h2></div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input name="complex" onChange={handleInputChange} className="md:col-span-2 p-3 border rounded-lg focus:ring-2 focus:ring-green-500 outline-none text-green-900 font-medium" placeholder="Complex name and unit number" />
                <input name="streetNum" onChange={handleInputChange} className="p-3 border rounded-lg focus:ring-2 focus:ring-green-500 outline-none text-green-900 font-medium" placeholder="Street number" />
                <input name="streetName" onChange={handleInputChange} className="p-3 border rounded-lg focus:ring-2 focus:ring-green-500 outline-none text-green-900 font-medium" placeholder="Street name" />
                <input name="suburb" onChange={handleInputChange} className="p-3 border rounded-lg focus:ring-2 focus:ring-green-500 outline-none text-green-900 font-medium" placeholder="Suburb" />
                <input name="town" onChange={handleInputChange} className="p-3 border rounded-lg focus:ring-2 focus:ring-green-500 outline-none text-green-900 font-medium" placeholder="Town" />
                <input name="postal" onChange={handleInputChange} className="p-3 border rounded-lg focus:ring-2 focus:ring-green-500 outline-none text-green-900 font-medium" placeholder="Postal code" />
                <select name="province" onChange={handleInputChange} className="p-3 border rounded-lg focus:ring-2 focus:ring-green-500 outline-none text-green-900 font-medium bg-white">
                  <option>Select Province</option>
                  <option>Gauteng</option>
                  <option>Western Cape</option>
                  {/* ... other provinces ... */}
                </select>
              </div>
              <div className="flex gap-4">
                <button type="button" onClick={() => setStep(1)} className="flex-1 border py-4 rounded-xl font-bold text-gray-500">Back</button>
                <button type="button" onClick={() => setStep(3)} className="flex-[2] bg-green-600 text-white py-4 rounded-xl font-bold">Next Step</button>
              </div>
            </div>
          )}

          {/* STEP 3: FICA */}
          {step === 3 && (
            <div className="space-y-6">
              <div className="flex items-center gap-2 text-green-800 font-bold text-xl border-b pb-2 border-green-100"><FileText size={24} /> <h2>FICA Documents</h2></div>
              <div className="space-y-4">
                <div className="border-2 border-dashed border-green-100 rounded-xl p-8 text-center bg-green-50/30">
                  <Upload className="mx-auto text-green-600 mb-2" />
                  <p className="font-bold text-green-900 text-sm">Upload Copy of ID</p>
                </div>
                <div className="border-2 border-dashed border-green-100 rounded-xl p-8 text-center bg-green-50/30">
                  <Upload className="mx-auto text-green-600 mb-2" />
                  <p className="font-bold text-green-900 text-sm">Proof of Residence</p>
                </div>
              </div>
              <div className="flex gap-4">
                <button type="button" onClick={() => setStep(2)} className="flex-1 border py-4 rounded-xl font-bold text-gray-500">Back</button>
                <button type="button" onClick={() => setStep(4)} className="flex-[2] bg-green-600 text-white py-4 rounded-xl font-bold">Next: Banking</button>
              </div>
            </div>
          )}

          {/* STEP 4: BANKING */}
          {step === 4 && (
            <div className="space-y-6">
              <div className="flex items-center gap-2 text-green-800 font-bold text-xl border-b pb-2 border-green-100"><Landmark size={24} /> <h2>Banking Details</h2></div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input name="bank" onChange={handleInputChange} className="p-3 border rounded-lg focus:ring-2 focus:ring-green-500 outline-none text-green-900 font-medium" placeholder="Bank Name" />
                <input name="account" onChange={handleInputChange} className="p-3 border rounded-lg focus:ring-2 focus:ring-green-500 outline-none text-green-900 font-medium" placeholder="Account Number" />
              </div>
              <div className="flex gap-4">
                <button type="button" onClick={() => setStep(3)} className="flex-1 border py-4 rounded-xl font-bold text-gray-500">Back</button>
                <button 
                  type="button" 
                  onClick={handleFinalSubmit}
                  disabled={loading}
                  className="flex-[2] bg-green-700 text-white py-4 rounded-xl font-bold shadow-xl disabled:bg-gray-400"
                >
                  {loading ? 'Processing...' : 'Complete Registration'}
                </button>
              </div>
            </div>
          )}

        </div>
      </div>
    </main>
  );
}