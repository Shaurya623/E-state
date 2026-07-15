/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Landmark, Mail, Phone, MapPin, Shield, CheckCircle } from "lucide-react";

interface FooterProps {
  t: (key: string) => string;
}

export default function Footer({ t }: FooterProps) {
  const [email, setEmail] = React.useState("");
  const [subscribed, setSubscribed] = React.useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  return (
    <footer className="bg-slate-900 text-slate-300 dark:bg-slate-950 border-t border-slate-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo Column */}
          <div className="md:col-span-1 space-y-4">
            <div className="flex items-center gap-2 text-white font-display text-xl font-bold">
              <div className="p-1.5 bg-blue-500 rounded-lg">
                <Landmark className="w-5 h-5 text-white" />
              </div>
              <span>
                Shaurya <span className="text-blue-400">Estates</span>
              </span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              India's premium tech-enabled real estate platform. Offering secure buying, renting, and listing services with advanced AI insights and virtual tours.
            </p>
            <div className="flex items-center gap-2 text-xs text-blue-400 bg-blue-900/30 border border-blue-800 rounded-lg px-2.5 py-1 w-max">
              <Shield className="w-3.5 h-3.5" />
              <span>RERA Registered: PR/MUM/993822</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
              {t("footQuickLinks")}
            </h3>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><span className="hover:text-white cursor-pointer transition-colors">Residential Apartments</span></li>
              <li><span className="hover:text-white cursor-pointer transition-colors">Premium Duplex Villas</span></li>
              <li><span className="hover:text-white cursor-pointer transition-colors">Commercial Startup Plots</span></li>
              <li><span className="hover:text-white cursor-pointer transition-colors">Rented Office Spaces</span></li>
              <li><span className="hover:text-white cursor-pointer transition-colors">RERA Compliance Directory</span></li>
            </ul>
          </div>

          {/* Contact Information */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
              {t("footContact")}
            </h3>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                <span>Level 5, Shaurya Heights, BKC Commercial Hub, Mumbai, India - 400051</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-blue-400 shrink-0" />
                <span>+91 99999 88888 / +91 22 8374 8329</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-blue-400 shrink-0" />
                <span>support@shauryaestates.com</span>
              </li>
            </ul>
          </div>

          {/* Newsletter Column */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
              {t("footSubscribe")}
            </h3>
            <p className="text-sm text-slate-400 mb-4">
              Get notified first about newly launched luxury villas and exclusive zero-brokerage deals.
            </p>
            <form onSubmit={handleSubscribe} className="space-y-2">
              <div className="flex">
                <input
                  type="email"
                  required
                  placeholder="name@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-slate-800 border border-slate-700 text-white rounded-l-lg px-3 py-2 text-sm w-full focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
                <button
                  type="submit"
                  className="bg-blue-600 hover:bg-blue-700 text-white font-medium text-sm px-4 rounded-r-lg transition-colors cursor-pointer"
                >
                  Join
                </button>
              </div>
              {subscribed && (
                <div className="flex items-center gap-1 text-xs text-emerald-400 bg-emerald-950/30 border border-emerald-900 rounded-lg px-2 py-1">
                  <CheckCircle className="w-3.5 h-3.5" />
                  <span>Thank you for joining Shaurya Estates Newsletter!</span>
                </div>
              )}
            </form>
          </div>
        </div>

        {/* Bottom copyright and disclosures */}
        <div className="border-t border-slate-800 mt-12 pt-8 text-center text-xs text-slate-500 flex flex-col md:flex-row justify-between items-center gap-4">
          <span>&copy; {new Date().getFullYear()} Shaurya Estates Pvt Ltd. All rights reserved.</span>
          <div className="flex gap-4">
            <span className="hover:underline cursor-pointer">Terms of Service</span>
            <span className="hover:underline cursor-pointer">Privacy Policy</span>
            <span className="hover:underline cursor-pointer">RERA Disclaimers</span>
            <span className="hover:underline cursor-pointer">Cookie Settings</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
