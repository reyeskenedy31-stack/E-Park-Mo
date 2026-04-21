import React, { useState } from "react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { TrendingUp, CarFront, Video, ShieldBan } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Button } from "../../components/ui/button";

const data = [
  { name: 'Mon', earnings: 400 },
  { name: 'Tue', earnings: 300 },
  { name: 'Wed', earnings: 550 },
  { name: 'Thu', earnings: 450 },
  { name: 'Fri', earnings: 800 },
  { name: 'Sat', earnings: 1200 },
  { name: 'Sun', earnings: 1000 },
];

export default function HostDashboard() {
  const [slotBlocked, setSlotBlocked] = useState(false);
  const [vehicleType, setVehicleType] = useState('Sedan');

  return (
    <div className="p-4 md:p-8 space-y-6 max-w-5xl mx-auto pb-24 md:pb-8">
      <div>
        <h1 className="text-2xl font-bold font-display text-gray-900">Host Dashboard</h1>
        <p className="text-gray-500 text-sm">Welcome back. Here's what's happening today.</p>
      </div>

      {/* Top Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
         <Card>
            <CardContent className="p-4 md:p-6 pb-2">
               <p className="text-sm font-medium text-gray-500">Today's Earnings</p>
               <h3 className="text-2xl font-bold font-display text-gray-900 mt-2">₱450</h3>
               <p className="text-xs text-success flex items-center mt-1"><TrendingUp size={12} className="mr-1"/> +12% from yesterday</p>
            </CardContent>
         </Card>
         <Card>
            <CardContent className="p-4 md:p-6 pb-2">
               <p className="text-sm font-medium text-gray-500">Active Cars</p>
               <h3 className="text-2xl font-bold font-display text-gray-900 mt-2">2 <span className="text-sm text-gray-400 font-normal">/ 3 slots</span></h3>
               <p className="text-xs text-primary mt-1">66% Occupancy</p>
            </CardContent>
         </Card>
         <Card className="col-span-2 md:col-span-2 bg-primary text-white border-none shadow-lg">
            <CardContent className="p-4 md:p-6 flex items-center justify-between h-full">
               <div>
                  <p className="font-bold text-lg">Payout Ready</p>
                  <p className="text-blue-100 text-sm mt-1">Transfer ₱4,500 to GCash?</p>
               </div>
               <Button className="bg-white text-primary hover:bg-gray-100">Withdraw</Button>
            </CardContent>
         </Card>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
         {/* Chart */}
         <Card className="md:col-span-2">
           <CardHeader>
             <CardTitle>Weekly Revenue Heatmap</CardTitle>
           </CardHeader>
           <CardContent>
             <div className="h-[250px] w-full">
               <ResponsiveContainer width="100%" height="100%">
                 <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                   <defs>
                     <linearGradient id="colorEarnings" x1="0" y1="0" x2="0" y2="1">
                       <stop offset="5%" stopColor="#007BFF" stopOpacity={0.3}/>
                       <stop offset="95%" stopColor="#007BFF" stopOpacity={0}/>
                     </linearGradient>
                   </defs>
                   <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                   <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} tickFormatter={(val) => `₱${val}`} />
                   <Tooltip 
                     formatter={(value) => [`₱${value}`, 'Earnings']}
                     contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                   />
                   <Area type="monotone" dataKey="earnings" stroke="#007BFF" strokeWidth={3} fillOpacity={1} fill="url(#colorEarnings)" />
                 </AreaChart>
               </ResponsiveContainer>
             </div>
           </CardContent>
         </Card>

         {/* Controls */}
         <div className="space-y-6">
            <Card>
              <CardHeader className="pb-3 md:pb-4">
                 <CardTitle className="text-lg flex items-center gap-2"><CarFront className="text-primary"/> Space Configurator</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                 <div>
                    <p className="text-sm font-medium mb-2">Max Vehicle Size (Slot 1)</p>
                    <div className="flex bg-gray-100 rounded-lg p-1">
                       {['Motorcycle', 'Sedan', 'SUV'].map((type) => (
                          <button
                            key={type}
                            onClick={() => setVehicleType(type)}
                            className={`flex-1 text-xs py-2 rounded-md font-medium transition-all ${
                              vehicleType === type ? 'bg-white shadow-sm text-gray-900' : 'text-gray-500'
                            }`}
                          >
                             {type}
                          </button>
                       ))}
                    </div>
                 </div>
                 
                 <div className="pt-2 border-t border-gray-100">
                    <p className="text-sm font-medium mb-2">Live Occupancy Monitor</p>
                    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-100">
                       <div className="flex items-center gap-2">
                          <div className={`w-3 h-3 rounded-full ${slotBlocked ? 'bg-gray-400' : 'bg-success animate-pulse'}`} />
                          <span className="text-sm font-bold text-gray-700">Slot 1 {slotBlocked ? '(Blocked)' : '(Available)'}</span>
                       </div>
                       <Button 
                         variant={slotBlocked ? "default" : "outline"} 
                         size="sm"
                         onClick={() => setSlotBlocked(!slotBlocked)}
                       >
                          {slotBlocked ? "Unblock Slot" : "Block for Personal Use"}
                       </Button>
                    </div>
                    {slotBlocked && (
                       <p className="text-xs text-orange-600 mt-2 flex items-center gap-1">
                         <ShieldBan size={12}/> Slot is hidden from Driver map.
                       </p>
                    )}
                 </div>
              </CardContent>
            </Card>

            <Card className="bg-slate-900 text-white border-none">
              <CardContent className="p-5 flex items-start gap-4">
                 <div className="p-2 bg-slate-800 rounded-lg">
                    <Video size={24} className="text-blue-400" />
                 </div>
                 <div>
                    <p className="font-bold">IoT Camera Active</p>
                    <p className="text-xs text-slate-400 mt-1">Non-user detection running. Last check: 2m ago.</p>
                 </div>
              </CardContent>
            </Card>
         </div>
      </div>
    </div>
  );
}
