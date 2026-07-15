/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Calculator, Landmark, ShieldCheck, DollarSign, Wallet, Percent, Calendar } from "lucide-react";
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip, Legend } from "recharts";

interface MortgageCalculatorProps {
  initialPrice: number;
}

export default function MortgageCalculator({ initialPrice }: MortgageCalculatorProps) {
  const [price, setPrice] = React.useState(initialPrice || 10000000);
  const [downPaymentPercent, setDownPaymentPercent] = React.useState(20);
  const [interestRate, setInterestRate] = React.useState(8.5);
  const [tenureYears, setTenureYears] = React.useState(20);

  // Calculations
  const downPaymentAmount = (price * downPaymentPercent) / 100;
  const loanAmount = price - downPaymentAmount;

  const getMonthlyEMI = () => {
    const monthlyRate = interestRate / 12 / 100;
    const totalMonths = tenureYears * 12;
    if (monthlyRate === 0) return loanAmount / totalMonths;

    const emi = (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, totalMonths)) / 
                (Math.pow(1 + monthlyRate, totalMonths) - 1);
    return isNaN(emi) ? 0 : emi;
  };

  const monthlyEMI = getMonthlyEMI();
  const totalMonthsCount = tenureYears * 12;
  const totalRepayment = monthlyEMI * totalMonthsCount;
  const totalInterestPayable = Math.max(0, totalRepayment - loanAmount);

  // Data for Recharts Pie Chart
  const chartData = [
    { name: "Principal Loan Amount", value: Math.round(loanAmount), color: "#3B82F6" },
    { name: "Total Interest Payable", value: Math.round(totalInterestPayable), color: "#F59E0B" },
  ];

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 rounded-2xl p-6 shadow-sm">
      <div className="flex items-center gap-2 mb-6 pb-4 border-b border-slate-100 dark:border-slate-800">
        <div className="p-2 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-lg">
          <Calculator className="w-5 h-5" />
        </div>
        <div>
          <h3 className="font-display font-bold text-slate-900 dark:text-white text-base">Interactive Mortgage Planner</h3>
          <p className="text-xs text-slate-500">Calculate home loan EMIs and interest amortization breakdowns</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Input sliders */}
        <div className="space-y-5">
          {/* Property Price */}
          <div>
            <div className="flex justify-between text-xs font-semibold mb-1">
              <span className="text-slate-600 dark:text-slate-300">Property Evaluation Cost</span>
              <span className="text-blue-600 dark:text-blue-400 font-bold">Rs. {price.toLocaleString()}</span>
            </div>
            <input
              type="range"
              min={1000000}
              max={100000000}
              step={500000}
              value={price}
              onChange={(e) => setPrice(Number(e.target.value))}
              className="w-full accent-blue-600"
            />
          </div>

          {/* Down Payment % */}
          <div>
            <div className="flex justify-between text-xs font-semibold mb-1">
              <span className="text-slate-600 dark:text-slate-300">Down Payment Percentage</span>
              <span className="text-blue-600 dark:text-blue-400 font-bold">{downPaymentPercent}% (Rs. {downPaymentAmount.toLocaleString()})</span>
            </div>
            <input
              type="range"
              min={10}
              max={90}
              step={5}
              value={downPaymentPercent}
              onChange={(e) => setDownPaymentPercent(Number(e.target.value))}
              className="w-full accent-blue-600"
            />
          </div>

          {/* Interest Rate */}
          <div>
            <div className="flex justify-between text-xs font-semibold mb-1">
              <span className="text-slate-600 dark:text-slate-300">Annual Interest Rate</span>
              <span className="text-blue-600 dark:text-blue-400 font-bold">{interestRate}%</span>
            </div>
            <input
              type="range"
              min={5}
              max={15}
              step={0.1}
              value={interestRate}
              onChange={(e) => setInterestRate(Number(e.target.value))}
              className="w-full accent-blue-600"
            />
          </div>

          {/* Tenure (years) */}
          <div>
            <div className="flex justify-between text-xs font-semibold mb-1">
              <span className="text-slate-600 dark:text-slate-300">Loan Repayment Tenure</span>
              <span className="text-blue-600 dark:text-blue-400 font-bold">{tenureYears} Years</span>
            </div>
            <input
              type="range"
              min={5}
              max={30}
              step={1}
              value={tenureYears}
              onChange={(e) => setTenureYears(Number(e.target.value))}
              className="w-full accent-blue-600"
            />
          </div>
        </div>

        {/* Calculations display & Pie chart */}
        <div className="flex flex-col justify-between bg-slate-50 dark:bg-slate-950/40 rounded-xl p-4 border border-slate-100 dark:border-slate-800">
          <div className="grid grid-cols-2 gap-4 text-center pb-4 border-b border-slate-200 dark:border-slate-800">
            <div className="p-2 bg-white dark:bg-slate-900 rounded-lg shadow-xs">
              <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400">Monthly EMI</span>
              <p className="text-lg font-extrabold text-blue-600 dark:text-blue-400 mt-1">
                Rs. {Math.round(monthlyEMI).toLocaleString()}
              </p>
            </div>
            <div className="p-2 bg-white dark:bg-slate-900 rounded-lg shadow-xs">
              <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400">Down Payment</span>
              <p className="text-lg font-extrabold text-slate-700 dark:text-slate-200 mt-1">
                Rs. {Math.round(downPaymentAmount).toLocaleString()}
              </p>
            </div>
          </div>

          {/* Recharts Graphical Distribution */}
          <div className="h-44 w-full mt-2">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  innerRadius={45}
                  outerRadius={65}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value: any) => `Rs. ${Number(value).toLocaleString()}`} />
                <Legend iconSize={8} wrapperStyle={{ fontSize: 10, fontFamily: "Inter" }} />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="text-[10px] text-slate-400 text-center leading-normal mt-2">
            *This is an approximate loan estimate. Real EMIs vary based on selected banks, processing fees, and credit eligibility scores.
          </div>
        </div>
      </div>
    </div>
  );
}
