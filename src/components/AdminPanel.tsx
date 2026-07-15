/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { User, Property, Payment, CMSConfig } from "../types";
import { Shield, Users, Home, CreditCard, Settings, Download, Trash2, Edit3, UserPlus, CheckCircle, RefreshCw, Printer } from "lucide-react";

interface AdminPanelProps {
  currentUser: User;
  properties: Property[];
  onRefreshProperties: () => void;
  t: (key: string) => string;
}

export default function AdminPanel({
  currentUser,
  properties,
  onRefreshProperties,
  t,
}: AdminPanelProps) {
  const [activeTab, setActiveTab] = React.useState<"users" | "properties" | "payments" | "cms" | "reports">("users");

  // State data
  const [userList, setUserList] = React.useState<User[]>([]);
  const [paymentList, setPaymentList] = React.useState<Payment[]>([]);
  const [loading, setLoading] = React.useState(false);
  const [statusMsg, setStatusMsg] = React.useState("");

  // CMS configuration state
  const [cms, setCms] = React.useState<CMSConfig>({
    heroTitle: "",
    heroSubtitle: "",
    announcement: ""
  });

  // Create User Form State
  const [uName, setUName] = React.useState("");
  const [uEmail, setUEmail] = React.useState("");
  const [uPhone, setUPhone] = React.useState("");
  const [uPassword, setUPassword] = React.useState("");
  const [uRole, setURole] = React.useState<any>("buyer");
  const [showAddUser, setShowAddUser] = React.useState(false);

  const fetchUsersAndPayments = async () => {
    setLoading(true);
    try {
      const uRes = await fetch("/api/admin/users");
      const pRes = await fetch("/api/payments");
      const cRes = await fetch("/api/cms");

      if (uRes.ok) setUserList(await uRes.json());
      if (pRes.ok) setPaymentList(await pRes.json());
      if (cRes.ok) setCms(await cRes.json());
    } catch (err) {
      console.error("Failed to load admin logs:", err);
    } finally {
      setLoading(false);
    }
  };

  React.useEffect(() => {
    fetchUsersAndPayments();
  }, [activeTab]);

  const handleCreateUser = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!uName || !uEmail || !uPassword) return;

    try {
      const res = await fetch("/api/admin/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: uName, email: uEmail, password: uPassword, phone: uPhone, role: uRole }),
      });

      if (res.ok) {
        setStatusMsg("✓ User account added by administrator.");
        setUName("");
        setUEmail("");
        setUPhone("");
        setUPassword("");
        setShowAddUser(false);
        fetchUsersAndPayments();
        setTimeout(() => setStatusMsg(""), 4000);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteUser = async (id: string) => {
    if (id === currentUser.id) {
      alert("You cannot delete your own active administrator profile!");
      return;
    }
    if (!window.confirm("Are you sure you want to delete this user? This cannot be undone.")) return;

    try {
      const res = await fetch(`/api/admin/users/${id}`, { method: "DELETE" });
      if (res.ok) {
        setStatusMsg("✓ User deleted successfully.");
        fetchUsersAndPayments();
        setTimeout(() => setStatusMsg(""), 4000);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleUpdateCms = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/cms", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(cms),
      });

      if (res.ok) {
        setStatusMsg("✓ CMS Homepage custom configuration updated successfully!");
        setTimeout(() => setStatusMsg(""), 4000);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteProperty = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this property?")) return;
    try {
      const res = await fetch(`/api/properties/${id}`, { method: "DELETE" });
      if (res.ok) {
        setStatusMsg("✓ Property deleted successfully.");
        onRefreshProperties();
        setTimeout(() => setStatusMsg(""), 4000);
      }
    } catch (err) {
      console.error(err);
    }
  };

  // CSV Exporter Simulation
  const handleExportCSV = () => {
    let csvContent = "data:text/csv;charset=utf-8,";
    csvContent += "Type,ID,Name/Title,Detail,Date\n";

    userList.forEach((u) => {
      csvContent += `User,${u.id},"${u.name}",${u.role},${u.createdAt}\n`;
    });
    properties.forEach((p) => {
      csvContent += `Property,${p.id},"${p.title}",Rs. ${p.price},${p.createdAt}\n`;
    });
    paymentList.forEach((pay) => {
      csvContent += `Payment,${pay.id},"${pay.propertyTitle}",Rs. ${pay.amount},${pay.createdAt}\n`;
    });

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "shaurya_estates_system_report.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Financial KPI sums
  const totalEarnings = paymentList.reduce((sum, p) => sum + p.amount, 0);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 min-h-[600px]">
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Admin Navigation Rail */}
        <div className="w-full lg:w-64 shrink-0 bg-slate-900 text-slate-300 rounded-2xl p-4 h-max space-y-2 shadow-xl">
          <div className="p-3 border-b border-slate-800 pb-4 mb-4 text-white">
            <div className="flex items-center gap-2 font-bold text-sm">
              <Shield className="w-5 h-5 text-amber-500 shrink-0" />
              <span>Super Admin Portal</span>
            </div>
            <p className="text-[10px] text-slate-400 mt-1">Logged: {currentUser.name}</p>
          </div>

          {[
            { id: "users", label: `User Management (${userList.length})`, icon: Users },
            { id: "properties", label: `All Properties (${properties.length})`, icon: Home },
            { id: "payments", label: `Payments Log (${paymentList.length})`, icon: CreditCard },
            { id: "cms", label: "CMS Banner Settings", icon: Settings },
            { id: "reports", label: "KPI Reports Export", icon: Download },
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id as any);
                  setStatusMsg("");
                }}
                className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-xs font-semibold cursor-pointer transition-colors ${
                  activeTab === tab.id
                    ? "bg-blue-600 text-white shadow-md shadow-blue-500/10"
                    : "text-slate-400 hover:text-white hover:bg-slate-800/60"
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Dynamic Panel Display */}
        <div className="flex-1 bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 p-6 shadow-sm min-h-[400px]">
          {/* Status Alert */}
          {statusMsg && (
            <div className="mb-4 bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900/50 text-emerald-700 dark:text-emerald-300 p-3 rounded-xl text-xs flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-emerald-600" />
              <span>{statusMsg}</span>
            </div>
          )}

          {/* TAB 1: USERS CRUD */}
          {activeTab === "users" && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="font-display font-bold text-slate-900 dark:text-white text-base">User Base Management</h3>
                  <p className="text-xs text-slate-500">Edit, add, or terminate platform profiles securely</p>
                </div>
                <button
                  onClick={() => setShowAddUser(!showAddUser)}
                  className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs px-3.5 py-1.5 rounded-lg flex items-center gap-1.5 cursor-pointer shadow-sm"
                >
                  <UserPlus className="w-3.5 h-3.5" />
                  <span>{showAddUser ? "Cancel" : "Add User"}</span>
                </button>
              </div>

              {/* Add User form dropdown */}
              {showAddUser && (
                <form onSubmit={handleCreateUser} className="p-4 bg-slate-50 dark:bg-slate-950/40 rounded-xl border border-slate-100 dark:border-slate-800 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Full Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Rahul Verma"
                      value={uName}
                      onChange={(e) => setUName(e.target.value)}
                      className="w-full bg-white dark:bg-slate-900 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-1.5 text-xs focus:ring-1 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Email Address</label>
                    <input
                      type="email"
                      required
                      placeholder="email@shaurya.com"
                      value={uEmail}
                      onChange={(e) => setUEmail(e.target.value)}
                      className="w-full bg-white dark:bg-slate-900 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-1.5 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Telephone</label>
                    <input
                      type="text"
                      placeholder="9012345678"
                      value={uPhone}
                      onChange={(e) => setUPhone(e.target.value)}
                      className="w-full bg-white dark:bg-slate-900 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-1.5 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Role Type</label>
                    <select
                      value={uRole}
                      onChange={(e) => setURole(e.target.value as any)}
                      className="w-full bg-white dark:bg-slate-900 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-1.5 text-xs"
                    >
                      <option value="buyer">Buyer</option>
                      <option value="agent">Agent</option>
                      <option value="admin">Administrator</option>
                    </select>
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Security Password</label>
                    <input
                      type="password"
                      required
                      placeholder="Min 8 characters"
                      value={uPassword}
                      onChange={(e) => setUPassword(e.target.value)}
                      className="w-full bg-white dark:bg-slate-900 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-1.5 text-xs"
                    />
                  </div>
                  <button
                    type="submit"
                    className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs py-2 px-4 rounded-lg mt-2 shrink-0 cursor-pointer"
                  >
                    Publish User
                  </button>
                </form>
              )}

              {/* Users List Grid */}
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-slate-100 dark:border-slate-800 text-slate-400 font-bold uppercase tracking-wider text-[10px]">
                      <th className="py-2 px-3">Avatar & Name</th>
                      <th className="py-2 px-3">Email Address</th>
                      <th className="py-2 px-3">Role</th>
                      <th className="py-2 px-3">Status</th>
                      <th className="py-2 px-3 text-right">Terminate</th>
                    </tr>
                  </thead>
                  <tbody>
                    {userList.map((u) => (
                      <tr key={u.id} className="border-b border-slate-50 dark:border-slate-800/40 hover:bg-slate-50/50 dark:hover:bg-slate-800/10">
                        <td className="py-2 px-3 flex items-center gap-2">
                          <img src={u.image} className="w-8 h-8 rounded-full border border-slate-200 object-cover" />
                          <span className="font-semibold text-slate-800 dark:text-white">{u.name}</span>
                        </td>
                        <td className="py-2 px-3 text-slate-600 dark:text-slate-300">{u.email}</td>
                        <td className="py-2 px-3">
                          <span className="px-2 py-0.5 rounded-full capitalize text-[9px] font-extrabold bg-blue-50 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400">
                            {u.role}
                          </span>
                        </td>
                        <td className="py-2 px-3">
                          <span className={`text-[10px] font-bold ${u.isVerified ? "text-emerald-600" : "text-amber-500"}`}>
                            {u.isVerified ? "Verified" : "Pending OTP"}
                          </span>
                        </td>
                        <td className="py-2 px-3 text-right">
                          <button
                            onClick={() => handleDeleteUser(u.id)}
                            className="p-1 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/20 rounded-lg cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4 inline-block" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 2: PROPERTIES CRUD */}
          {activeTab === "properties" && (
            <div className="space-y-4">
              <div>
                <h3 className="font-display font-bold text-slate-900 dark:text-white text-base">All Properties Catalog</h3>
                <p className="text-xs text-slate-500">Oversee active listed assets in metropolitan cities</p>
              </div>

              <div className="space-y-3">
                {properties.map((p) => (
                  <div
                    key={p.id}
                    className="p-3 bg-slate-50 dark:bg-slate-950/20 border border-slate-100 dark:border-slate-800 rounded-xl flex items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={p.images[0]}
                        alt={p.title}
                        className="w-10 h-10 object-cover rounded-lg shrink-0"
                      />
                      <div className="text-xs space-y-0.5">
                        <h4 className="font-bold text-slate-950 dark:text-white line-clamp-1">{p.title}</h4>
                        <p className="text-[10px] text-slate-400">{p.city} &bull; owner ID: {p.ownerId}</p>
                        <p className="text-[10px] font-bold text-blue-600 dark:text-blue-400">Rs. {p.price.toLocaleString()}</p>
                      </div>
                    </div>

                    <button
                      onClick={() => handleDeleteProperty(p.id)}
                      className="p-1.5 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/30 rounded-lg cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: PAYMENTS LOG */}
          {activeTab === "payments" && (
            <div className="space-y-4">
              <div>
                <h3 className="font-display font-bold text-slate-900 dark:text-white text-base">Payments ledger</h3>
                <p className="text-xs text-slate-500">A detailed log of verified transactional histories</p>
              </div>

              <div className="space-y-3">
                {paymentList.map((p) => (
                  <div
                    key={p.id}
                    className="p-4 bg-slate-50 dark:bg-slate-950/20 border border-slate-100 dark:border-slate-800 rounded-xl flex justify-between items-center"
                  >
                    <div className="text-xs space-y-1">
                      <span className="font-mono bg-blue-50 dark:bg-slate-800 text-blue-700 dark:text-blue-400 font-bold px-1.5 py-0.5 rounded text-[9px]">
                        {p.paymentId}
                      </span>
                      <h4 className="font-bold text-slate-900 dark:text-white mt-1">{p.propertyTitle}</h4>
                      <p className="text-[10px] text-slate-400">Buyer Name: {p.userName} &bull; {new Date(p.createdAt).toLocaleDateString()}</p>
                    </div>

                    <span className="text-xs font-extrabold text-blue-600 dark:text-blue-400">
                      Rs. {p.amount.toLocaleString()}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: CMS HERO SETTINGS */}
          {activeTab === "cms" && (
            <form onSubmit={handleUpdateCms} className="space-y-4 max-w-lg">
              <div>
                <h3 className="font-display font-bold text-slate-900 dark:text-white text-base">CMS Header Configurations</h3>
                <p className="text-xs text-slate-500">Edit titles, subtitles, and ongoing special promotional alerts</p>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wide mb-1">
                  Homepage Hero Main Heading
                </label>
                <input
                  type="text"
                  required
                  value={cms.heroTitle}
                  onChange={(e) => setCms({ ...cms, heroTitle: e.target.value })}
                  className="w-full bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs focus:ring-1 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wide mb-1">
                  Homepage Sub-heading Description
                </label>
                <textarea
                  rows={3}
                  required
                  value={cms.heroSubtitle}
                  onChange={(e) => setCms({ ...cms, heroSubtitle: e.target.value })}
                  className="w-full bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs focus:ring-1 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wide mb-1">
                  Special Announcement Banner Alert
                </label>
                <input
                  type="text"
                  value={cms.announcement}
                  onChange={(e) => setCms({ ...cms, announcement: e.target.value })}
                  className="w-full bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs focus:ring-1 focus:ring-blue-500"
                />
              </div>

              <button
                type="submit"
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs px-5 py-2.5 rounded-xl cursor-pointer shadow-md transition-colors"
              >
                Publish CMS Customizations
              </button>
            </form>
          )}

          {/* TAB 5: REPORTS / KPI OVERVIEW */}
          {activeTab === "reports" && (
            <div className="space-y-6">
              <div>
                <h3 className="font-display font-bold text-slate-900 dark:text-white text-base">Export KPIs & Reports</h3>
                <p className="text-xs text-slate-500">Download system audit sheets or trigger printable financial sheets</p>
              </div>

              {/* Bento box audit sheet */}
              <div id="print-section" className="p-6 bg-slate-50 dark:bg-slate-950/40 border border-slate-100 dark:border-slate-800 rounded-2xl space-y-4">
                <div className="border-b border-slate-200 pb-3">
                  <h4 className="font-display font-extrabold text-blue-600 text-sm">SHAURYA ESTATES AUDIT OVERVIEW</h4>
                  <p className="text-[10px] text-slate-400">Export Generated on: {new Date().toLocaleString()}</p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <span className="text-[10px] uppercase text-slate-400 font-bold">Total Platform Users</span>
                    <p className="text-base font-extrabold">{userList.length} Active Profiles</p>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase text-slate-400 font-bold">Total Listed properties</span>
                    <p className="text-base font-extrabold">{properties.length} Verified Houses</p>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase text-slate-400 font-bold">Processed Down Payments</span>
                    <p className="text-base font-extrabold">{paymentList.length} Razorpay checkouts</p>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase text-slate-400 font-bold">Cumulative Earnings</span>
                    <p className="text-base font-extrabold text-blue-600">Rs. {totalEarnings.toLocaleString()}</p>
                  </div>
                </div>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={handleExportCSV}
                  className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs px-4 py-2 rounded-xl flex items-center gap-1.5 cursor-pointer shadow-md"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Audit CSV Sheet</span>
                </button>
                <button
                  onClick={() => window.print()}
                  className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs px-4 py-2 rounded-xl flex items-center gap-1.5 cursor-pointer border border-slate-200"
                >
                  <Printer className="w-4 h-4" />
                  <span>Print Audit Sheet</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
