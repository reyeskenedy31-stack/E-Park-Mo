import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Layout } from "./components/layout/Layout";
import LandingPage from "./pages/LandingPage";

import DriverLayout from "./pages/driver/DriverLayout";
import DriverSearchMap from "./pages/driver/DriverSearchMap";
import DriverBookings from "./pages/driver/DriverBookings";

import HostLayout from "./pages/host/HostLayout";
import HostDashboard from "./pages/host/HostDashboard";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<LandingPage />} />
        </Route>
        
        <Route path="/driver" element={<DriverLayout />}>
          <Route index element={<DriverSearchMap />} />
          <Route path="search" element={<DriverSearchMap />} />
          <Route path="bookings" element={<DriverBookings />} />
          <Route path="payments" element={<div className="p-8">Payment History Placeholder</div>} />
          <Route path="favorites" element={<div className="p-8">Favorite Slots Placeholder</div>} />
        </Route>

        <Route path="/host" element={<HostLayout />}>
           <Route index element={<HostDashboard />} />
           <Route path="space" element={<div className="p-8">Space Configurator Placeholder</div>} />
           <Route path="occupancy" element={<div className="p-8">Live Occupancy Monitor Placeholder</div>} />
           <Route path="earnings" element={<div className="p-8">Earnings Analytics Placeholder</div>} />
        </Route>
      </Routes>
    </Router>
  );
}
