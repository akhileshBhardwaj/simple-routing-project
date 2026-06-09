import React from "react";

const Footer = () => {
  return (
    <footer className="bg-slate-950 text-slate-300">
      <div className="max-w-7xl mx-auto px-5 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <h2 className="text-2xl font-bold text-white">
              Tour <span className="text-emerald-500">&</span> Travel
            </h2>

            <p className="mt-4 text-sm leading-7 text-slate-400">
              Explore the world's most beautiful destinations with unforgettable
              travel experiences and personalized tour packages.
            </p>

            <div className="flex gap-3 mt-6">
              <div className="h-10 w-10 rounded-full bg-slate-800 flex items-center justify-center cursor-pointer hover:bg-emerald-500 transition">
                F
              </div>

              <div className="h-10 w-10 rounded-full bg-slate-800 flex items-center justify-center cursor-pointer hover:bg-emerald-500 transition">
                I
              </div>

              <div className="h-10 w-10 rounded-full bg-slate-800 flex items-center justify-center cursor-pointer hover:bg-emerald-500 transition">
                X
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-5">
              Quick Links
            </h3>

            <ul className="space-y-3">
              <li className="hover:text-emerald-500 cursor-pointer transition">
                Home
              </li>
              <li className="hover:text-emerald-500 cursor-pointer transition">
                Destinations
              </li>
              <li className="hover:text-emerald-500 cursor-pointer transition">
                Tours
              </li>
              <li className="hover:text-emerald-500 cursor-pointer transition">
                About Us
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-5">Services</h3>

            <ul className="space-y-3">
              <li>Flight Booking</li>
              <li>Hotel Reservation</li>
              <li>Tour Packages</li>
              <li>Travel Guide</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-5">Contact</h3>

            <div className="space-y-4 text-sm">
              <p>📍 Prayagraj, Uttar Pradesh</p>
              <p>📞 +91 98765 43210</p>
              <p>✉️ contact@tourtravel.com</p>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-slate-800 mt-12 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-slate-500 text-center">
            © 2026 Tour & Travel. All rights reserved.
          </p>

          <div className="flex gap-6 text-sm">
            <a href="#" className="hover:text-emerald-500 transition">
              Privacy Policy
            </a>

            <a href="#" className="hover:text-emerald-500 transition">
              Terms & Conditions
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
