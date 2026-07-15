/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import {
  Landmark,
  Search,
  MapPin,
  Building,
  Heart,
  Eye,
  Calendar,
  CreditCard,
  ShieldCheck,
  CheckCircle,
  Sparkles,
  Award,
  Users as UsersIcon,
  Phone,
  Mail,
  Loader,
  X,
  HelpCircle,
  MessageSquare,
  Star,
  Brain,
  ChevronLeft,
  ChevronRight
} from "lucide-react";

import { User, Property, CMSConfig, Booking, Payment, Review } from "./types";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import HomeHero from "./components/HomeHero";
import PropertyCard from "./components/PropertyCard";
import CompareDrawer from "./components/CompareDrawer";
import MortgageCalculator from "./components/MortgageCalculator";
import ChatBot from "./components/ChatBot";
import AuthModal from "./components/AuthModal";
import UserDashboard from "./components/UserDashboard";
import AgentDashboard from "./components/AgentDashboard";
import AdminPanel from "./components/AdminPanel";
import ListingMap from "./components/ListingMap";

// Dictionary for multilingual translations
const translations = {
  en: {
    navHome: "Home",
    navProperties: "Properties",
    navAbout: "About Us",
    navContact: "Contact Us",
    btnLogin: "Sign In",
    btnRegister: "Register",
    logout: "Log Out",
    buy: "Buy",
    rent: "Rent",
    city: "Select City",
    selAllCities: "All Cities",
    propType: "Property Type",
    selAllTypes: "All Types",
    search: "Search Properties",
    featuredTitle: "Featured Verified Listings",
    featuredSubtitle: "Explore premium and hand-picked residential flats, duplex penthouses, and commercial plots.",
    aiAdvisor: "AI Advisor",
    viewDetails: "Specifications View",
    footQuickLinks: "Platform Portals",
    footContact: "Contact Us",
    footSubscribe: "Newsletter Feed",
  },
  hi: {
    navHome: "मुख्य पृष्ठ",
    navProperties: "प्रॉपर्टीज",
    navAbout: "हमारे बारे में",
    navContact: "संपर्क",
    btnLogin: "साइन इन",
    btnRegister: "रजिस्टर",
    logout: "लॉगआउट",
    buy: "खरीदें",
    rent: "किराया",
    city: "शहर चुनें",
    selAllCities: "सभी शहर",
    propType: "श्रेणी चुनें",
    selAllTypes: "सभी श्रेणियां",
    search: "खोजें",
    featuredTitle: "चुनिंदा सत्यापित प्रॉपर्टीज",
    featuredSubtitle: "प्रीमियम और चुनिंदा आवासीय फ्लैटों, शानदार विला और व्यावसायिक स्थानों का अन्वेषण करें।",
    aiAdvisor: "एआई सलाहकार",
    viewDetails: "विशिष्ट विवरण",
    footQuickLinks: "प्लेटफ़ॉर्म लिंक",
    footContact: "संपर्क करें",
    footSubscribe: "न्यूज़लेटर",
  },
};

export default function App() {
  const [currentUser, setCurrentUser] = React.useState<User | null>(null);
  const [activeTab, setActiveTab] = React.useState("home");
  const [currentLang, setLang] = React.useState<"en" | "hi">("en");
  const [darkMode, setDarkMode] = React.useState(false);

  // Core properties data
  const [properties, setProperties] = React.useState<Property[]>([]);
  const [filteredProperties, setFilteredProperties] = React.useState<Property[]>([]);
  const [cms, setCms] = React.useState<CMSConfig>({
    heroTitle: "Find Your Dream Space in Premium Locations",
    heroSubtitle: "Shaurya Estates brings you curated luxurious homes, modern apartments, and premium commercial plots. Verified listings with virtual interactive tours and secure bookings.",
    announcement: "🔥 Special Monsoon Offer: Zero brokerage fees on selected premium residential properties this month!"
  });

  // Modal Triggers
  const [authModalOpen, setAuthModalOpen] = React.useState(false);
  const [authInitialTab, setAuthInitialTab] = React.useState<"login" | "register">("login");
  const [selectedProperty, setSelectedProperty] = React.useState<Property | null>(null);

  // Property Search Filters (Properties page sidebar)
  const [filterType, setFilterType] = React.useState<"all" | "buy" | "rent">("all");
  const [filterCity, setFilterCity] = React.useState("");
  const [filterPropType, setFilterPropType] = React.useState("");
  const [filterFurnished, setFilterFurnished] = React.useState("");
  const [filterMinPrice, setFilterMinPrice] = React.useState("");
  const [filterMaxPrice, setFilterMaxPrice] = React.useState("");
  const [filterBedrooms, setFilterBedrooms] = React.useState("");
  const [filterSearch, setFilterSearch] = React.useState("");
  const [filterSort, setFilterSort] = React.useState("newest");
  const [viewMode, setViewMode] = React.useState<"grid" | "map">("grid");

  // Property comparison pool
  const [comparePool, setComparePool] = React.useState<Property[]>([]);

  // AI smart preference assistant
  const [aiPreferences, setAiPreferences] = React.useState("");
  const [aiRecResult, setAiRecResult] = React.useState<any>(null);
  const [aiLoading, setAiLoading] = React.useState(false);

  // Detailed Modal states
  const [bookingDate, setBookingDate] = React.useState("");
  const [bookingNotes, setBookingNotes] = React.useState("");
  const [bookingFeedback, setBookingFeedback] = React.useState("");
  const [activeReviewRating, setActiveReviewRating] = React.useState(5);
  const [activeReviewComment, setActiveReviewComment] = React.useState("");
  const [reviewFeedback, setReviewFeedback] = React.useState("");

  // Virtual Tour audio text generator
  const [aiTourText, setAiTourText] = React.useState("");
  const [tourLoading, setTourLoading] = React.useState(false);

  // Razorpay simulated portal
  const [payAmount, setPayAmount] = React.useState("");
  const [paymentLoading, setPaymentLoading] = React.useState(false);
  const [paymentSuccess, setPaymentSuccess] = React.useState(false);

  // Contact page states
  const [contactName, setContactName] = React.useState("");
  const [contactEmail, setContactEmail] = React.useState("");
  const [contactPhone, setContactPhone] = React.useState("");
  const [contactMsg, setContactMsg] = React.useState("");
  const [contactFeedback, setContactFeedback] = React.useState("");

  const t = (key: string) => {
    return (translations[currentLang] as any)[key] || key;
  };

  // Synchronize dark mode classes with document
  React.useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  // Load properties and configurations from backend REST API
  const fetchPropertiesAndConfig = async () => {
    try {
      const pRes = await fetch("/api/properties");
      const cRes = await fetch("/api/cms");
      if (pRes.ok) {
        const list = await pRes.json();
        setProperties(list);
        setFilteredProperties(list);
      }
      if (cRes.ok) {
        setCms(await cRes.json());
      }
    } catch (err) {
      console.error("Initial catalog fetching failure:", err);
    }
  };

  React.useEffect(() => {
    fetchPropertiesAndConfig();
  }, []);

  // Sync logged in session state from localStorage
  React.useEffect(() => {
    const savedUser = localStorage.getItem("shaurya_user");
    if (savedUser) {
      try {
        setCurrentUser(JSON.parse(savedUser));
      } catch (e) {
        localStorage.removeItem("shaurya_user");
      }
    }
  }, []);

  // Filter application trigger logic
  const handleApplyFilters = () => {
    let list = [...properties];

    if (filterSearch) {
      const query = filterSearch.toLowerCase();
      list = list.filter(
        (p) =>
          p.title.toLowerCase().includes(query) ||
          p.address.toLowerCase().includes(query) ||
          p.description.toLowerCase().includes(query)
      );
    }

    if (filterType !== "all") {
      list = list.filter((p) => p.type === filterType);
    }

    if (filterCity) {
      list = list.filter((p) => p.city === filterCity);
    }

    if (filterPropType) {
      list = list.filter((p) => p.propertyType === filterPropType);
    }

    if (filterFurnished) {
      list = list.filter((p) => p.furnished === filterFurnished);
    }

    if (filterMinPrice) {
      list = list.filter((p) => p.price >= Number(filterMinPrice));
    }

    if (filterMaxPrice) {
      list = list.filter((p) => p.price <= Number(filterMaxPrice));
    }

    if (filterBedrooms) {
      list = list.filter((p) => p.bedrooms >= Number(filterBedrooms));
    }

    // Sort order
    if (filterSort === "priceAsc") {
      list.sort((a, b) => a.price - b.price);
    } else if (filterSort === "priceDesc") {
      list.sort((a, b) => b.price - a.price);
    } else {
      // Default newest
      list.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    }

    setFilteredProperties(list);
  };

  // Listen to filter state updates to update list instantly
  React.useEffect(() => {
    handleApplyFilters();
  }, [
    filterType,
    filterCity,
    filterPropType,
    filterFurnished,
    filterMinPrice,
    filterMaxPrice,
    filterBedrooms,
    filterSearch,
    filterSort,
    properties,
  ]);

  // Home search bar triggers
  const handleHomeSearch = (filters: { type: "buy" | "rent"; city: string; propertyType: string }) => {
    setFilterType(filters.type);
    setFilterCity(filters.city);
    setFilterPropType(filters.propertyType);
    setActiveTab("properties");
  };

  // Saved properties bookmark toggle
  const handleToggleSaveProperty = async (propertyId: string) => {
    if (!currentUser) {
      setAuthInitialTab("login");
      setAuthModalOpen(true);
      return;
    }

    try {
      const res = await fetch("/api/auth/save-property", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId: currentUser.id, propertyId }),
      });

      if (res.ok) {
        const data = await res.json();
        const updatedUser = { ...currentUser, savedProperties: data.savedProperties };
        setCurrentUser(updatedUser);
        localStorage.setItem("shaurya_user", JSON.stringify(updatedUser));
      }
    } catch (err) {
      console.error("Save bookmark failed:", err);
    }
  };

  // Compare listings handlers
  const handleToggleCompare = (property: Property) => {
    const existing = comparePool.find((p) => p.id === property.id);
    if (existing) {
      setComparePool((prev) => prev.filter((p) => p.id !== property.id));
    } else {
      if (comparePool.length >= 3) {
        alert("You can compare a maximum of 3 properties side-by-side.");
        return;
      }
      setComparePool((prev) => [...prev, property]);
    }
  };

  const handleRemoveCompare = (property: Property) => {
    setComparePool((prev) => prev.filter((p) => p.id !== property.id));
  };

  const handleClearCompare = () => {
    setComparePool([]);
  };

  // Dynamic login processor
  const handleLoginSuccess = (user: User, token: string) => {
    setCurrentUser(user);
    localStorage.setItem("shaurya_user", JSON.stringify(user));
    localStorage.setItem("shaurya_token", token);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem("shaurya_user");
    localStorage.removeItem("shaurya_token");
    setActiveTab("home");
  };

  // Profile update on dashboard
  const handleUpdateProfile = async (name: string, phone: string) => {
    if (!currentUser) return;
    try {
      const res = await fetch("/api/auth/profile", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId: currentUser.id, name, phone }),
      });

      if (res.ok) {
        const data = await res.json();
        setCurrentUser(data.user);
        localStorage.setItem("shaurya_user", JSON.stringify(data.user));
      }
    } catch (err) {
      console.error(err);
    }
  };

  // AI smart preference suggestions matching using Gemini
  const handleAiPreferencesRecommend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiPreferences.trim() || aiLoading) return;

    setAiLoading(true);
    setAiRecResult(null);

    try {
      const res = await fetch("/api/ai/recommend", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ preferences: aiPreferences }),
      });

      const data = await res.json();
      if (res.ok) {
        setAiRecResult(data);
      } else {
        throw new Error(data.error);
      }
    } catch (err: any) {
      setAiRecResult({ error: err.message });
    } finally {
      setAiLoading(false);
    }
  };

  // Generate sensory Audio virtual tour description on details modal
  const handleGenerateAiTour = async (propertyId: string) => {
    setTourLoading(true);
    setAiTourText("");

    try {
      const res = await fetch("/api/ai/tour", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ propertyId }),
      });

      const data = await res.json();
      if (res.ok) {
        setAiTourText(data.tourText);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setTourLoading(false);
    }
  };

  // Process booking visitation form
  const handleBookVisitSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) {
      setAuthInitialTab("login");
      setAuthModalOpen(true);
      return;
    }

    if (!bookingDate) {
      setBookingFeedback("Please pick a valid calendar date.");
      return;
    }

    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: currentUser.id,
          userName: currentUser.name,
          userPhone: currentUser.phone,
          userEmail: currentUser.email,
          propertyId: selectedProperty?.id,
          propertyTitle: selectedProperty?.title,
          visitDate: bookingDate,
          notes: bookingNotes,
        }),
      });

      if (res.ok) {
        setBookingFeedback("✓ Your site walkthrough visit has been booked! The agent will approve or schedule soon.");
        setBookingDate("");
        setBookingNotes("");
        setTimeout(() => setBookingFeedback(""), 6000);
      }
    } catch (err) {
      setBookingFeedback("Booking failure, please check connection.");
    }
  };

  // Submit reviews
  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) {
      setAuthInitialTab("login");
      setAuthModalOpen(true);
      return;
    }

    if (!activeReviewComment.trim()) return;

    try {
      const res = await fetch(`/api/properties/${selectedProperty?.id}/reviews`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: currentUser.id,
          userName: currentUser.name,
          rating: activeReviewRating,
          comment: activeReviewComment,
        }),
      });

      if (res.ok) {
        setReviewFeedback("✓ Thank you! Your review was successfully published.");
        setActiveReviewComment("");
        // Reload details to capture review updates
        const updatedPropRes = await fetch(`/api/properties/${selectedProperty?.id}`);
        if (updatedPropRes.ok) {
          setSelectedProperty(await updatedPropRes.json());
        }
        setTimeout(() => setReviewFeedback(""), 4000);
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Razorpay secure transaction gateway simulation
  const handleRazorpayDepositSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) {
      setAuthInitialTab("login");
      setAuthModalOpen(true);
      return;
    }

    if (!payAmount || Number(payAmount) <= 0) return;

    setPaymentLoading(true);
    setPaymentSuccess(false);

    // Simulate standard payment handshakes
    setTimeout(async () => {
      try {
        const res = await fetch("/api/payments", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            userId: currentUser.id,
            userName: currentUser.name,
            amount: Number(payAmount),
            propertyId: selectedProperty?.id,
            propertyTitle: selectedProperty?.title,
          }),
        });

        if (res.ok) {
          setPaymentSuccess(true);
          setPayAmount("");
        }
      } catch (err) {
        console.error(err);
      } finally {
        setPaymentLoading(false);
      }
    }, 2000);
  };

  // Contact form submission
  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName || !contactEmail || !contactMsg) return;

    setContactFeedback("📨 Message dispatched successfully! Our premium response team will dial or mail you within 2 business hours.");
    setContactName("");
    setContactEmail("");
    setContactPhone("");
    setContactMsg("");
    setTimeout(() => setContactFeedback(""), 8000);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 transition-colors duration-300">
      {/* Navbar Header */}
      <Navbar
        currentUser={currentUser}
        onLogout={handleLogout}
        onOpenAuth={(tab) => {
          setAuthInitialTab(tab);
          setAuthModalOpen(true);
        }}
        currentLang={currentLang}
        setLang={setLang}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        t={t}
      />

      {/* Dynamic Route Pages Display */}
      <main className="flex-grow">
        {/* PAGE 1: HOME */}
        {activeTab === "home" && (
          <div className="space-y-16 pb-16 animate-fade-in">
            {/* Hero banner search */}
            <HomeHero cms={cms} onSearch={handleHomeSearch} t={t} />



            {/* Main Content Grid: Featured Properties */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="space-y-6">
                <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
                  <div className="space-y-0.5">
                    <h2 className="text-xs font-bold uppercase tracking-wider text-[#3B82F6] dark:text-blue-400">
                      {t("featuredTitle")}
                    </h2>
                    <p className="text-[11px] text-slate-400 dark:text-slate-500 font-medium">
                      {t("featuredSubtitle")}
                    </p>
                  </div>
                  <button
                    onClick={() => setActiveTab("properties")}
                    className="text-xs font-extrabold uppercase tracking-wider text-[#3B82F6] hover:text-blue-700 flex items-center gap-1 transition-colors"
                  >
                    <span>View All</span>
                    <span>&rarr;</span>
                  </button>
                </div>

                {properties.length === 0 ? (
                  <div className="flex justify-center py-12">
                    <Loader className="w-8 h-8 animate-spin text-[#3B82F6]" />
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {properties.slice(0, 4).map((property) => (
                      <PropertyCard
                        key={property.id}
                        property={property}
                        isSaved={currentUser ? currentUser.savedProperties.includes(property.id) : false}
                        onToggleSave={handleToggleSaveProperty}
                        onSelect={(p) => setSelectedProperty(p)}
                        onToggleCompare={handleToggleCompare}
                        isCompared={!!comparePool.find((item) => item.id === property.id)}
                        t={t}
                      />
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Testimonials area */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 bg-slate-100/50 dark:bg-slate-900/30 rounded-3xl py-12">
              <div className="text-center mb-10 space-y-2">
                <h2 className="font-display text-2xl font-extrabold text-slate-900 dark:text-white">Customer Endorsements</h2>
                <p className="text-xs text-slate-500">Verified platform feedback from home buyers and corporate developers</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  {
                    name: "Saurabh Maurya",
                    role: "Tech Lead, Mumbai",
                    quote: "The zero brokerage and RERA verification made purchasing our duplex flat incredibly simple. The AI Advisor answered our mortgage rate questions perfectly!",
                    stars: 5,
                  },
                  {
                    name: "Preeti Singh",
                    role: "Investor, Delhi NCR",
                    quote: "The side-by-side properties comparison drawer saved me hours of manual excel sheet drafting. It is highly streamlined and responsive.",
                    stars: 5,
                  },
                  {
                    name: "Vikram Malhotra",
                    role: "VP Operations, Gurgaon",
                    quote: "Secured our Whitefield startup commercial workspace within just 3 days on lease. Highly professional service with clear digital receipt invoices.",
                    stars: 4,
                  },
                ].map((testimonial, index) => (
                  <div
                    key={index}
                    className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-5 rounded-2xl shadow-xs space-y-3"
                  >
                    <div className="flex items-center gap-1 text-amber-400">
                      {Array.from({ length: testimonial.stars }).map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    <p className="text-slate-600 dark:text-slate-300 text-xs italic leading-relaxed">
                      "{testimonial.quote}"
                    </p>
                    <div className="pt-2">
                      <h4 className="font-bold text-xs text-slate-900 dark:text-white">{testimonial.name}</h4>
                      <p className="text-[10px] text-slate-400">{testimonial.role}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* PAGE 2: PROPERTIES LISTINGS */}
        {activeTab === "properties" && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-fade-in">
            <div className="flex flex-col lg:flex-row gap-8">
              {/* Sidebar Filters */}
              <div className="w-full lg:w-72 shrink-0 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-5 space-y-6 h-max shadow-xs">
                <div>
                  <h3 className="font-display font-bold text-slate-900 dark:text-white text-base">Filter Properties</h3>
                  <p className="text-[10px] text-slate-400">Instant database querying parameters</p>
                </div>

                <div className="space-y-4">
                  {/* Search text filter */}
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">Free Text Search</label>
                    <div className="relative">
                      <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
                      <input
                        type="text"
                        placeholder="Search title, street, city..."
                        value={filterSearch}
                        onChange={(e) => setFilterSearch(e.target.value)}
                        className="w-full bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 rounded-xl pl-9 pr-3 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-blue-500"
                      />
                    </div>
                  </div>

                  {/* Contract Type Tabs */}
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">Contract Type</label>
                    <div className="grid grid-cols-3 gap-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl text-center text-xs font-semibold">
                      {(["all", "buy", "rent"] as const).map((tType) => (
                        <button
                          key={tType}
                          onClick={() => setFilterType(tType)}
                          className={`py-1.5 rounded-lg capitalize cursor-pointer transition-colors ${
                            filterType === tType
                              ? "bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow-sm"
                              : "text-slate-500 hover:text-slate-800"
                          }`}
                        >
                          {tType}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* City Selector */}
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">{t("city")}</label>
                    <select
                      value={filterCity}
                      onChange={(e) => setFilterCity(e.target.value)}
                      className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs"
                    >
                      <option value="">{t("selAllCities")}</option>
                      <option value="Mumbai">Mumbai</option>
                      <option value="Delhi">Delhi</option>
                      <option value="Gurgaon">Gurgaon</option>
                      <option value="Pune">Pune</option>
                      <option value="Bangalore">Bangalore</option>
                    </select>
                  </div>

                  {/* Property Type */}
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">{t("propType")}</label>
                    <select
                      value={filterPropType}
                      onChange={(e) => setFilterPropType(e.target.value)}
                      className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs"
                    >
                      <option value="">{t("selAllTypes")}</option>
                      <option value="apartment">Apartment</option>
                      <option value="house">House</option>
                      <option value="villa">Luxury Villa</option>
                      <option value="commercial">Commercial Site</option>
                    </select>
                  </div>

                  {/* Furnishing */}
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">Furnished Level</label>
                    <select
                      value={filterFurnished}
                      onChange={(e) => setFilterFurnished(e.target.value)}
                      className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs"
                    >
                      <option value="">All levels</option>
                      <option value="fully">Fully Furnished</option>
                      <option value="semi">Semi Furnished</option>
                      <option value="unfurnished">Unfurnished</option>
                    </select>
                  </div>

                  {/* Min / Max Price slider range */}
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">Min Price</label>
                      <input
                        type="number"
                        placeholder="e.g. 50,000"
                        value={filterMinPrice}
                        onChange={(e) => setFilterMinPrice(e.target.value)}
                        className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-1.5 text-xs focus:ring-1 focus:ring-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">Max Price</label>
                      <input
                        type="number"
                        placeholder="e.g. 50,000,000"
                        value={filterMaxPrice}
                        onChange={(e) => setFilterMaxPrice(e.target.value)}
                        className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-1.5 text-xs focus:ring-1 focus:ring-blue-500"
                      />
                    </div>
                  </div>

                  {/* Bed Rooms BHK filter */}
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">Bedrooms BHK</label>
                    <select
                      value={filterBedrooms}
                      onChange={(e) => setFilterBedrooms(e.target.value)}
                      className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs"
                    >
                      <option value="">Any room layout</option>
                      <option value="2">2+ BHK</option>
                      <option value="3">3+ BHK</option>
                      <option value="4">4+ BHK</option>
                    </select>
                  </div>

                  {/* Sorter Selector */}
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">Sort Listings</label>
                    <select
                      value={filterSort}
                      onChange={(e) => setFilterSort(e.target.value)}
                      className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs"
                    >
                      <option value="newest">Newest Listed</option>
                      <option value="priceAsc">Price: Low to High</option>
                      <option value="priceDesc">Price: High to Low</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Listings Output Grid Column */}
              <div className="flex-grow space-y-6">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 text-xs text-slate-400 border-b border-slate-100 dark:border-slate-800 pb-3">
                  <span>Showing <strong>{filteredProperties.length}</strong> matching verified listings</span>
                  
                  {/* View Mode Switcher */}
                  <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800/80 p-1 rounded-lg border border-slate-200/50 dark:border-slate-700/50">
                    <button
                      onClick={() => setViewMode("grid")}
                      className={`px-3 py-1 text-[10px] font-bold uppercase tracking-wider rounded-md transition-all cursor-pointer ${
                        viewMode === "grid"
                          ? "bg-[#3B82F6] text-white shadow-sm"
                          : "text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white"
                      }`}
                    >
                      Card Grid
                    </button>
                    <button
                      onClick={() => setViewMode("map")}
                      className={`px-3 py-1 text-[10px] font-bold uppercase tracking-wider rounded-md transition-all cursor-pointer flex items-center gap-1 ${
                        viewMode === "map"
                          ? "bg-[#3B82F6] text-white shadow-sm"
                          : "text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white"
                      }`}
                    >
                      <span className="w-1.5 h-1.5 bg-amber-400 rounded-full animate-ping" />
                      Map Heatmap
                    </button>
                  </div>
                </div>

                {viewMode === "map" ? (
                  <ListingMap
                    properties={filteredProperties}
                    filterCity={filterCity}
                    onSelectProperty={(item) => setSelectedProperty(item)}
                    comparePool={comparePool}
                    onToggleCompare={handleToggleCompare}
                    currentUserSaved={currentUser ? currentUser.savedProperties : []}
                    onToggleSave={handleToggleSaveProperty}
                  />
                ) : filteredProperties.length === 0 ? (
                  <div className="py-24 text-center text-slate-400 font-medium text-xs bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl">
                    No properties match your active search criteria. Try modifying filter sliders or keyword definitions.
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {filteredProperties.map((p) => (
                      <PropertyCard
                        key={p.id}
                        property={p}
                        isSaved={currentUser ? currentUser.savedProperties.includes(p.id) : false}
                        onToggleSave={handleToggleSaveProperty}
                        onSelect={(item) => setSelectedProperty(item)}
                        onToggleCompare={handleToggleCompare}
                        isCompared={!!comparePool.find((item) => item.id === p.id)}
                        t={t}
                      />
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* PAGE 3: ABOUT US */}
        {activeTab === "about" && (
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10 animate-fade-in text-xs sm:text-sm">
            <div className="text-center space-y-3">
              <span className="text-blue-600 dark:text-blue-400 font-extrabold uppercase text-[10px] bg-blue-50 dark:bg-slate-900 px-3 py-1 rounded-full">
                Corporate Profile
              </span>
              <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">Our Story & Mission</h2>
              <p className="text-slate-500 max-w-xl mx-auto">
                Established with a vision to streamline property acquisitions in metropolitan India, Shaurya Estates merges modern cloud architecture with verified real estate transactions.
              </p>
            </div>

            <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-6 rounded-2xl shadow-sm leading-relaxed space-y-4">
              <p>
                At Shaurya Estates, we prioritize <strong>Transparency, Security, and Scalability</strong> above all. Traditional property acquisitions are frequently plagued by high brokerage fees, untrusted listing descriptions, and complex legal documentations. Shaurya Estates solves this by enforcing:
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li><strong>100% RERA verified</strong> listings directory.</li>
                <li><strong>Direct zero-brokerage</strong> deals straight from validated builders and owners.</li>
                <li><strong>Multi-factor SMS OTP</strong> validations and encrypted profile credentials under strict safety standards.</li>
                <li><strong>Secure, compliant bookings</strong> deposit tokens processed natively via industry-standard Razorpay APIs.</li>
                <li>Advanced server-side <strong>Google Gemini integration</strong> providing poetry-inspired immersive virtual audio walkthroughs and smart advisor chatbot answering loan options instantly.</li>
              </ul>
            </div>

            {/* Team Board Bento */}
            <div className="space-y-4">
              <h3 className="font-display font-bold text-center text-slate-900 dark:text-white text-base">Executive Board</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 bg-white dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800 flex items-center gap-4">
                  <img
                    src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
                    alt="Saurabh Maurya"
                    className="w-12 h-12 rounded-full object-cover shrink-0"
                  />
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white text-xs">Saurabh Maurya</h4>
                    <p className="text-[10px] text-slate-400">Chief Executive & Founder</p>
                  </div>
                </div>
                <div className="p-4 bg-white dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800 flex items-center gap-4">
                  <img
                    src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
                    alt="Rahul Sharma"
                    className="w-12 h-12 rounded-full object-cover shrink-0"
                  />
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white text-xs">Rahul Sharma</h4>
                    <p className="text-[10px] text-slate-400">Chief Operating Officer</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* PAGE 4: CONTACT US */}
        {activeTab === "contact" && (
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-fade-in text-xs sm:text-sm">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
              {/* Left Contact fields */}
              <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-4">
                <div>
                  <h3 className="font-display font-bold text-slate-900 dark:text-white text-base">Direct Message</h3>
                  <p className="text-[10px] text-slate-400">Leave your requirements and get instant advisor callbacks</p>
                </div>

                {contactFeedback && (
                  <div className="bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900/50 text-emerald-700 dark:text-emerald-300 p-3.5 rounded-xl text-xs">
                    {contactFeedback}
                  </div>
                )}

                <form onSubmit={handleContactSubmit} className="space-y-3">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wide mb-1">Your Full Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Saurabh Maurya"
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white rounded-xl px-3 py-2 text-xs focus:ring-1 focus:ring-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wide mb-1">Email Address</label>
                    <input
                      type="email"
                      required
                      placeholder="name@shaurya.com"
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white rounded-xl px-3 py-2 text-xs focus:ring-1 focus:ring-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wide mb-1">Telephone Number</label>
                    <input
                      type="text"
                      placeholder="e.g. +91 99999 88888"
                      value={contactPhone}
                      onChange={(e) => setContactPhone(e.target.value)}
                      className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white rounded-xl px-3 py-2 text-xs focus:ring-1 focus:ring-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wide mb-1">Your Message Requirements</label>
                    <textarea
                      rows={3}
                      required
                      placeholder="I am looking for a 3 BHK duplex penthouse..."
                      value={contactMsg}
                      onChange={(e) => setContactMsg(e.target.value)}
                      className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white rounded-xl px-3 py-2 text-xs focus:ring-1 focus:ring-blue-500"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs py-2.5 rounded-xl cursor-pointer shadow-md transition-colors"
                  >
                    Send Query Message
                  </button>
                </form>
              </div>

              {/* Right corporate branch lists */}
              <div className="space-y-6">
                <div>
                  <h3 className="font-display font-extrabold text-slate-900 dark:text-white text-base">Corporate HQ Office</h3>
                  <p className="text-slate-500 text-xs mt-1">Visit us physically for verified legal documentations review</p>
                </div>

                <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-5 space-y-4">
                  <div className="flex gap-3">
                    <MapPin className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-bold text-slate-900 dark:text-white text-xs">BKC Branch, Mumbai</h4>
                      <p className="text-xs text-slate-500 mt-1">Level 5, Shaurya Heights, BKC Commercial Wing, Mumbai, Maharashtra 400051</p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <Phone className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-bold text-slate-900 dark:text-white text-xs">Hotline support</h4>
                      <p className="text-xs text-slate-500 mt-1">+91 99999 88888 / +91 22 8374 8329</p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <Mail className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-bold text-slate-900 dark:text-white text-xs">Email Desk</h4>
                      <p className="text-xs text-slate-500 mt-1">support@shauryaestates.com</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* PAGE 5: DASHBOARDS */}
        {activeTab === "dashboard" && currentUser && (
          <div className="animate-fade-in">
            {currentUser.role === "admin" && (
              <AdminPanel
                currentUser={currentUser}
                properties={properties}
                onRefreshProperties={fetchPropertiesAndConfig}
                t={t}
              />
            )}

            {currentUser.role === "agent" && (
              <AgentDashboard
                currentUser={currentUser}
                properties={properties}
                onRefreshProperties={fetchPropertiesAndConfig}
                t={t}
              />
            )}

            {currentUser.role === "buyer" && (
              <UserDashboard
                currentUser={currentUser}
                onUpdateProfile={handleUpdateProfile}
                properties={properties}
                onSelectProperty={(p) => setSelectedProperty(p)}
                t={t}
              />
            )}
          </div>
        )}
      </main>

      {/* Floating compare Drawer panel */}
      <CompareDrawer
        comparedProperties={comparePool}
        onRemove={handleRemoveCompare}
        onClear={handleClearCompare}
        onSelect={(p) => setSelectedProperty(p)}
      />



      {/* Auth Modals login/register */}
      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        onLoginSuccess={handleLoginSuccess}
        initialTab={authInitialTab}
      />

      {/* Full-screen specifications popup detail modal */}
      {selectedProperty && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4">
          <div className="bg-white dark:bg-slate-900 max-w-4xl w-full rounded-3xl overflow-hidden shadow-2xl border border-slate-100 dark:border-slate-800 animate-scale-up max-h-[90vh] flex flex-col">
            {/* Header */}
            <div className="bg-slate-900 text-white px-6 py-4 flex justify-between items-center shrink-0 border-b border-slate-800">
              <div>
                <h3 className="font-display font-extrabold text-sm sm:text-base line-clamp-1">{selectedProperty.title}</h3>
                <p className="text-[10px] text-slate-400 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-blue-400" />
                  <span>{selectedProperty.address}</span>
                </p>
              </div>
              <button
                onClick={() => {
                  setSelectedProperty(null);
                  setAiTourText("");
                }}
                className="text-slate-400 hover:text-white p-1 rounded-full hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable details body */}
            <div className="flex-1 overflow-y-auto p-6 space-y-8 text-xs sm:text-sm">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
                {/* Left gallery images & description */}
                <div className="space-y-4">
                  {/* Image slides */}
                  <div className="relative h-64 overflow-hidden rounded-2xl bg-slate-100 dark:bg-slate-800 shadow-inner">
                    <img
                      src={selectedProperty.images[0]}
                      alt={selectedProperty.title}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Summary labels */}
                  <div className="grid grid-cols-4 gap-2 text-center text-[10px] font-semibold text-slate-600 dark:text-slate-300">
                    <div className="bg-slate-50 dark:bg-slate-800/60 p-2 rounded-xl">
                      <span className="block text-slate-400 text-[9px] uppercase">RERA ID</span>
                      <strong>VERIFIED</strong>
                    </div>
                    <div className="bg-slate-50 dark:bg-slate-800/60 p-2 rounded-xl">
                      <span className="block text-slate-400 text-[9px] uppercase">Rooms</span>
                      <strong>{selectedProperty.bedrooms} BHK</strong>
                    </div>
                    <div className="bg-slate-50 dark:bg-slate-800/60 p-2 rounded-xl">
                      <span className="block text-slate-400 text-[9px] uppercase">Area Size</span>
                      <strong>{selectedProperty.area} sqft</strong>
                    </div>
                    <div className="bg-slate-50 dark:bg-slate-800/60 p-2 rounded-xl">
                      <span className="block text-slate-400 text-[9px] uppercase">Furnishing</span>
                      <strong className="capitalize">{selectedProperty.furnished}</strong>
                    </div>
                  </div>

                  {/* Description text */}
                  <div className="space-y-1.5 leading-relaxed">
                    <h4 className="font-bold text-slate-900 dark:text-white">Listing Overview</h4>
                    <p className="text-slate-500 dark:text-slate-400 text-xs">{selectedProperty.description}</p>
                  </div>

                  {/* Amenities List */}
                  <div className="space-y-2">
                    <h4 className="font-bold text-slate-900 dark:text-white">Verified Amenities</h4>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-[10px] text-slate-600 dark:text-slate-300 font-medium">
                      {["Private Balcony", "High-Tech Access Control", "Dual Parking Slots", "Concealed Sanitary Pipes", "Modular Quartz Kitchen", "CCTV Society Guard"].map((amenity, index) => (
                        <div key={index} className="flex items-center gap-1.5 bg-slate-50 dark:bg-slate-800 px-2.5 py-1.5 rounded-lg border border-slate-100 dark:border-slate-700/40">
                          <CheckCircle className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                          <span>{amenity}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Interactive Mortgage Calculator */}
                  {selectedProperty.type === "buy" && (
                    <MortgageCalculator initialPrice={selectedProperty.price} />
                  )}
                </div>

                {/* Right sidebar schedule form & Razorpay payment & AI sensory tour */}
                <div className="space-y-6">
                  {/* Immersive AI Tour Generator */}
                  <div className="bg-gradient-to-r from-blue-900 to-indigo-950 border border-blue-800/40 p-4 rounded-2xl text-white relative overflow-hidden">
                    <div className="relative z-10 space-y-2">
                      <span className="bg-amber-500/20 border border-amber-500/30 text-amber-300 text-[9px] font-extrabold uppercase px-2 py-0.5 rounded-full tracking-wider inline-flex items-center gap-1">
                        <Brain className="w-3.5 h-3.5" /> Gemini Sensory Engine
                      </span>
                      <h4 className="font-display font-bold text-xs text-white">Interactive Walkthrough Virtual Tour</h4>
                      <p className="text-[10px] text-slate-300 leading-normal">
                        Let Shaurya Estates AI construct a sensory-focused poetic audio walkthrough tour detailing every room.
                      </p>

                      <button
                        type="button"
                        onClick={() => handleGenerateAiTour(selectedProperty.id)}
                        disabled={tourLoading}
                        className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-extrabold text-[10px] px-4 py-1.5 rounded-lg flex items-center gap-1 cursor-pointer transition-colors"
                      >
                        {tourLoading ? <Loader className="w-3.5 h-3.5 animate-spin" /> : <Sparkles className="w-3.5 h-3.5" />}
                        <span>Generate AI Sensory Tour</span>
                      </button>

                      {aiTourText && (
                        <div className="bg-white/5 border border-white/10 rounded-xl p-3 text-[11px] leading-relaxed text-slate-200 animate-scale-up font-medium">
                          {aiTourText}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Visit scheduler calendar form */}
                  <div className="bg-slate-50 dark:bg-slate-950/40 border border-slate-100 dark:border-slate-800 p-4 rounded-2xl space-y-3">
                    <h4 className="font-bold text-slate-900 dark:text-white">Schedule Walkthrough Visit</h4>
                    {bookingFeedback && (
                      <div className="bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900/50 text-emerald-700 dark:text-emerald-300 p-2.5 rounded-xl text-xs">
                        {bookingFeedback}
                      </div>
                    )}
                    <form onSubmit={handleBookVisitSubmit} className="space-y-3">
                      <div>
                        <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wide mb-1">Select Date</label>
                        <input
                          type="date"
                          required
                          value={bookingDate}
                          onChange={(e) => setBookingDate(e.target.value)}
                          className="w-full bg-white dark:bg-slate-900 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-1.5 text-xs focus:ring-1 focus:ring-blue-500 cursor-pointer"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wide mb-1">Special Visit Notes</label>
                        <textarea
                          rows={2}
                          placeholder="Would like to inspect sanitary fittings and balcony view..."
                          value={bookingNotes}
                          onChange={(e) => setBookingNotes(e.target.value)}
                          className="w-full bg-white dark:bg-slate-900 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-1.5 text-xs focus:ring-1 focus:ring-blue-500"
                        />
                      </div>
                      <button
                        type="submit"
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs py-2 rounded-xl cursor-pointer"
                      >
                        Request Visit Schedule
                      </button>
                    </form>
                  </div>

                  {/* Razorpay Token Deposit Checkout panel */}
                  <div className="bg-slate-50 dark:bg-slate-950/40 border border-slate-100 dark:border-slate-800 p-4 rounded-2xl space-y-3">
                    <h4 className="font-bold text-slate-900 dark:text-white">Secure Token Deposit</h4>
                    <p className="text-[10px] text-slate-400 leading-normal">
                      Initiate down-payment or security token deposits via Razorpay to hold ownership prioritization.
                    </p>

                    {paymentSuccess ? (
                      <div className="bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900/50 text-emerald-700 dark:text-emerald-300 p-3 rounded-xl text-xs flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <div>
                          <span className="font-bold block">✓ Transaction Approved!</span>
                          Receipt generated in dashboard payments feed.
                        </div>
                      </div>
                    ) : (
                      <form onSubmit={handleRazorpayDepositSubmit} className="space-y-3">
                        <div>
                          <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wide mb-1">Deposit Amount (Rs.)</label>
                          <input
                            type="number"
                            required
                            placeholder="e.g. 15,000"
                            value={payAmount}
                            onChange={(e) => setPayAmount(e.target.value)}
                            className="w-full bg-white dark:bg-slate-900 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-1.5 text-xs focus:ring-1 focus:ring-blue-500"
                          />
                        </div>

                        <button
                          type="submit"
                          disabled={paymentLoading || !payAmount}
                          className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-bold text-xs py-2 rounded-xl flex items-center justify-center gap-1.5 cursor-pointer shadow-sm"
                        >
                          {paymentLoading ? (
                            <>
                              <Loader className="w-3.5 h-3.5 animate-spin" />
                              <span>Contacting Razorpay Gateway...</span>
                            </>
                          ) : (
                            <>
                              <CreditCard className="w-3.5 h-3.5" />
                              <span>Simulate Razorpay Payment</span>
                            </>
                          )}
                        </button>
                      </form>
                    )}
                  </div>

                  {/* Reviews & Ratings publisher panel */}
                  <div className="space-y-3 border-t border-slate-100 dark:border-slate-800 pt-4">
                    <h4 className="font-bold text-slate-900 dark:text-white">Community Reviews</h4>

                    {selectedProperty.reviews && selectedProperty.reviews.length > 0 ? (
                      <div className="space-y-3 max-h-[220px] overflow-y-auto pr-1">
                        {selectedProperty.reviews.map((rev) => (
                          <div key={rev.id} className="p-3 bg-slate-50 dark:bg-slate-950/20 border border-slate-100 dark:border-slate-800 rounded-xl text-xs space-y-1">
                            <div className="flex justify-between items-center">
                              <span className="font-bold text-slate-900 dark:text-white">{rev.userName}</span>
                              <div className="flex items-center gap-0.5 text-amber-400">
                                {Array.from({ length: rev.rating }).map((_, i) => (
                                  <Star key={i} className="w-3 h-3 fill-amber-400" />
                                ))}
                              </div>
                            </div>
                            <p className="text-slate-500 leading-normal italic text-[11px]">"{rev.comment}"</p>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-[10px] text-slate-400">No reviews posted yet. Be the first to publish your feedback!</p>
                    )}

                    {/* Publish review form */}
                    {reviewFeedback && (
                      <div className="bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900/50 text-emerald-700 dark:text-emerald-300 p-2 py-1.5 rounded-lg text-[10px]">
                        {reviewFeedback}
                      </div>
                    )}
                    <form onSubmit={handleReviewSubmit} className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                      <div className="flex justify-between items-center">
                        <span className="text-[10px] font-bold text-slate-400 uppercase">Your Rating:</span>
                        <div className="flex gap-1">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <button
                              key={star}
                              type="button"
                              onClick={() => setActiveReviewRating(star)}
                              className="cursor-pointer"
                            >
                              <Star className={`w-3.5 h-3.5 ${star <= activeReviewRating ? "fill-amber-400 text-amber-400" : "text-slate-300"}`} />
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="flex gap-1">
                        <input
                          type="text"
                          required
                          placeholder="Write comment..."
                          value={activeReviewComment}
                          onChange={(e) => setActiveReviewComment(e.target.value)}
                          className="flex-1 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white rounded-xl px-2.5 py-1.5 text-xs focus:ring-1 focus:ring-blue-500"
                        />
                        <button
                          type="submit"
                          className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-[10px] px-3.5 rounded-xl cursor-pointer"
                        >
                          Submit
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
              </div>
            </div>

            {/* Modal Footer Controls */}
            <div className="bg-slate-50 dark:bg-slate-950/20 border-t border-slate-100 dark:border-slate-800 px-6 py-4 flex justify-between items-center shrink-0">
              <div className="text-xs text-slate-500 font-semibold flex items-center gap-2">
                <span>Listed Owner: <strong>{selectedProperty.ownerName}</strong></span>
                <span>&bull;</span>
                <span>📞 {selectedProperty.ownerPhone}</span>
              </div>
              <button
                onClick={() => {
                  setSelectedProperty(null);
                  setAiTourText("");
                }}
                className="bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs px-4 py-1.5 rounded-xl cursor-pointer"
              >
                Close Specifications
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Footer Copyright */}
      <Footer t={t} />
    </div>
  );
}
