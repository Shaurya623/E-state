/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { User, Property, Booking, Payment } from "../types";
import { User as UserIcon, Heart, Calendar, CreditCard, ShieldCheck, CheckCircle, RefreshCw, Printer, AlertCircle } from "lucide-react";

interface UserDashboardProps {
  currentUser: User;
  onUpdateProfile: (name: string, phone: string) => void;
  properties: Property[];
  onSelectProperty: (property: Property) => void;
  t: (key: string) => string;
}

export default function UserDashboard({
  currentUser,
  onUpdateProfile,
  properties,
  onSelectProperty,
  t,
}: UserDashboardProps) {
  const [activeTab, setActiveTab] = React.useState<"profile" | "saved" | "bookings" | "payments">("profile");

  // Local inputs
  const [name, setName] = React.useState(currentUser.name);
  const [phone, setPhone] = React.useState(currentUser.phone || "");
  const [updateMsg, setUpdateMsg] = React.useState("");

  // Fetched database values
  const [userBookings, setUserBookings] = React.useState<Booking[]>([]);
  const [userPayments, setUserPayments] = React.useState<Payment[]>([]);
  const [loading, setLoading] = React.useState(false);

  // Active printed receipt
  const [activeReceipt, setActiveReceipt] = React.useState<Payment | null>(null);

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      const bRes = await fetch(`/api/bookings?userId=${currentUser.id}`);
      const pRes = await fetch(`/api/payments?userId=${currentUser.id}`);
      if (bRes.ok) setUserBookings(await bRes.json());
      if (pRes.ok) setUserPayments(await pRes.json());
    } catch (err) {
      console.error("Dashboard fetching failure:", err);
    } finally {
      setLoading(false);
    }
  };

  React.useEffect(() => {
    fetchDashboardData();
  }, [currentUser, activeTab]);

  const handleProfileSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateProfile(name, phone);
    setUpdateMsg("Your profile details have been saved successfully!");
    setTimeout(() => setUpdateMsg(""), 4000);
  };

  // Get saved properties list
  const savedList = properties.filter((p) => currentUser.savedProperties.includes(p.id));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 min-h-[600px]">
      <div className="flex flex-col md:flex-row gap-8">
        {/* Sidebar Tabs */}
        <div className="w-full md:w-64 shrink-0 bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-100 dark:border-slate-800 h-max space-y-2 shadow-sm">
          <div className="flex items-center gap-3 p-3 border-b border-slate-100 dark:border-slate-800 pb-4 mb-4">
            <img
              src={currentUser.image}
              alt={currentUser.name}
              className="w-12 h-12 rounded-full border border-slate-300 dark:border-slate-600 object-cover"
            />
            <div>
              <h4 className="font-display font-bold text-slate-950 dark:text-white text-sm line-clamp-1">{currentUser.name}</h4>
              <p className="text-[10px] text-slate-400 capitalize">{currentUser.role} Account</p>
            </div>
          </div>

          {[
            { id: "profile", label: "Edit Profile", icon: UserIcon },
            { id: "saved", label: `Saved Properties (${savedList.length})`, icon: Heart },
            { id: "bookings", label: `My Bookings (${userBookings.length})`, icon: Calendar },
            { id: "payments", label: `Payment History (${userPayments.length})`, icon: CreditCard },
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-xs font-semibold cursor-pointer transition-colors ${
                  activeTab === tab.id
                    ? "bg-blue-600 text-white shadow-md shadow-blue-500/10"
                    : "text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-800/40"
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Dynamic Display Area */}
        <div className="flex-1 bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 p-6 shadow-sm min-h-[400px]">
          {/* Tab 1: Profile Manager */}
          {activeTab === "profile" && (
            <div className="space-y-6">
              <div>
                <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">Profile settings</h3>
                <p className="text-xs text-slate-500">Update your client records and telephone parameters securely</p>
              </div>

              {updateMsg && (
                <div className="bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900/50 text-emerald-700 dark:text-emerald-300 p-3 rounded-xl text-xs flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-600" />
                  <span>{updateMsg}</span>
                </div>
              )}

              <form onSubmit={handleProfileSubmit} className="space-y-4 max-w-md">
                <div>
                  <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                    Registered Email Address
                  </label>
                  <input
                    type="email"
                    disabled
                    value={currentUser.email}
                    className="w-full bg-slate-100 dark:bg-slate-800 text-slate-500 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs cursor-not-allowed"
                  />
                  <p className="text-[10px] text-slate-400 mt-1">Contact administrators to alter verified email profiles.</p>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                    Display Name
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                    Telephone Number (For SMS Notifications)
                  </label>
                  <input
                    type="text"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                </div>

                <button
                  type="submit"
                  className="bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs px-5 py-2.5 rounded-xl cursor-pointer shadow-md transition-colors"
                >
                  Save Profile Settings
                </button>
              </form>
            </div>
          )}

          {/* Tab 2: Saved properties */}
          {activeTab === "saved" && (
            <div className="space-y-4">
              <div>
                <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">Bookmarked Listings</h3>
                <p className="text-xs text-slate-500">Your curated collection of premium properties</p>
              </div>

              {savedList.length === 0 ? (
                <div className="py-12 text-center text-slate-400 text-xs">
                  No properties currently saved. Browse our properties directory to bookmark listings!
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {savedList.map((p) => (
                    <div
                      key={p.id}
                      onClick={() => onSelectProperty(p)}
                      className="flex gap-4 p-3 bg-slate-50 dark:bg-slate-950/20 hover:bg-slate-100/60 dark:hover:bg-slate-800/40 rounded-xl border border-slate-100 dark:border-slate-800/80 cursor-pointer transition-colors"
                    >
                      <img
                        src={p.images[0]}
                        alt={p.title}
                        className="w-20 h-20 object-cover rounded-lg"
                      />
                      <div className="text-xs space-y-1">
                        <span className="text-[10px] uppercase font-bold text-blue-600 dark:text-blue-400">{p.city}</span>
                        <h4 className="font-bold text-slate-900 dark:text-white line-clamp-1">{p.title}</h4>
                        <p className="font-extrabold text-slate-800 dark:text-slate-200">
                          Rs. {p.price.toLocaleString()}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Tab 3: My Bookings */}
          {activeTab === "bookings" && (
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">Scheduled Visits</h3>
                  <p className="text-xs text-slate-500">Track approvals and dates for registered physical site walkthroughs</p>
                </div>
                <button
                  onClick={fetchDashboardData}
                  className="p-1.5 rounded-lg border border-slate-200 text-slate-600 hover:text-blue-600 dark:border-slate-700 cursor-pointer"
                  title="Reload Bookings"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                </button>
              </div>

              {userBookings.length === 0 ? (
                <div className="py-12 text-center text-slate-400 text-xs">
                  No site visits currently scheduled.
                </div>
              ) : (
                <div className="space-y-3">
                  {userBookings.map((b) => (
                    <div
                      key={b.id}
                      className="p-4 bg-slate-50 dark:bg-slate-950/20 border border-slate-100 dark:border-slate-800 rounded-xl flex flex-col sm:flex-row justify-between sm:items-center gap-3"
                    >
                      <div className="space-y-1.5">
                        <span className="text-[10px] font-bold text-slate-400 font-mono uppercase tracking-wide">ID: {b.id}</span>
                        <h4 className="font-bold text-xs text-slate-900 dark:text-white">{b.propertyTitle}</h4>
                        <div className="text-xs text-slate-500 flex items-center gap-4">
                          <span>📅 Scheduled Visit Date: <strong>{b.visitDate}</strong></span>
                        </div>
                        {b.notes && <p className="text-[11px] text-slate-400 italic">"{b.notes}"</p>}
                      </div>

                      <div>
                        <span
                          className={`px-3 py-1 text-xs font-bold rounded-full ${
                            b.status === "approved"
                              ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950/30 dark:text-emerald-400"
                              : b.status === "rejected"
                              ? "bg-rose-100 text-rose-800 dark:bg-rose-950/30 dark:text-rose-400"
                              : "bg-amber-100 text-amber-800 dark:bg-amber-950/30 dark:text-amber-400"
                          }`}
                        >
                          {b.status === "approved" ? "✓ Approved" : b.status === "rejected" ? "✗ Rejected" : "⏳ Pending Agent"}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Tab 4: Payments history */}
          {activeTab === "payments" && (
            <div className="space-y-4">
              <div>
                <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">Transaction Logs</h3>
                <p className="text-xs text-slate-500">Official platform booking tokens and down-payments processed via Razorpay</p>
              </div>

              {userPayments.length === 0 ? (
                <div className="py-12 text-center text-slate-400 text-xs">
                  No verified transactions found.
                </div>
              ) : (
                <div className="space-y-3">
                  {userPayments.map((p) => (
                    <div
                      key={p.id}
                      className="p-4 bg-slate-50 dark:bg-slate-950/20 border border-slate-100 dark:border-slate-800 rounded-xl flex justify-between items-center"
                    >
                      <div className="space-y-1">
                        <span className="text-[10px] font-mono bg-blue-50 dark:bg-slate-800 text-blue-700 dark:text-blue-400 px-2 py-0.5 rounded font-bold">{p.paymentId}</span>
                        <h4 className="font-bold text-xs text-slate-900 dark:text-white mt-1">{p.propertyTitle}</h4>
                        <p className="text-[10px] text-slate-400">Processed on {new Date(p.createdAt).toLocaleDateString()}</p>
                      </div>

                      <div className="flex items-center gap-3">
                        <span className="text-xs font-extrabold text-slate-900 dark:text-white">
                          Rs. {p.amount.toLocaleString()}
                        </span>
                        <button
                          onClick={() => setActiveReceipt(p)}
                          className="p-2 text-slate-500 hover:text-blue-600 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg cursor-pointer transition-colors"
                          title="Print Receipt"
                        >
                          <Printer className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Razorpay PDF/Printable Receipt Modal Overlay */}
      {activeReceipt && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4">
          <div className="bg-white text-slate-900 max-w-md w-full rounded-2xl p-6 shadow-2xl space-y-4 border border-slate-100 animate-scale-up">
            <div className="flex justify-between items-start border-b pb-4">
              <div>
                <h3 className="font-display font-extrabold text-blue-600 text-sm">SHAURYA ESTATES PVT LTD</h3>
                <p className="text-[10px] text-slate-400">BKC Hub Commercial Wing, Mumbai</p>
              </div>
              <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">
                ✓ Verified
              </span>
            </div>

            <div className="space-y-2 text-xs">
              <h4 className="font-bold text-slate-500 text-[10px] uppercase tracking-wider mb-2">OFFICIAL TRANSACTION RECEIPT</h4>
              <div className="flex justify-between py-1 border-b">
                <span className="text-slate-400">Transaction ID:</span>
                <span className="font-mono font-bold text-slate-800">{activeReceipt.paymentId}</span>
              </div>
              <div className="flex justify-between py-1 border-b">
                <span className="text-slate-400">Payment Platform:</span>
                <span className="font-bold">Razorpay Secured Gateway</span>
              </div>
              <div className="flex justify-between py-1 border-b">
                <span className="text-slate-400">Customer Name:</span>
                <span className="font-bold">{activeReceipt.userName}</span>
              </div>
              <div className="flex justify-between py-1 border-b">
                <span className="text-slate-400">Registered Property:</span>
                <span className="font-bold line-clamp-1">{activeReceipt.propertyTitle}</span>
              </div>
              <div className="flex justify-between py-1 border-b">
                <span className="text-slate-400">Payment Date:</span>
                <span>{new Date(activeReceipt.createdAt).toLocaleString()}</span>
              </div>
              <div className="flex justify-between py-2 border-b bg-slate-50 p-2 rounded-lg mt-3">
                <span className="font-bold text-slate-600">Total Paid Amount:</span>
                <span className="font-extrabold text-sm text-blue-600">Rs. {activeReceipt.amount.toLocaleString()}</span>
              </div>
            </div>

            <div className="flex gap-2 justify-end pt-2">
              <button
                onClick={() => window.print()}
                className="flex items-center gap-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs px-3.5 py-1.5 rounded-lg transition-colors cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" /> Print
              </button>
              <button
                onClick={() => setActiveReceipt(null)}
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs px-4 py-1.5 rounded-lg transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
