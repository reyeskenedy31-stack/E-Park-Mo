import React, { useState } from "react";
import { Filter, Search, ShieldCheck } from "lucide-react";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Badge } from "../../components/ui/badge";

export default function DriverSearchMap() {
  const [filters, setFilters] = useState({
    shade: false,
    cctv: false,
    gate: false
  });

  const [activeSlot, setActiveSlot] = useState<number | null>(1);

  return (
    <div className="flex h-full flex-col relative">
       {/* Top Search & Filter Bar */}
       <div className="absolute top-4 left-4 right-4 z-10 flex flex-col gap-2 pointer-events-none md:w-96">
          <div className="bg-white rounded-xl shadow-lg p-2 flex gap-2 pointer-events-auto">
            <Input icon={Search} placeholder="Search destination in PH..." className="h-12 border-none shadow-none focus-visible:ring-0" />
          </div>
          <div className="flex gap-2 pointer-events-auto overflow-x-auto pb-2 -mx-4 px-4 md:mx-0 md:px-0 hide-scrollbar">
             <Button 
                variant={filters.shade ? "default" : "outline"} 
                size="sm" 
                className="rounded-full shadow-sm whitespace-nowrap bg-white border-gray-200 text-gray-700 hover:text-gray-900"
                onClick={() => setFilters(f => ({...f, shade: !f.shade}))}
             >
                May Lilim (Shaded)
             </Button>
             <Button 
                variant={filters.cctv ? "default" : "outline"} 
                size="sm" 
                className="rounded-full shadow-sm whitespace-nowrap bg-white border-gray-200 text-gray-700 hover:text-gray-900"
                onClick={() => setFilters(f => ({...f, cctv: !f.cctv}))}
             >
                May CCTV
             </Button>
             <Button 
                variant={filters.gate ? "default" : "outline"} 
                size="sm" 
                className="rounded-full shadow-sm whitespace-nowrap bg-white border-gray-200 text-gray-700 hover:text-gray-900"
                onClick={() => setFilters(f => ({...f, gate: !f.gate}))}
             >
                Gate Access
             </Button>
          </div>
       </div>

       {/* Map Canvas (Simulated) */}
       <div className="flex-1 bg-gray-100 relative">
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(#cbd5e1 1px, transparent 1px)',
            backgroundSize: '24px 24px',
          }}/>
          
          <img src="https://picsum.photos/seed/bgcmap/1200/800" alt="Map" className="w-full h-full object-cover opacity-60 mix-blend-multiply" referrerPolicy="no-referrer" />

          {/* Interactive Markers */}
          <div 
             className="absolute top-[40%] left-[30%]"
             onClick={() => setActiveSlot(1)}
          >
            <div className={`relative flex h-10 items-center justify-center rounded-full px-4 text-sm font-bold text-white shadow-lg transition-transform cursor-pointer hover:scale-110 ${activeSlot === 1 ? 'bg-primary scale-110 z-20' : 'bg-success z-10'}`}>
              ₱50/hr
              <div className={`absolute -bottom-1 left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 ${activeSlot === 1 ? 'bg-primary' : 'bg-success'}`}></div>
            </div>
          </div>

          <div 
             className="absolute top-[60%] left-[50%]"
             onClick={() => setActiveSlot(2)}
          >
            <div className={`relative flex h-10 items-center justify-center rounded-full px-4 text-sm font-bold text-white shadow-lg transition-transform cursor-pointer hover:scale-110 ${activeSlot === 2 ? 'bg-primary scale-110 z-20' : 'bg-success z-10'}`}>
              ₱65/hr
              <div className={`absolute -bottom-1 left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 ${activeSlot === 2 ? 'bg-primary' : 'bg-success'}`}></div>
            </div>
          </div>

          <div className="absolute top-[35%] left-[55%]">
            <div className="relative flex h-10 items-center justify-center rounded-full bg-danger px-4 text-sm font-bold text-white shadow opacity-80 cursor-not-allowed">
              Full
              <div className="absolute -bottom-1 left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 bg-danger"></div>
            </div>
          </div>
       </div>

       {/* Bottom Sheet Details */}
       {activeSlot && (
         <div className="absolute bottom-16 md:bottom-6 left-0 right-0 md:left-6 md:right-auto md:w-96 bg-white rounded-t-2xl md:rounded-2xl shadow-2xl border-t md:border border-gray-200 p-5 md:p-6 animate-in slide-in-from-bottom-8 duration-300 z-20">
            <div className="md:hidden w-12 h-1.5 bg-gray-200 rounded-full mx-auto mb-5" />
            
            <div className="flex justify-between items-start mb-4">
               <div>
                  <h3 className="text-xl font-bold font-display text-gray-900">
                    {activeSlot === 1 ? "BGC High Street (Near)" : "SM Aura Driveway"}
                  </h3>
                  <div className="flex items-center text-sm text-gray-500 mt-1">
                    <ShieldCheck className="w-4 h-4 mr-1 text-primary" /> Verified Host • 120m away
                  </div>
               </div>
               <div className="text-right">
                  <div className="text-2xl font-bold text-gray-900">
                    ₱{activeSlot === 1 ? "50" : "65"}
                  </div>
                  <div className="text-xs text-gray-500">per hour</div>
               </div>
            </div>

            <div className="flex flex-wrap gap-2 mb-6">
              <Badge variant="outline" className="bg-gray-50 text-gray-700">Open Space</Badge>
              {activeSlot === 2 && <Badge variant="outline" className="bg-blue-50 text-primary border-blue-200">May Lilim</Badge>}
              <Badge variant="outline" className="bg-orange-50 text-orange-700 border-orange-200">CCTV</Badge>
            </div>

            <div className="bg-gray-50 rounded-lg p-3 text-sm text-gray-600 mb-6 flex justify-between">
               <span>Availability</span>
               <span className="font-bold text-success">{activeSlot === 1 ? "3 Slots" : "1 Slot"} Open</span>
            </div>

            <div className="flex gap-3">
               <Button variant="outline" className="flex-1 h-12">View Details</Button>
               <Button className="flex-1 h-12">Book Now</Button>
            </div>
         </div>
       )}
    </div>
  );
}
