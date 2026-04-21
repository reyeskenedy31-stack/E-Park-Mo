import React from "react";
import { Outlet, Link, useLocation } from "react-router-dom";
import { Map, Clock, CreditCard, Heart } from "lucide-react";

export default function DriverLayout() {
  const location = useLocation();

  const navItems = [
    { name: "Search Parking", path: "/driver/search", icon: Map },
    { name: "Active Bookings", path: "/driver/bookings", icon: Clock },
    { name: "Payment History", path: "/driver/payments", icon: CreditCard },
    { name: "Favorite Slots", path: "/driver/favorites", icon: Heart },
  ];

  return (
    <div className="flex h-[calc(100vh-64px)] w-full overflow-hidden bg-background">
      {/* Sidebar for desktop */}
      <div className="hidden border-r border-gray-200 bg-white w-64 flex-col md:flex">
        <div className="p-6">
          <h2 className="text-lg font-bold text-gray-900 font-display">Driver Portal</h2>
          <p className="text-sm text-gray-500">Manage your parking</p>
        </div>
        <nav className="flex-1 space-y-1 px-3">
          {navItems.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              className={`flex items-center rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                location.pathname === item.path
                  ? "bg-primary/10 text-primary"
                  : "text-gray-700 hover:bg-gray-100 hover:text-gray-900"
              }`}
            >
              <item.icon
                className={`mr-3 h-5 w-5 flex-shrink-0 ${
                  location.pathname === item.path ? "text-primary" : "text-gray-400"
                }`}
                aria-hidden="true"
              />
              {item.name}
            </Link>
          ))}
        </nav>
      </div>

      {/* Main content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        <Outlet />
      </main>

      {/* Bottom nav for mobile */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 border-t border-gray-200 bg-white pb-safe z-50">
         <div className="flex justify-around">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className={`flex flex-col items-center py-3 px-2 text-[10px] font-medium ${
                  location.pathname === item.path ? "text-primary" : "text-gray-500"
                }`}
              >
                <item.icon className="h-6 w-6 mb-1" />
                <span>{item.name.split(" ")[0]}</span>
              </Link>
            ))}
         </div>
      </div>
    </div>
  );
}
