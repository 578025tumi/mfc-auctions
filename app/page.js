import Link from 'next/link'; 
import { vehicles } from './data/vehicles';
import VehicleCard from './components/VehicleCard';
import { Search, Filter, LayoutGrid, List } from 'lucide-react';

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50">
      {/* Navigation Space holder */}
      <nav className="bg-white border-b p-4 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-black text-green-600 italic">MFC <span className="text-gray-900">AUCTIONS</span></h1>
          <div className="space-x-4">
               <Link href="/signup">
        <button className="text-sm font-semibold hover:text-green-600 transition">
          Sign Up
        </button>
      </Link>
            <button className="bg-green-600 text-white px-5 py-2 rounded-full text-sm font-bold">Login</button>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Auction Hero Header */}
        <div className="bg-slate-900 rounded-2xl p-8 mb-8 text-white flex flex-col md:flex-row justify-between items-center">
          <div>
            <h2 className="text-3xl font-bold mb-2">Upcoming Repo Auction</h2>
            <p className="text-gray-400">Location: Johannesburg South | Date: 28th&29th Apr 2026, 10:00 AM</p>
          </div>
          <div className="mt-6 md:mt-0 text-center border-l-0 md:border-l border-gray-700 md:pl-8">
            <p className="text-sm text-gray-400 uppercase">Auction Starts In</p>
            <div className="text-2xl font-mono font-bold tracking-widest">02d : 14h : 30m</div>
          </div>
        </div>

        {/* Filters and Search */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input 
              type="text" 
              placeholder="Search by make, model or lot number..." 
              className="w-full pl-10 pr-4 py-3 border rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>
          <button className="flex items-center justify-center gap-2 bg-white border px-6 py-3 rounded-xl font-semibold hover:bg-gray-50">
            <Filter size={18} /> Filters
          </button>
        </div>

        {/* Catalogue Grid */}
        <div className="flex justify-between items-center mb-6">
          <p className="font-semibold text-gray-600">{vehicles.length} Vehicles Found</p>
          <div className="flex gap-2 text-gray-400">
            <LayoutGrid size={20} className="text-green-600 cursor-pointer" />
            <List size={20} className="cursor-pointer" />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {vehicles.map((car) => (
            <VehicleCard key={car.id} vehicle={car} />
          ))}
        </div>
      </div>
    </main>
  );
}