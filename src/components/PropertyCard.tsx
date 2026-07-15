/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Heart, Building, Eye, Calendar, ArrowRightLeft, ShieldCheck, Check } from "lucide-react";
import { Property } from "../types";

interface PropertyCardProps {
  key?: any;
  property: Property;
  isSaved: boolean;
  onToggleSave: (id: string) => void | Promise<void>;
  onSelect: (property: Property) => void;
  onToggleCompare: (property: Property) => void;
  isCompared: boolean;
  t: (key: string) => string;
}

export default function PropertyCard({
  property,
  isSaved,
  onToggleSave,
  onSelect,
  onToggleCompare,
  isCompared,
  t,
}: PropertyCardProps) {
  // Format price in Lakhs/Crores for Indian Real Estate
  const formatPrice = (price: number, type: "buy" | "rent") => {
    if (type === "rent") {
      return `Rs. ${price.toLocaleString()}/mo`;
    }
    if (price >= 10000000) {
      return `Rs. ${(price / 10000000).toFixed(2)} Cr`;
    }
    return `Rs. ${(price / 100000).toFixed(2)} Lakh`;
  };

  return (
    <div className="group bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 flex flex-col relative h-full">
      {/* Save Property Floating Button */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          onToggleSave(property.id);
        }}
        className="absolute top-3 right-3 z-10 p-1.5 rounded-md bg-white/95 hover:bg-white dark:bg-slate-900/95 dark:hover:bg-slate-800 text-slate-500 hover:text-red-500 shadow-sm transition-colors cursor-pointer"
        title="Bookmark property"
      >
        <Heart className={`w-3.5 h-3.5 transition-all ${isSaved ? "fill-red-500 text-red-500 scale-110" : ""}`} />
      </button>

      {/* Property Tag Floating */}
      <span className="absolute top-3 left-3 z-10 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider rounded bg-[#3B82F6] text-white shadow-sm">
        {property.type === "buy" ? "For Sale" : "For Rent"}
      </span>

      {/* Property Hero Image */}
      <div className="relative h-40 overflow-hidden bg-slate-100 dark:bg-slate-800 cursor-pointer" onClick={() => onSelect(property)}>
        <img
          src={property.images[0]}
          alt={property.title}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-3">
          <span className="text-white text-[10px] font-bold flex items-center gap-1">
            <Eye className="w-3 h-3" /> View Specifications
          </span>
        </div>
      </div>

      {/* Property Content */}
      <div className="p-3.5 flex-1 flex flex-col justify-between">
        <div className="space-y-1.5">
          {/* Rating/Location */}
          <div className="flex justify-between items-center text-xs text-slate-500 dark:text-slate-400">
            <span className="font-bold text-[#3B82F6] dark:text-blue-400 uppercase tracking-wider text-[9px] bg-blue-50 dark:bg-slate-800/80 px-1.5 py-0.5 rounded flex items-center gap-1">
              <ShieldCheck className="w-3 h-3 text-[#3B82F6]" />
              RERA Verified
            </span>
            <span className="font-semibold text-[10px] text-slate-400">{property.city}</span>
          </div>

          {/* Title */}
          <h3
            onClick={() => onSelect(property)}
            className="font-sans font-bold text-slate-800 dark:text-white line-clamp-1 hover:text-[#3B82F6] dark:hover:text-blue-400 cursor-pointer text-xs sm:text-sm tracking-tight transition-colors"
          >
            {property.title}
          </h3>

          {/* Price */}
          <p className="text-sm sm:text-base font-extrabold text-[#3B82F6] dark:text-blue-400 tracking-tight">
            {formatPrice(property.price, property.type)}
          </p>

          {/* Description Snippet */}
          <p className="text-slate-500 dark:text-slate-400 text-[11px] line-clamp-2 leading-relaxed">
            {property.description}
          </p>
        </div>

        {/* Specs footer bar */}
        <div className="border-t border-slate-100 dark:border-slate-800/80 mt-3 pt-2.5 flex items-center justify-between gap-1 text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wider">
          {property.bedrooms > 0 && (
            <span>
              <strong>{property.bedrooms}</strong> BHK
            </span>
          )}
          <span>
            <strong>{property.bathrooms}</strong> Bath
          </span>
          <span>
            <strong>{property.area}</strong> sqft
          </span>
          <span className="capitalize text-[9px] bg-slate-100 dark:bg-slate-800/80 px-1.5 py-0.5 rounded text-slate-600 dark:text-slate-300">
            {property.furnished}
          </span>
        </div>

        {/* Compare / View Schedule button panel */}
        <div className="border-t border-slate-100 dark:border-slate-800/80 mt-2.5 pt-2.5 flex items-center justify-between gap-2">
          {/* Select for property compare */}
          <button
            onClick={() => onToggleCompare(property)}
            className={`flex items-center gap-1 px-2 py-1 text-[10px] font-bold rounded border cursor-pointer transition-all uppercase tracking-wider ${
              isCompared
                ? "bg-amber-50 border-amber-200 text-amber-700 dark:bg-amber-950/20 dark:border-amber-900/50 dark:text-amber-400"
                : "border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300"
            }`}
          >
            <ArrowRightLeft className="w-3 h-3" />
            <span>{isCompared ? "Compared" : "Compare"}</span>
          </button>

          {/* Detailed view request */}
          <button
            onClick={() => onSelect(property)}
            className="flex items-center gap-1 text-[10px] uppercase tracking-wider font-extrabold text-[#3B82F6] hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 cursor-pointer"
          >
            <span>{t("viewDetails")}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
