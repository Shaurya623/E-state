/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { X, ArrowRightLeft, Sparkles, Building, Trash2 } from "lucide-react";
import { Property } from "../types";

interface CompareDrawerProps {
  comparedProperties: Property[];
  onRemove: (property: Property) => void;
  onClear: () => void;
  onSelect: (property: Property) => void;
}

export default function CompareDrawer({
  comparedProperties,
  onRemove,
  onClear,
  onSelect,
}: CompareDrawerProps) {
  const [isExpanded, setIsExpanded] = React.useState(false);

  if (comparedProperties.length === 0) return null;

  const formatPrice = (price: number, type: "buy" | "rent") => {
    if (type === "rent") return `Rs. ${price.toLocaleString()}/mo`;
    if (price >= 10000000) return `Rs. ${(price / 10000000).toFixed(2)} Cr`;
    return `Rs. ${(price / 100000).toFixed(2)} Lakh`;
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 z-30 bg-white dark:bg-slate-950 border-t-2 border-amber-500 shadow-2xl transition-all duration-300">
      {/* Drawer Header Toggle Bar */}
      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center bg-slate-900 text-white">
        <div className="flex items-center gap-2">
          <div className="p-1.5 bg-amber-500 rounded-lg text-slate-950">
            <ArrowRightLeft className="w-4 h-4" />
          </div>
          <span className="text-sm font-bold">
            Property Compare Pool ({comparedProperties.length}/3 selected)
          </span>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="text-xs bg-slate-800 hover:bg-slate-700 font-semibold px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
          >
            {isExpanded ? "Hide Comparison Table" : "Show Full Specification Table"}
          </button>
          <button
            onClick={onClear}
            className="text-xs text-rose-400 hover:text-rose-300 font-semibold flex items-center gap-1 cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Clear All</span>
          </button>
        </div>
      </div>

      {/* Quick horizontal preview of items when collapsed */}
      {!isExpanded && (
        <div className="max-w-7xl mx-auto px-4 py-4 grid grid-cols-1 sm:grid-cols-3 gap-4 bg-slate-50 dark:bg-slate-900/60">
          {comparedProperties.map((p) => (
            <div
              key={p.id}
              className="flex items-center justify-between p-2 bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700/80"
            >
              <div className="flex items-center gap-3">
                <img
                  src={p.images[0]}
                  alt={p.title}
                  className="w-10 h-10 object-cover rounded-lg"
                />
                <div className="text-xs">
                  <h5 className="font-bold text-slate-800 dark:text-white line-clamp-1">{p.title}</h5>
                  <p className="text-amber-600 dark:text-amber-400 font-semibold">{formatPrice(p.price, p.type)}</p>
                </div>
              </div>
              <button
                onClick={() => onRemove(p)}
                className="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Fully Expanded detailed comparison spreadsheet */}
      {isExpanded && (
        <div className="max-w-7xl mx-auto px-4 py-6 overflow-x-auto bg-slate-50 dark:bg-slate-900 max-h-[400px]">
          <table className="w-full text-sm text-slate-700 dark:text-slate-200 border-collapse">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800">
                <th className="text-left py-3 px-4 font-bold text-slate-400 w-[200px]">Specification</th>
                {comparedProperties.map((p) => (
                  <th key={p.id} className="text-left py-3 px-4 font-bold relative min-w-[200px]">
                    <div className="flex items-start justify-between gap-2">
                      <div className="cursor-pointer" onClick={() => onSelect(p)}>
                        <h5 className="text-slate-900 dark:text-white font-bold hover:underline line-clamp-1">{p.title}</h5>
                        <p className="text-blue-600 dark:text-blue-400 text-xs font-bold">{formatPrice(p.price, p.type)}</p>
                      </div>
                      <button
                        onClick={() => onRemove(p)}
                        className="p-1 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-500 hover:text-rose-500 cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {/* Row: Location */}
              <tr className="border-b border-slate-100 dark:border-slate-800/40 hover:bg-slate-100/40 dark:hover:bg-slate-800/20">
                <td className="py-2.5 px-4 font-semibold text-slate-500">Location / City</td>
                {comparedProperties.map((p) => (
                  <td key={p.id} className="py-2.5 px-4 font-medium">{p.city}</td>
                ))}
              </tr>
              {/* Row: BHK layout */}
              <tr className="border-b border-slate-100 dark:border-slate-800/40 hover:bg-slate-100/40 dark:hover:bg-slate-800/20">
                <td className="py-2.5 px-4 font-semibold text-slate-500">BHK Layout</td>
                {comparedProperties.map((p) => (
                  <td key={p.id} className="py-2.5 px-4 font-medium">{p.bedrooms ? `${p.bedrooms} BHK` : "Commercial N/A"}</td>
                ))}
              </tr>
              {/* Row: Baths */}
              <tr className="border-b border-slate-100 dark:border-slate-800/40 hover:bg-slate-100/40 dark:hover:bg-slate-800/20">
                <td className="py-2.5 px-4 font-semibold text-slate-500">Bathrooms</td>
                {comparedProperties.map((p) => (
                  <td key={p.id} className="py-2.5 px-4 font-medium">{p.bathrooms} Bathrooms</td>
                ))}
              </tr>
              {/* Row: Sqft Area */}
              <tr className="border-b border-slate-100 dark:border-slate-800/40 hover:bg-slate-100/40 dark:hover:bg-slate-800/20">
                <td className="py-2.5 px-4 font-semibold text-slate-500">Total Built-up Area</td>
                {comparedProperties.map((p) => (
                  <td key={p.id} className="py-2.5 px-4 font-medium">{p.area} sqft</td>
                ))}
              </tr>
              {/* Row: Furnishing */}
              <tr className="border-b border-slate-100 dark:border-slate-800/40 hover:bg-slate-100/40 dark:hover:bg-slate-800/20">
                <td className="py-2.5 px-4 font-semibold text-slate-500">Furnishing State</td>
                {comparedProperties.map((p) => (
                  <td key={p.id} className="py-2.5 px-4 font-medium capitalize">{p.furnished}</td>
                ))}
              </tr>
              {/* Row: Property Category */}
              <tr className="border-b border-slate-100 dark:border-slate-800/40 hover:bg-slate-100/40 dark:hover:bg-slate-800/20">
                <td className="py-2.5 px-4 font-semibold text-slate-500">Property Type</td>
                {comparedProperties.map((p) => (
                  <td key={p.id} className="py-2.5 px-4 font-medium capitalize">{p.propertyType}</td>
                ))}
              </tr>
              {/* Row: Simulated Loan Estimations */}
              <tr className="hover:bg-slate-100/40 dark:hover:bg-slate-800/20">
                <td className="py-2.5 px-4 font-semibold text-slate-500 flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                  <span>Est. EMI / Mo</span>
                </td>
                {comparedProperties.map((p) => {
                  // Standard EMI calculations: 80% loan, 8.5% interest, 20 years
                  const loan = p.price * 0.8;
                  const r = 8.5 / 12 / 100;
                  const n = 20 * 12;
                  const emi = p.type === "rent" ? p.price : (loan * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
                  return (
                    <td key={p.id} className="py-2.5 px-4 font-extrabold text-blue-600 dark:text-blue-400">
                      Rs. {Math.round(emi).toLocaleString()}
                      {p.type === "rent" ? "" : " (Loan)"}
                    </td>
                  );
                })}
              </tr>
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
