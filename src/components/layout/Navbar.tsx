import React from "react";
import { Link, useLocation } from "react-router-dom";
import { Car, User, Map as MapIcon, Menu } from "lucide-react";
import { Button } from "../ui/button";

export function Navbar() {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white/80 backdrop-blur-md">
      <div className="container mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-white">
            <Car size={20} />
          </div>
          <span className="font-display text-xl font-bold tracking-tight text-gray-900">
            E-Park Mo
          </span>
        </Link>
        
        <nav className="hidden md:flex items-center gap-6">
          <Link 
            to="/driver/search" 
            className={`text-sm font-medium transition-colors hover:text-primary ${location.pathname.includes('/driver') ? 'text-primary' : 'text-gray-600'}`}
          >
            Find Parking
          </Link>
          <Link 
            to="/host" 
            className={`text-sm font-medium transition-colors hover:text-primary ${location.pathname.includes('/host') ? 'text-primary' : 'text-gray-600'}`}
          >
            Host a Space
          </Link>
          <div className="h-4 w-px bg-gray-300" />
          <Button variant="ghost" size="sm">Log In</Button>
          <Button size="sm">Sign Up</Button>
        </nav>

        <button 
          className="md:hidden p-2 -mr-2 text-gray-600"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          <Menu size={24} />
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-t border-gray-200 bg-white px-4 py-4 space-y-4">
          <Link to="/driver/search" className="block text-base font-medium text-gray-800" onClick={() => setMobileMenuOpen(false)}>Find Parking</Link>
          <Link to="/host" className="block text-base font-medium text-gray-800" onClick={() => setMobileMenuOpen(false)}>Host a Space</Link>
          <div className="pt-4 flex flex-col gap-2 border-t border-gray-100">
            <Button variant="outline" className="w-full justify-center">Log In</Button>
            <Button className="w-full justify-center">Sign Up</Button>
          </div>
        </div>
      )}
    </header>
  );
}
