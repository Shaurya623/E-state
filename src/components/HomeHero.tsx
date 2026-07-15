/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Search, MapPin, Building, CirclePercent, ArrowRight, Compass } from "lucide-react";
import { CMSConfig } from "../types";

interface HomeHeroProps {
  cms: CMSConfig;
  onSearch: (filters: { type: "buy" | "rent"; city: string; propertyType: string }) => void;
  t: (key: string) => string;
}

export default function HomeHero({ cms, onSearch, t }: HomeHeroProps) {
  const [searchType, setSearchType] = React.useState<"buy" | "rent">("buy");
  const [city, setCity] = React.useState("");
  const [propType, setPropType] = React.useState("");

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch({ type: searchType, city, propertyType: propType });
  };

  return (
    <div className="relative bg-[#0F172A] overflow-hidden text-white pt-10 pb-16 border-b border-slate-800 transition-colors duration-300">
      {/* Background Graphic Decoration */}
      <div className="absolute inset-0 z-0 opacity-15 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-500 via-[#0F172A] to-slate-950" />
      <div className="absolute top-16 left-10 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-6 right-20 w-80 h-80 bg-amber-500/5 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">


        {/* Hero Title & Subtitle */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-8">
          <h1 className="font-sans text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight text-white">
            {cms.heroTitle.includes("Perfect Space") || cms.heroTitle.includes("Space") ? (
              <span>{cms.heroTitle.replace("Perfect Space", "").replace("Space", "")} <span className="text-[#F59E0B]">Perfect Space</span></span>
            ) : (
              cms.heroTitle
            )}
          </h1>
          <p className="text-slate-300 text-xs sm:text-sm max-w-2xl mx-auto font-medium opacity-90">
            {cms.heroSubtitle}
          </p>
        </div>

        {/* Search Bar Container Card - High Density White/Dark Card */}
        <div className="max-w-4xl mx-auto bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 sm:p-5 shadow-2xl text-slate-900 dark:text-white">
          {/* Tabs */}
          <div className="flex bg-slate-100 dark:bg-slate-800/80 p-1 rounded-lg w-max mb-4">
            <button
              type="button"
              onClick={() => setSearchType("buy")}
              className={`flex items-center gap-1.5 px-4 py-1.5 text-xs font-bold rounded-md transition-all cursor-pointer ${
                searchType === "buy"
                  ? "bg-[#0F172A] text-white dark:bg-blue-600 shadow-sm"
                  : "text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white"
              }`}
            >
              <Compass className="w-3.5 h-3.5" />
              <span>{t("buy")}</span>
            </button>
            <button
              type="button"
              onClick={() => setSearchType("rent")}
              className={`flex items-center gap-1.5 px-4 py-1.5 text-xs font-bold rounded-md transition-all cursor-pointer ${
                searchType === "rent"
                  ? "bg-[#0F172A] text-white dark:bg-blue-600 shadow-sm"
                  : "text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white"
              }`}
            >
              <Building className="w-3.5 h-3.5" />
              <span>{t("rent")}</span>
            </button>
          </div>

          {/* Search Fields Form */}
          <form onSubmit={handleSearchSubmit} className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
            {/* City Field */}
            <div>
              <label className="block text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-1.5 flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-[#3B82F6]" />
                <span>{t("city")}</span>
              </label>
              <select
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-2 text-xs text-slate-800 dark:text-white focus:outline-none focus:ring-1 focus:ring-blue-500 cursor-pointer"
              >
                <option value="">{t("selAllCities")}</option>
                <option value="Mumbai">Mumbai</option>
                <option value="Delhi">Delhi</option>
                <option value="Gurgaon">Gurgaon / NCR</option>
                <option value="Pune">Pune</option>
                <option value="Bangalore">Bangalore</option>
              </select>
            </div>

            {/* Property Type */}
            <div>
              <label className="block text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-1.5 flex items-center gap-1">
                <Building className="w-3.5 h-3.5 text-[#3B82F6]" />
                <span>{t("propType")}</span>
              </label>
              <select
                value={propType}
                onChange={(e) => setPropType(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-2 text-xs text-slate-800 dark:text-white focus:outline-none focus:ring-1 focus:ring-blue-500 cursor-pointer"
              >
                <option value="">{t("selAllTypes")}</option>
                <option value="apartment">Apartment / Flats</option>
                <option value="house">Modern House</option>
                <option value="villa">Luxury Villa</option>
                <option value="commercial">Commercial Space</option>
              </select>
            </div>

            {/* Decorative Static Quick-tip info */}
            <div className="hidden md:block">
              <label className="block text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-1.5">
                <span>Verified Listings</span>
              </label>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-normal mb-1">
                100% RERA verified ownership logs and active clearances.
              </p>
            </div>

            {/* Action Trigger */}
            <button
              type="submit"
              className="w-full bg-[#3B82F6] hover:bg-blue-600 text-white font-bold text-xs px-6 py-2 rounded-lg flex items-center justify-center gap-1.5 transition-all cursor-pointer shadow-md hover:shadow-lg h-[36px]"
            >
              <Search className="w-3.5 h-3.5" />
              <span>{t("search")}</span>
            </button>
          </form>

          {/* Trending Locations under Search Bar */}
          <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-wrap gap-2 items-center">
            <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 dark:text-slate-500">Trending:</span>
            <button type="button" onClick={() => setCity("Gurgaon")} className="text-xs text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 underline cursor-pointer">Gurugram Sector 45</button>
            <span className="text-slate-300 dark:text-slate-700 text-xs">|</span>
            <button type="button" onClick={() => setCity("Mumbai")} className="text-xs text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 underline cursor-pointer">Mumbai BKC</button>
            <span className="text-slate-300 dark:text-slate-700 text-xs">|</span>
            <button type="button" onClick={() => setCity("Bangalore")} className="text-xs text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 underline cursor-pointer">Bangalore Whitefield</button>
          </div>
        </div>

        {/* Quick Bento Stats / Features list */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto mt-10 text-center border-t border-slate-800/60 pt-6">
          <div>
            <span className="font-sans text-xl sm:text-2xl font-extrabold text-[#3B82F6]">12,000+</span>
            <p className="text-[10px] text-slate-400 uppercase tracking-wider mt-0.5">Verified properties</p>
          </div>
          <div>
            <span className="font-sans text-xl sm:text-2xl font-extrabold text-[#3B82F6]">99.8%</span>
            <p className="text-[10px] text-slate-400 uppercase tracking-wider mt-0.5">Customer satisfaction</p>
          </div>
          <div>
            <span className="font-sans text-xl sm:text-2xl font-extrabold text-[#3B82F6]">480+</span>
            <p className="text-[10px] text-slate-400 uppercase tracking-wider mt-0.5">Certified active agents</p>
          </div>
          <div>
            <span className="font-sans text-xl sm:text-2xl font-extrabold text-[#3B82F6]">Rs. 0</span>
            <p className="text-[10px] text-slate-400 uppercase tracking-wider mt-0.5">Brokerage fee listings</p>
          </div>
        </div>
      </div>
    </div>
  );
}
