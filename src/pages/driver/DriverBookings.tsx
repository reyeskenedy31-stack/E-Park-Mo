import React from "react";
import { QrCode, Clock, Navigation } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Button } from "../../components/ui/button";

export default function DriverBookings() {
  return (
    <div className="p-4 md:p-8 space-y-6 max-w-4xl mx-auto pb-24 md:pb-8">
      <div>
        <h1 className="text-2xl font-bold font-display text-gray-900">Active Bookings</h1>
        <p className="text-gray-500 text-sm">Manage your current parking sessions.</p>
      </div>

      <Card className="border-primary/20 shadow-primary/5">
        <div className="absolute top-0 right-0 bg-success text-white text-xs font-bold px-3 py-1 rounded-bl-lg">Active Now</div>
        <CardHeader>
          <CardTitle>BGC High Street (Near)</CardTitle>
          <p className="text-sm text-gray-500">Lot #4 • Hosted by Kuya Juan</p>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col md:flex-row gap-8 items-center justify-between border-t border-gray-100 pt-6">
             <div className="flex gap-8 w-full md:w-auto">
               <div>
                  <p className="text-xs text-gray-500 mb-1">Time Parked</p>
                  <p className="text-3xl font-bold font-display text-gray-900">01:45</p>
                  <p className="text-xs text-gray-500 mt-1">Started at 10:30 AM</p>
               </div>
               <div>
                  <p className="text-xs text-gray-500 mb-1">Current Bill</p>
                  <p className="text-3xl font-bold font-display text-primary">₱100</p>
                  <p className="text-xs text-gray-500 mt-1">₱50/hr rate</p>
               </div>
             </div>

             <div className="flex flex-col items-center p-4 bg-gray-50 rounded-xl w-full md:w-auto">
                <QrCode size={80} className="text-gray-900 mb-2" />
                <p className="text-xs font-bold text-gray-600">Gate Pass QR</p>
             </div>
          </div>

          <div className="mt-8 flex flex-col sm:flex-row gap-3">
             <Button className="flex-1" variant="danger">End Session & Pay</Button>
             <Button className="flex-1" variant="outline"><Navigation className="w-4 h-4 mr-2" /> Get Directions</Button>
          </div>
        </CardContent>
      </Card>
      
      <h2 className="text-lg font-bold font-display text-gray-900 pt-6">Upcoming Reservations</h2>
      
      <Card className="opacity-70">
        <CardHeader>
          <CardTitle className="text-lg">SM North EDSA Area (Private Garage)</CardTitle>
          <p className="text-sm text-gray-500">Tomorrow • 2:00 PM - 5:00 PM</p>
        </CardHeader>
      </Card>
    </div>
  );
}
