/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { User, Property, Booking } from "../types";
import { ShieldCheck, Calendar, Eye, Send, FilePlus, ChevronRight, RefreshCw, Trash2, Home } from "lucide-react";

interface AgentDashboardProps {
  currentUser: User;
  properties: Property[];
  onRefreshProperties: () => void;
  t: (key: string) => string;
}

export default function AgentDashboard({
  currentUser,
  properties,
  onRefreshProperties,
  t,
}: AgentDashboardProps) {
  const [activeTab, setActiveTab] = React.useState<"overview" | "add" | "bookings">("overview");

  // Booking requests state
  const [bookings, setBookings] = React.useState<Booking[]>([]);
  const [loading, setLoading] = React.useState(false);
  const [feedback, setFeedback] = React.useState("");

  // Create listing form states
  const [title, setTitle] = React.useState("");
  const [description, setDescription] = React.useState("");
  const [price, setPrice] = React.useState("");
  const [type, setType] = React.useState<"buy" | "rent">("buy");
  const [city, setCity] = React.useState("Mumbai");
  const [address, setAddress] = React.useState("");
  const [bedrooms, setBedrooms] = React.useState("3");
  const [bathrooms, setBathrooms] = React.useState("3");
  const [area, setArea] = React.useState("1500");
  const [propertyType, setPropertyType] = React.useState<any>("apartment");
  const [furnished, setFurnished] = React.useState<any>("semi");
  const [imageUrl, setImageUrl] = React.useState("");

  const fetchBookings = async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/bookings?ownerId=${currentUser.id}`);
      if (res.ok) {
        setBookings(await res.json());
      }
    } catch (err) {
      console.error("Agent bookings fetch failure:", err);
    } finally {
      setLoading(false);
    }
  };

  React.useEffect(() => {
    fetchBookings();
  }, [currentUser, activeTab]);

  const handleBookingAction = async (bookingId: string, status: "approved" | "rejected") => {
    try {
      const res = await fetch(`/api/bookings/${bookingId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });

      if (res.ok) {
        setFeedback(`Visit status successfully updated to ${status}!`);
        setTimeout(() => setFeedback(""), 4000);
        fetchBookings();
      }
    } catch (err) {
      console.error("Failed to update booking status:", err);
    }
  };

  const handleAddListing = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !price || !address) {
      setFeedback("Please fill in Title, Price, and Address.");
      return;
    }

    setLoading(true);

    const payload = {
      title,
      description,
      price: Number(price),
      type,
      city,
      address,
      bedrooms: Number(bedrooms),
      bathrooms: Number(bathrooms),
      area: Number(area),
      propertyType,
      furnished,
      images: imageUrl ? [imageUrl] : undefined,
      ownerId: currentUser.id,
      ownerName: currentUser.name,
      ownerPhone: currentUser.phone || "+91 99999 88888",
    };

    try {
      const res = await fetch("/api/properties", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        setFeedback("🎉 Property listing uploaded successfully!");
        onRefreshProperties();
        // Clear Form
        setTitle("");
        setDescription("");
        setPrice("");
        setAddress("");
        setImageUrl("");
        setActiveTab("overview");
        setTimeout(() => setFeedback(""), 5000);
      } else {
        const err = await res.json();
        setFeedback(`Error: ${err.error}`);
      }
    } catch (err) {
      setFeedback("Failed to list property.");
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteListing = async (propertyId: string) => {
    if (!window.confirm("Are you absolutely sure you want to delete this property?")) return;
    try {
      const res = await fetch(`/api/properties/${propertyId}`, { method: "DELETE" });
      if (res.ok) {
        setFeedback("Listing deleted successfully.");
        onRefreshProperties();
        setTimeout(() => setFeedback(""), 4000);
      }
    } catch (err) {
      console.error("Listing deletion failure:", err);
    }
  };

  // Filter properties owned by this agent
  const agentProperties = properties.filter((p) => p.ownerId === currentUser.id);

  // Calculate sum counts
  const totalViews = agentProperties.reduce((sum, p) => sum + (p.views || 0), 0);
  const totalLeads = agentProperties.reduce((sum, p) => sum + (p.leads || 0), 0);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 min-h-[600px]">
      <div className="flex flex-col md:flex-row gap-8">
        {/* Left Side Dashboard Menu */}
        <div className="w-full md:w-64 shrink-0 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-4 h-max space-y-2 shadow-sm">
          <div className="p-3 border-b border-slate-100 dark:border-slate-800 pb-4 mb-4">
            <span className="text-[9px] uppercase font-bold tracking-widest text-blue-600 bg-blue-50 dark:bg-slate-800 px-2 py-0.5 rounded">
              Verified Gold Partner
            </span>
            <h4 className="font-display font-bold text-slate-900 dark:text-white text-sm mt-1.5">{currentUser.name}</h4>
            <p className="text-[10px] text-slate-400">Agent ID: {currentUser.id}</p>
          </div>

          {[
            { id: "overview", label: `Listed Properties (${agentProperties.length})`, icon: Home },
            { id: "add", label: "Add New Listing", icon: FilePlus },
            { id: "bookings", label: `Visit Requests (${bookings.length})`, icon: Calendar },
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id as any);
                  setFeedback("");
                }}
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

        {/* Dynamic Display */}
        <div className="flex-1 bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 p-6 shadow-sm min-h-[400px]">
          {/* Alerts */}
          {feedback && (
            <div className="mb-4 bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-900/50 text-blue-700 dark:text-blue-300 p-3 rounded-xl text-xs flex items-center gap-2">
              <ShieldCheck className="w-4 h-4" />
              <span>{feedback}</span>
            </div>
          )}

          {/* Overview Tab */}
          {activeTab === "overview" && (
            <div className="space-y-6">
              {/* Analytics Summary Bento Box */}
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                <div className="p-4 bg-slate-50 dark:bg-slate-950/40 rounded-2xl border border-slate-100 dark:border-slate-800 text-center">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Total Listings Views</span>
                  <p className="text-2xl font-extrabold text-blue-600 dark:text-blue-400 mt-1">{totalViews}</p>
                </div>
                <div className="p-4 bg-slate-50 dark:bg-slate-950/40 rounded-2xl border border-slate-100 dark:border-slate-800 text-center">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Leads Generated</span>
                  <p className="text-2xl font-extrabold text-amber-500 mt-1">{totalLeads}</p>
                </div>
                <div className="col-span-2 md:col-span-1 p-4 bg-slate-50 dark:bg-slate-950/40 rounded-2xl border border-slate-100 dark:border-slate-800 text-center">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Conversion Ratio</span>
                  <p className="text-2xl font-extrabold text-slate-800 dark:text-white mt-1">
                    {totalViews ? ((totalLeads / totalViews) * 100).toFixed(1) : 0}%
                  </p>
                </div>
              </div>

              {/* Agent properties list */}
              <div className="space-y-4">
                <h3 className="font-display font-bold text-slate-900 dark:text-white text-base">Your Active Property Portals</h3>
                {agentProperties.length === 0 ? (
                  <p className="text-xs text-slate-400 py-4 text-center">You have no properties listed. Click "Add New Listing" to publish.</p>
                ) : (
                  <div className="space-y-3">
                    {agentProperties.map((p) => (
                      <div
                        key={p.id}
                        className="p-3.5 bg-slate-50 dark:bg-slate-950/20 border border-slate-100 dark:border-slate-800 rounded-xl flex items-center justify-between gap-4"
                      >
                        <div className="flex items-center gap-3">
                          <img
                            src={p.images[0]}
                            alt={p.title}
                            className="w-12 h-12 object-cover rounded-lg shrink-0"
                          />
                          <div className="text-xs space-y-1">
                            <h4 className="font-bold text-slate-950 dark:text-white line-clamp-1">{p.title}</h4>
                            <p className="text-[10px] text-slate-400">{p.city} &bull; {p.propertyType}</p>
                            <p className="text-[10px] font-semibold text-blue-600 dark:text-blue-400">Rs. {p.price.toLocaleString()}</p>
                          </div>
                        </div>

                        <div className="flex items-center gap-4">
                          <div className="text-right text-[10px] text-slate-400 hidden sm:block">
                            <div>👁️ {p.views || 0} views</div>
                            <div>🎯 {p.leads || 0} leads</div>
                          </div>
                          <button
                            onClick={() => handleDeleteListing(p.id)}
                            className="p-1.5 rounded-lg text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/30 cursor-pointer"
                            title="Delete Listing"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Add New Listing Tab Form */}
          {activeTab === "add" && (
            <form onSubmit={handleAddListing} className="space-y-4">
              <div>
                <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">Publish New Listing</h3>
                <p className="text-xs text-slate-500">Provide verified layout statistics and property configurations</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold text-slate-400 uppercase mb-1">Listing Title</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g., Skylark Heights Penthouse"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs focus:ring-1 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-400 uppercase mb-1">Listing Price (Rs.)</label>
                  <input
                    type="number"
                    required
                    placeholder="e.g., 18500000"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs focus:ring-1 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-400 uppercase mb-1">Contract Type</label>
                  <select
                    value={type}
                    onChange={(e) => setType(e.target.value as any)}
                    className="w-full bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs"
                  >
                    <option value="buy">For Sale (Buy)</option>
                    <option value="rent">For Lease (Rent)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-400 uppercase mb-1">Metropolitan City</label>
                  <select
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs"
                  >
                    <option value="Mumbai">Mumbai</option>
                    <option value="Delhi">Delhi</option>
                    <option value="Gurgaon">Gurgaon</option>
                    <option value="Pune">Pune</option>
                    <option value="Bangalore">Bangalore</option>
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-[11px] font-bold text-slate-400 uppercase mb-1">Street Address</label>
                  <input
                    type="text"
                    required
                    placeholder="Sector 56, Link Road, Bandra West"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs focus:ring-1 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-400 uppercase mb-1">Bedrooms count (BHK)</label>
                  <input
                    type="number"
                    value={bedrooms}
                    onChange={(e) => setBedrooms(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-400 uppercase mb-1">Bathrooms count</label>
                  <input
                    type="number"
                    value={bathrooms}
                    onChange={(e) => setBathrooms(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-400 uppercase mb-1">Total Area (Sqft)</label>
                  <input
                    type="number"
                    value={area}
                    onChange={(e) => setArea(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-400 uppercase mb-1">Property Category</label>
                  <select
                    value={propertyType}
                    onChange={(e) => setPropertyType(e.target.value as any)}
                    className="w-full bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs"
                  >
                    <option value="apartment">Apartment / Flat</option>
                    <option value="house">House</option>
                    <option value="villa">Luxury Villa</option>
                    <option value="commercial">Commercial Site</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-400 uppercase mb-1">Furnishing Status</label>
                  <select
                    value={furnished}
                    onChange={(e) => setFurnished(e.target.value as any)}
                    className="w-full bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs"
                  >
                    <option value="fully">Fully Furnished</option>
                    <option value="semi">Semi Furnished</option>
                    <option value="unfurnished">Unfurnished</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-400 uppercase mb-1">Cover Image Link (URL)</label>
                  <input
                    type="text"
                    placeholder="https://images.unsplash.com/photo-..."
                    value={imageUrl}
                    onChange={(e) => setImageUrl(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs focus:ring-1 focus:ring-blue-500"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-[11px] font-bold text-slate-400 uppercase mb-1">Property Description</label>
                  <textarea
                    rows={3}
                    placeholder="Write beautiful selling details..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs focus:ring-1 focus:ring-blue-500"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-bold text-xs px-6 py-2.5 rounded-xl cursor-pointer shadow-md transition-all mt-4"
              >
                {loading ? "Uploading Listing..." : "Publish Verified Listing"}
              </button>
            </form>
          )}

          {/* Bookings visits management tab */}
          {activeTab === "bookings" && (
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">Active Visitor Walkthroughs</h3>
                  <p className="text-xs text-slate-500">Approve or reject physical schedules requested by customers</p>
                </div>
                <button
                  onClick={fetchBookings}
                  className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 hover:text-blue-600 cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                </button>
              </div>

              {bookings.length === 0 ? (
                <p className="text-xs text-slate-400 text-center py-10">No customer booking schedules have been logged yet.</p>
              ) : (
                <div className="space-y-3.5">
                  {bookings.map((b) => (
                    <div
                      key={b.id}
                      className="p-4 bg-slate-50 dark:bg-slate-950/20 border border-slate-100 dark:border-slate-800 rounded-xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3"
                    >
                      <div className="space-y-1">
                        <span className="text-[9px] font-mono bg-blue-50 dark:bg-slate-800 text-blue-700 dark:text-blue-400 font-bold px-1.5 py-0.5 rounded uppercase">
                          ID: {b.id}
                        </span>
                        <h4 className="font-bold text-xs text-slate-900 dark:text-white mt-1">{b.propertyTitle}</h4>
                        <div className="text-[11px] text-slate-500 space-y-0.5">
                          <div>Buyer Name: <strong>{b.userName}</strong></div>
                          <div>Contact: <strong>{b.userPhone}</strong> &bull; {b.userEmail}</div>
                          <div className="text-blue-600 dark:text-blue-400 font-semibold">📅 Schedule Date: {b.visitDate}</div>
                        </div>
                        {b.notes && <p className="text-[10px] text-slate-400 italic">"{b.notes}"</p>}
                      </div>

                      {/* Action buttons */}
                      {b.status === "pending" ? (
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleBookingAction(b.id, "approved")}
                            className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-[10px] px-3 py-1.5 rounded-lg cursor-pointer transition-colors"
                          >
                            ✓ Approve
                          </button>
                          <button
                            onClick={() => handleBookingAction(b.id, "rejected")}
                            className="bg-rose-600 hover:bg-rose-700 text-white font-bold text-[10px] px-3 py-1.5 rounded-lg cursor-pointer transition-colors"
                          >
                            ✗ Reject
                          </button>
                        </div>
                      ) : (
                        <span
                          className={`px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider rounded-full ${
                            b.status === "approved"
                              ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950/20 dark:text-emerald-400"
                              : "bg-rose-100 text-rose-800 dark:bg-rose-950/20 dark:text-rose-400"
                          }`}
                        >
                          {b.status === "approved" ? "✓ Approved" : "✗ Rejected"}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
