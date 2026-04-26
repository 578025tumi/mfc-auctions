import Image from 'next/image';
import Link from 'next/link';
import { Gauge, Fuel, Cog, Calendar } from 'lucide-react';

export default function VehicleCard({ vehicle }) {
  return (
    <div className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300">
      {/* Image Section */}
      <div className="relative w-full h-48"> 
        <Image 
          src={vehicle.image} 
          alt={vehicle.title}
          fill 
          className="object-cover"
        />
        <div className="absolute top-3 left-3 bg-green-600 text-white text-[10px] font-bold px-2 py-1 rounded">
          LOT #{vehicle.lotNumber}
        </div>
      </div>
      
      <div className="p-4">
        <h3 className="font-bold text-gray-800 truncate mb-3">{vehicle.title}</h3>
        
        {/* Specs Grid */}
        <div className="grid grid-cols-2 gap-y-2 mb-4">
          <div className="flex items-center text-gray-500 text-xs">
            <Gauge size={14} className="mr-2 text-green-600" /> {vehicle.mileage}
          </div>
          <div className="flex items-center text-gray-500 text-xs">
            <Cog size={14} className="mr-2 text-green-600" /> {vehicle.transmission}
          </div>
        </div>

        {/* FOOTER: Price left, Button right */}
        <div className="pt-4 border-t border-gray-100 flex justify-between items-center">
          <div>
            <p className="text-[10px] text-gray-400 uppercase font-bold tracking-wider">Opening Bid</p>
            <p className="text-lg font-black text-green-700 leading-none">R {vehicle.openingBid.toLocaleString()}</p>
          </div>

          <Link href="/signup">
            <button className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-xs font-bold transition-colors shadow-sm">
              View Car
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}