"use client";
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase'; // Your supabase config file
import { Lock, Mail, ArrowRight, Loader2, AlertCircle } from 'lucide-react';
import Link from 'next/link';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const router = useRouter();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    // Sign in using Supabase Auth
    const { data, error: authError } = await supabase.auth.signInWithPassword({
      email: email,
      password: password,
    });

    if (authError) {
      setError("Invalid login details. Please check your email and temporary password.");
      setLoading(false);
    } else {
      // Success! Redirect to the Auction Registration (Deposit) page
      router.push('/register-auction');
    }
  };

  return (
    <main className="min-h-screen bg-white flex items-center justify-center px-4">
      <div className="max-w-md w-full">
        {/* Logo Section */}
        <div className="text-center mb-10">
          <h1 className="text-4xl font-black text-green-700 italic mb-2 tracking-tighter">
            MFC <span className="text-gray-900 not-italic font-light">AUCTIONS</span>
          </h1>
          <p className="text-gray-500 font-medium text-sm">Sign in to participate in live auctions</p>
        </div>

        {/* Error Message Box */}
        {error && (
          <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 text-red-700 text-sm flex items-center gap-3 animate-in fade-in duration-300">
            <AlertCircle size={18} />
            <p>{error}</p>
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-5">
          {/* Email / Username field */}
          <div>
            <label className="block text-[10px] font-black text-gray-400 uppercase mb-1 ml-1 tracking-widest">
              Registered Email
            </label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input 
                type="email" 
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-12 pr-4 py-4 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none text-green-900 font-semibold transition-all" 
                placeholder="name@example.com"
              />
            </div>
          </div>

          {/* Password Field */}
          <div>
            <label className="block text-[10px] font-black text-gray-400 uppercase mb-1 ml-1 tracking-widest">
              Temporary Password
            </label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input 
                type="password" 
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-12 pr-4 py-4 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none text-green-900 font-semibold transition-all" 
                placeholder="MFC-XXXXXX"
              />
            </div>
          </div>

          <div className="flex justify-between items-center px-1">
            <div className="flex items-center gap-2">
               <input type="checkbox" className="rounded text-green-600 focus:ring-green-500" id="remember" />
               <label htmlFor="remember" className="text-xs text-gray-500 font-medium cursor-pointer">Remember me</label>
            </div>
            <button type="button" className="text-xs font-bold text-green-700 hover:underline">Forgot Password?</button>
          </div>

          {/* Login Button */}
          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-green-600 hover:bg-green-700 text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all shadow-lg shadow-green-100 disabled:bg-gray-300 disabled:shadow-none"
          >
            {loading ? (
              <Loader2 className="animate-spin" size={20} />
            ) : (
              <>Login to Bid <ArrowRight size={18} /></>
            )}
          </button>
        </form>

        <div className="mt-10 pt-8 border-t border-gray-100 text-center">
          <p className="text-sm text-gray-500">
            New to MFC Auctions? <Link href="/signup" className="text-green-700 font-bold hover:underline">Create an Account</Link>
          </p>
        </div>
      </div>
    </main>
  );
}