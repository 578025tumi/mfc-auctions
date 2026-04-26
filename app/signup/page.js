"use client";
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import { 
  User, FileText, Landmark, Upload, ShieldCheck, 
  MapPin, ChevronLeft, Mail, CheckCircle, Loader2, AlertCircle 
} from 'lucide-react';
import Link from 'next/link';

export default function SignUp() {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [tempPass, setTempPass] = useState('');
  const router = useRouter();

  // Form States
  const [idFile, setIdFile] = useState(null);
  const [resFile, setResFile] = useState(null);
  const [formData, setFormData] = useState({
    firstName: '', surname: '', email: '', idNumber: '', phone: '',
    complex: '', streetNum: '', streetName: '', suburb: '', town: '', 
    postal: '', province: '', bankName: '', accountNumber: '', bankAccountHolder: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // --- HELPER: UPLOAD TO SUPABASE STORAGE ---
  const uploadFicaDoc = async (file, folder, userId) => {
    if (!file) return null;
    const fileExt = file.name.split('.').pop();
    const fileName = `${userId}/${folder}-${Math.random().toString(36).slice(-4)}.${fileExt}`;
    
    const { error: uploadError } = await supabase.storage
      .from('fica-docs') // Ensure this bucket is created and PUBLIC in Supabase
      .upload(fileName, file);

    if (uploadError) throw new Error(`Upload failed: ${uploadError.message}`);

    const { data: { publicUrl } } = supabase.storage
      .from('fica-docs')
      .getPublicUrl(fileName);
      
    return publicUrl;
  };

  // --- MAIN SUBMISSION LOGIC ---
  const handleFinalSubmit = async () => {
    setLoading(true);
    try {
      const generatedPassword = 'MFC-' + Math.random().toString(36).slice(-6).toUpperCase();
      const generatedUsername = (formData.firstName + formData.surname).toLowerCase().replace(/\s/g, '');
      const validCustomerCode = 'MFC-' + new Date().getFullYear().toString().slice(-2) + '-' + Math.floor(1000 + Math.random() * 9000);

      // 1. Create User in Supabase Auth
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email: formData.email,
        password: generatedPassword,
      });

      if (authError) throw new Error(authError.message);
      const userId = authData.user.id;

      // 2. Upload FICA Documents
      const idUrl = await uploadFicaDoc(idFile, 'id-copy', userId);
      const resUrl = await uploadFicaDoc(resFile, 'proof-res', userId);

      // 3. Save Profile to Database
      const { error: dbError } = await supabase.from('profiles').insert([{
        id: userId,
        username: generatedUsername,
        customer_code: validCustomerCode,
        first_name: formData.firstName,
        surname: formData.surname,
        email: formData.email,
        id_number: formData.idNumber,
        phone: formData.phone,
        id_copy_url: idUrl,
        proof_res_url: resUrl,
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
          bankName: formData.bankName,
          accountNumber: formData.accountNumber,
          accountHolder: formData.bankAccountHolder
        }
      }]);

      if (dbError) throw new Error(dbError.message);

      setTempPass(generatedPassword);
      setIsSubmitted(true);
    } catch (err) {
      alert(err.message);
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // --- SUCCESS SCREEN ---
  if (isSubmitted) {
    return (
      <main className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-white rounded-3xl shadow-xl p-10 text-center border-t-8 border-green-600 animate-in zoom-in duration-500">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Mail className="text-green-600" size={40} />
          </div>
          <h2 className="text-2xl font-black text-gray-900 mb-2 tracking-tight">Registration Sent!</h2>
          <p className="text-gray-500 mb-6 text-sm">Check your email to confirm your account. Proceed to login with these details:</p>

          <div className="bg-gray-50 p-6 rounded-2xl mb-8 text-left border border-gray-100">
            <div className="flex justify-between mb-2">
              <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Username</span>
              <span className="text-sm font-bold text-gray-900">{formData.email}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Temp Password</span>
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
      {/* HEADER */}
      <div className="bg-green-700 text-white py-12 px-4 text-center">
        <h1 className="text-3xl font-black italic tracking-tighter">MFC AUCTIONS</h1>
        <p className="mt-2 text-green-100 text-sm font-medium">Buyer Registration & FICA Verification</p>
      </div>

      <div className="max-w-3xl mx-auto -mt-8 px-4">
        <div className="bg-white rounded-2xl shadow-xl p-6 md:p-10 border border-green-100">
          
          {/* PROGRESS TRACKER */}
          <div className="flex justify-between mb-10 relative px-4">
            <div className="absolute top-1/2 left-0 w-full h-1 bg-gray-100 -translate-y-1/2 z-0"></div>
            {[1, 2, 3, 4].map((num) => (
              <div key={num} className={`relative z-10 w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all duration-500 ${
                step >= num ? 'bg-green-600 text-white shadow-lg shadow-green-100' : 'bg-gray-200 text-gray-500'
              }`}>{num}</div>
            ))}
          </div>

          <form className="space-y-8">
            
            {/* STEP 1: PERSONAL */}
            {step === 1 && (
              <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4">
                <div className="flex items-center gap-2 text-green-800 font-bold text-xl border-b pb-2 border-green-50"><User size={24} /> <h2>Personal Details</h2></div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <InputBox label="First Name" name="firstName" value={formData.firstName} onChange={handleInputChange} placeholder="e.g. John" />
                  <InputBox label="Surname" name="surname" value={formData.surname} onChange={handleInputChange} placeholder="e.g. Doe" />
                  <div className="md:col-span-2">
                    <InputBox label="Email Address" name="email" value={formData.email} onChange={handleInputChange} placeholder="john@example.com" type="email" />
                  </div>
                  <InputBox label="ID Number" name="idNumber" value={formData.idNumber} onChange={handleInputChange} placeholder="Identity Number" />
                  <InputBox label="Phone Number" name="phone" value={formData.phone} onChange={handleInputChange} placeholder="082 123 4567" />
                </div>
                <button type="button" onClick={() => setStep(2)} className="w-full bg-green-600 text-white py-4 rounded-xl font-bold shadow-lg hover:bg-green-700 transition">Next Step</button>
              </div>
            )}

            {/* STEP 2: ADDRESS */}
            {step === 2 && (
              <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4">
                <div className="flex items-center gap-2 text-green-800 font-bold text-xl border-b pb-2 border-green-50"><MapPin size={24} /> <h2>Address Details</h2></div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="md:col-span-2">
                    <InputBox label="Complex name and unit number" name="complex" value={formData.complex} onChange={handleInputChange} placeholder="e.g. Blue Waters, Unit 12" />
                  </div>
                  <InputBox label="Street Number" name="streetNum" value={formData.streetNum} onChange={handleInputChange} placeholder="e.g. 45" />
                  <InputBox label="Street Name" name="streetName" value={formData.streetName} onChange={handleInputChange} placeholder="e.g. Main Road" />
                  <InputBox label="Suburb" name="suburb" value={formData.suburb} onChange={handleInputChange} placeholder="Suburb" />
                  <InputBox label="Town" name="town" value={formData.town} onChange={handleInputChange} placeholder="Town" />
                  <InputBox label="Postal Code" name="postal" value={formData.postal} onChange={handleInputChange} placeholder="Postal Code" />
                  <div>
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Province</label>
                    <select name="province" value={formData.province} onChange={handleInputChange} className="w-full mt-1 p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 outline-none text-green-900 font-medium bg-white">
                      <option value="">Select Province</option>
                      {['Eastern Cape', 'Free State', 'Gauteng', 'KwaZulu-Natal', 'Limpopo', 'Mpumalanga', 'North West', 'Northern Cape', 'Western Cape'].map(p => (
                        <option key={p} value={p}>{p}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <div className="flex gap-4">
                  <button type="button" onClick={() => setStep(1)} className="flex-1 border py-4 rounded-xl font-bold text-gray-400"><ChevronLeft size={18} className="inline mr-1" /> Back</button>
                  <button type="button" onClick={() => setStep(3)} className="flex-[2] bg-green-600 text-white py-4 rounded-xl font-bold shadow-lg hover:bg-green-700">Next Step</button>
                </div>
              </div>
            )}

            {/* STEP 3: FICA */}
            {step === 3 && (
              <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4">
                <div className="flex items-center gap-2 text-green-800 font-bold text-xl border-b pb-2 border-green-50"><FileText size={24} /> <h2>FICA Uploads</h2></div>
                <div className="space-y-4">
                  <UploadZone label="Upload Copy of ID" file={idFile} setFile={setIdFile} />
                  <UploadZone label="Proof of Residence" file={resFile} setFile={setResFile} />
                </div>
                <div className="flex gap-4">
                  <button type="button" onClick={() => setStep(2)} className="flex-1 border py-4 rounded-xl font-bold text-gray-400">Back</button>
                  <button type="button" onClick={() => setStep(4)} disabled={!idFile || !resFile} className="flex-[2] bg-green-600 text-white py-4 rounded-xl font-bold shadow-lg disabled:bg-gray-100 hover:bg-green-700 transition">Next: Banking</button>
                </div>
              </div>
            )}

            {/* STEP 4: BANKING */}
            {step === 4 && (
              <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4">
                <div className="flex items-center gap-2 text-green-800 font-bold text-xl border-b pb-2 border-green-50"><Landmark size={24} /> <h2>Banking Details</h2></div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="md:col-span-2">
                    <InputBox label="Account Holder Name" name="bankAccountHolder" value={formData.bankAccountHolder} onChange={handleInputChange} placeholder="e.g. J DOE" />
                  </div>
                  <div>
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Bank Name</label>
                    <select name="bankName" value={formData.bankName} onChange={handleInputChange} className="w-full mt-1 p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 outline-none text-green-900 font-medium bg-white">
                      <option value="">Select Bank</option>
                      {['ABSA', 'Capitec', 'FNB', 'Nedbank', 'Standard Bank', 'TymeBank'].map(b => (
                        <option key={b} value={b}>{b}</option>
                      ))}
                    </select>
                  </div>
                  <InputBox label="Account Number" name="accountNumber" value={formData.accountNumber} onChange={handleInputChange} placeholder="Account Number" />
                </div>
                <div className="bg-green-50 p-4 rounded-xl flex gap-3 border border-green-100">
                  <ShieldCheck size={20} className="text-green-600 shrink-0" />
                  <p className="text-[10px] text-green-800 font-medium leading-relaxed uppercase">Secure Encryption Active. Banking details are required for deposit refunds.</p>
                </div>
                <div className="flex gap-4">
                  <button type="button" disabled={loading} onClick={() => setStep(3)} className="flex-1 border py-4 rounded-xl font-bold text-gray-400">Back</button>
                  <button type="button" disabled={loading} onClick={handleFinalSubmit} className="flex-[2] bg-green-700 text-white py-4 rounded-xl font-bold shadow-xl flex items-center justify-center gap-2 hover:bg-green-800 transition">
                    {loading ? <Loader2 className="animate-spin" size={20} /> : "Complete Registration"}
                  </button>
                </div>
              </div>
            )}
          </form>
        </div>
      </div>
    </main>
  );
}

// --- SUB-COMPONENTS ---

function InputBox({ label, ...props }) {
  return (
    <div>
      <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">{label}</label>
      <input 
        {...props}
        className="w-full mt-1 p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 outline-none text-green-900 font-medium transition-all" 
      />
    </div>
  );
}

function UploadZone({ label, file, setFile }) {
  return (
    <label className="block border-2 border-dashed border-green-100 rounded-xl p-8 text-center cursor-pointer hover:border-green-400 transition bg-green-50/30">
      <input type="file" className="hidden" onChange={(e) => setFile(e.target.files[0])} accept="image/*,.pdf" />
      <Upload className={`mx-auto mb-2 ${file ? 'text-green-600' : 'text-gray-400'}`} />
      <p className="font-bold text-green-900 text-sm">{file ? `Selected: ${file.name}` : label}</p>
      {file && <p className="text-[10px] text-green-600 mt-1 font-bold uppercase">Ready for upload ✓</p>}
    </label>
  );
}