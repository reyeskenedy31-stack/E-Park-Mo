import { CarFront, ShieldCheck, Video, MapPin, Search, CheckCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";

export default function LandingPage() {
  return (
    <div className="flex flex-col gap-20 pb-20 pt-10">
      
      {/* Hero Section */}
      <section className="px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-8 items-center">
          <div className="flex flex-col gap-6">
            <Badge variant="default" className="w-fit">
              <ShieldCheck className="mr-1 h-3.5 w-3.5" /> Background checked hosts
            </Badge>
            <h1 className="font-display text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl md:text-6xl lg:leading-[1.1]">
              Park Safe, Park Easy. <br className="hidden md:block" />
              <span className="text-primary">Iwan ang kaba, E-Park Mo na.</span>
            </h1>
            <p className="text-lg text-gray-600 sm:text-xl">
              The Philippines' first P2P marketplace for secured, shaded, and CCTV-monitored parking.
            </p>
            
            <div className="flex flex-col gap-4 sm:flex-row pt-2">
              <Link to="/driver/search">
                <Button size="lg" className="w-full sm:w-auto h-14 text-base">
                  <Search className="mr-2 h-5 w-5" /> Find a Slot Now
                </Button>
              </Link>
              <Link to="/host">
                <Button size="lg" variant="outline" className="w-full sm:w-auto h-14 text-base">
                  <CarFront className="mr-2 h-5 w-5" /> Rent Out My Driveway
                </Button>
              </Link>
            </div>
            
            <div className="flex items-center gap-4 text-sm text-gray-500 pt-4">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <img
                    key={i}
                    className="inline-block h-8 w-8 rounded-full ring-2 ring-white object-cover"
                    src={`https://i.pravatar.cc/150?img=${i + 10}`}
                    alt="User"
                  />
                ))}
              </div>
              <p>Join 10,000+ happy Filipinos safely parking today.</p>
            </div>
          </div>
          
          <div className="relative">
            {/* Real-time Dashboard Preview Mockup */}
            <div className="relative mx-auto w-full max-w-lg rounded-2xl border border-gray-200 bg-white shadow-2xl overflow-hidden aspect-[4/3] lg:aspect-auto lg:h-[600px]">
              <div className="absolute inset-0 bg-gray-100">
                {/* Simulated Map Background */}
                <div className="absolute inset-0" style={{
                  backgroundImage: 'radial-gradient(#d1d5db 1px, transparent 1px)',
                  backgroundSize: '20px 20px',
                  opacity: 0.5
                }}/>
                <img src="https://picsum.photos/seed/makatimap/800/600?blur=1" alt="Map" className="w-full h-full object-cover opacity-30 mix-blend-multiply" referrerPolicy="no-referrer" />
                
                {/* Floating Search Bar */}
                <div className="absolute top-4 left-4 right-4 bg-white rounded-xl shadow-lg p-2 flex gap-2">
                   <Input icon={MapPin} placeholder="Where are you going?" className="h-10 border-none shadow-none focus-visible:ring-0" />
                   <Button size="sm" className="h-10 px-4">Search</Button>
                </div>
                
                {/* Map Markers */}
                <div className="absolute top-1/3 left-1/4">
                  <div className="relative flex h-8 items-center justify-center rounded-full bg-success px-3 text-sm font-bold text-white shadow hover:scale-105 transition-transform cursor-pointer">
                    ₱50/hr
                    <div className="absolute -bottom-1 left-1/2 h-2 w-2 -translate-x-1/2 rotate-45 bg-success"></div>
                  </div>
                  <div className="absolute -inset-2 rounded-full border border-success/30 animate-ping"></div>
                </div>
                
                <div className="absolute bottom-1/3 right-1/4 animate-bounce">
                  <div className="relative flex h-8 items-center justify-center rounded-full bg-success px-3 text-sm font-bold text-white shadow hover:scale-105 transition-transform cursor-pointer">
                    ₱65/hr
                    <div className="absolute -bottom-1 left-1/2 h-2 w-2 -translate-x-1/2 rotate-45 bg-success"></div>
                  </div>
                </div>

                <div className="absolute top-1/2 right-1/3">
                  <div className="relative flex h-8 items-center justify-center rounded-full bg-danger px-3 text-sm font-bold text-white shadow opacity-80 cursor-not-allowed">
                    Full
                    <div className="absolute -bottom-1 left-1/2 h-2 w-2 -translate-x-1/2 rotate-45 bg-danger"></div>
                  </div>
                </div>

                {/* Bottom Sheet Mockup */}
                <div className="absolute bottom-0 left-0 right-0 bg-white rounded-t-2xl shadow-[0_-10px_40px_rgba(0,0,0,0.1)] border-t border-gray-100 p-4">
                  <div className="w-12 h-1 bg-gray-200 rounded-full mx-auto mb-4" />
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-bold text-gray-900">BGC High Street (Near)</h4>
                      <div className="flex gap-2 mt-1 hidden sm:flex">
                         <Badge variant="outline" className="text-[10px] bg-gray-50">Lilim</Badge>
                         <Badge variant="outline" className="text-[10px] bg-gray-50">CCTV</Badge>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-primary">₱65<span className="text-sm font-normal text-gray-500"> / hr</span></p>
                      <p className="text-xs text-gray-500">2 slots open</p>
                    </div>
                  </div>
                  <Button className="w-full mt-4 h-12">Book Now</Button>
                </div>
              </div>
            </div>
            
            {/* Floating Badges */}
            <div className="absolute -right-4 top-1/4 hidden lg:block translate-x-4 space-y-4">
               <div className="flex items-center gap-3 rounded-xl bg-white p-4 shadow-xl border border-gray-100 animate-in slide-in-from-right-8 duration-700 fade-in zoom-in-95">
                 <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 text-primary">
                    <ShieldCheck size={20} />
                 </div>
                 <div>
                   <p className="text-xs text-gray-500 font-medium">Verified Host</p>
                   <p className="text-sm font-bold">KYC Checked</p>
                 </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Grid */}
      <section className="px-4 sm:px-6 lg:px-8 bg-white py-20 border-y border-gray-100 w-screen relative left-1/2 -ml-[50vw]">
        <div className="mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Choose the right slot for your needs
            </h2>
            <p className="mt-4 text-lg text-gray-600">From affordable open spaces to fully secured private garages.</p>
          </div>
          
          <div className="grid gap-8 md:grid-cols-3">
            <Card className="flex flex-col h-full hover:shadow-lg transition-shadow border-gray-200">
              <CardHeader>
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-gray-100 text-gray-700">
                  <MapPin size={24} />
                </div>
                <CardTitle>Base Tier</CardTitle>
                <p className="text-sm font-medium text-gray-500 mt-1">Open Space</p>
              </CardHeader>
              <CardContent className="flex-1">
                <p className="text-gray-600 mb-6">Affordable standard parking on open lots or unshaded driveways. Perfect for quick errands.</p>
                <ul className="space-y-2 flex-1 flex flex-col justify-end">
                  <li className="flex items-center gap-2 text-sm text-gray-700"><CheckCircle size={16} className="text-success" /> Guaranteed space</li>
                  <li className="flex items-center gap-2 text-sm text-gray-700"><CheckCircle size={16} className="text-success" /> Geofence check-in</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="flex flex-col h-full border-primary/20 shadow-primary/5 hover:shadow-xl hover:shadow-primary/10 transition-shadow relative overflow-hidden">
              <div className="absolute top-0 right-0 bg-primary text-white text-xs font-bold px-3 py-1 rounded-bl-lg">Most Popular</div>
              <CardHeader>
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-blue-50 text-primary">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 17v1c0 .5-.5 1-1 1H3c-.5 0-1-.5-1-1v-1"/><path d="M4 14a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2"/><path d="M12 12V4"/><path d="M12 4 8 8"/><path d="M12 4l4 4"/></svg>
                </div>
                <CardTitle>Premium</CardTitle>
                <p className="text-sm font-medium text-primary mt-1">Lilim (Shade)</p>
              </CardHeader>
              <CardContent className="flex-1">
                <p className="text-gray-600 mb-6">Protection from the Philippine sun and rain. Covered carports or indoor spaces.</p>
                <ul className="space-y-2 flex-1 flex flex-col justify-end">
                  <li className="flex items-center gap-2 text-sm text-gray-700"><CheckCircle size={16} className="text-success" /> Guaranteed space</li>
                  <li className="flex items-center gap-2 text-sm text-gray-700"><CheckCircle size={16} className="text-success" /> Weather protection</li>
                  <li className="flex items-center gap-2 text-sm text-gray-700"><CheckCircle size={16} className="text-success" /> Roofed area</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="flex flex-col h-full hover:shadow-lg transition-shadow border-gray-200">
              <CardHeader>
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-orange-50 text-orange-600">
                  <Video size={24} />
                </div>
                <CardTitle>Elite</CardTitle>
                <p className="text-sm font-medium text-orange-600 mt-1">Secured+</p>
              </CardHeader>
              <CardContent className="flex-1">
                <p className="text-gray-600 mb-6">Maximum peace of mind. Private gated garages with CCTV monitoring and 24/7 access.</p>
                <ul className="space-y-2 flex-1 flex flex-col justify-end">
                  <li className="flex items-center gap-2 text-sm text-gray-700"><CheckCircle size={16} className="text-success" /> Guaranteed space & Shade</li>
                  <li className="flex items-center gap-2 text-sm text-gray-700"><CheckCircle size={16} className="text-success" /> CCTV monitoring</li>
                  <li className="flex items-center gap-2 text-sm text-gray-700"><CheckCircle size={16} className="text-success" /> 24/7 Gate access</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="px-4 sm:px-6 lg:px-8 py-10">
         <div className="text-center mb-12">
            <h2 className="font-display text-3xl font-bold tracking-tight text-gray-900">
              How E-Park Mo Works
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="flex flex-col items-center text-center">
               <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 text-primary font-display text-2xl font-bold mb-4">1</div>
               <h3 className="text-xl font-bold mb-2">Find a Slot</h3>
               <p className="text-gray-600">Search the map, filter by Shade or CCTV, and book instantly. Pay securely via GCash or Card.</p>
            </div>
            <div className="flex flex-col items-center text-center">
               <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 text-primary font-display text-2xl font-bold mb-4">2</div>
               <h3 className="text-xl font-bold mb-2">Park & Check-in</h3>
               <p className="text-gray-600">Arrive at the destination and automatically check in via Google Maps geofence or QR scan.</p>
            </div>
            <div className="flex flex-col items-center text-center">
               <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 text-primary font-display text-2xl font-bold mb-4">3</div>
               <h3 className="text-xl font-bold mb-2">Leave Seamlessly</h3>
               <p className="text-gray-600">Enjoy per-hour billing with a 15-minute grace period for Philippine traffic.</p>
            </div>
          </div>
      </section>

    </div>
  );
}
