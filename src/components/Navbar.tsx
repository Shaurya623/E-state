/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Home, User as UserIcon, LogOut, ShieldAlert, FileCode, Landmark, Languages, Sun, Moon, Menu, X, Brain } from "lucide-react";
import { User } from "../types";

interface NavbarProps {
  currentUser: User | null;
  onLogout: () => void;
  onOpenAuth: (initialTab: "login" | "register") => void;
  currentLang: "en" | "hi";
  setLang: (lang: "en" | "hi") => void;
  darkMode: boolean;
  setDarkMode: (dark: boolean) => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  t: (key: string) => string;
}

export default function Navbar({
  currentUser,
  onLogout,
  onOpenAuth,
  currentLang,
  setLang,
  darkMode,
  setDarkMode,
  activeTab,
  setActiveTab,
  t,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  return (
    <nav className="sticky top-0 z-40 bg-[#0F172A] text-white border-b border-slate-800/80 backdrop-blur-md transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo & Brand */}
          <div className="flex items-center gap-6">
            <button
              onClick={() => {
                setActiveTab("home");
                setMobileMenuOpen(false);
              }}
              className="flex items-center gap-2 font-sans text-xl font-extrabold tracking-tight text-white cursor-pointer"
            >
              <div className="p-1.5 bg-[#3B82F6] text-white rounded-md shadow-sm">
                <Landmark className="w-4 h-4" />
              </div>
              <span className="tracking-tighter uppercase">
                Shaurya<span className="text-[#3B82F6]">Estates</span>
              </span>
            </button>

            {/* Desktop Navigation */}
            <div className="hidden md:flex md:space-x-1">
              {[
                { id: "home", label: t("navHome") },
                { id: "properties", label: t("navProperties") },
                { id: "about", label: t("navAbout") },
                { id: "contact", label: t("navContact") },
              ].map((link) => (
                <button
                  key={link.id}
                  onClick={() => setActiveTab(link.id)}
                  className={`px-3 py-1.5 text-xs font-bold rounded-md transition-colors cursor-pointer ${
                    activeTab === link.id
                      ? "text-white bg-white/15"
                      : "text-slate-300 hover:text-white hover:bg-white/5"
                  }`}
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          {/* Desktop Right items */}
          <div className="hidden md:flex items-center gap-4">


            {/* Lang Switch */}
            <button
              onClick={() => setLang(currentLang === "en" ? "hi" : "en")}
              className="p-1.5 text-slate-300 hover:text-white rounded-md hover:bg-white/5 transition-colors cursor-pointer flex items-center gap-1 text-[11px] font-semibold"
              title="Switch Language"
            >
              <Languages className="w-3.5 h-3.5" />
              <span>{currentLang === "en" ? "Hindi" : "English"}</span>
            </button>

            {/* Dark Mode Toggle */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-1.5 text-slate-300 hover:text-white rounded-md hover:bg-white/5 transition-colors cursor-pointer"
              title="Toggle Theme"
            >
              {darkMode ? <Sun className="w-3.5 h-3.5 text-amber-400" /> : <Moon className="w-3.5 h-3.5" />}
            </button>

            {/* Auth / Dashboards */}
            {currentUser ? (
              <div className="flex items-center gap-2 border-l border-slate-800 pl-4">
                {/* Role Badge */}
                <span className="px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded bg-blue-500/20 text-blue-300">
                  {currentUser.role === "admin" ? "Admin" : currentUser.role === "agent" ? "Agent" : "Buyer"}
                </span>

                <button
                  onClick={() => setActiveTab("dashboard")}
                  className={`flex items-center gap-2 px-2.5 py-1.5 rounded-md text-xs font-bold transition-all cursor-pointer ${
                    activeTab === "dashboard"
                      ? "text-white bg-white/15"
                      : "text-slate-300 hover:bg-white/5"
                  }`}
                >
                  <img
                    src={currentUser.image}
                    alt={currentUser.name}
                    className="w-5 h-5 rounded-full border border-slate-700 object-cover"
                  />
                  <span>{currentUser.name.split(" ")[0]}</span>
                </button>

                <button
                  onClick={onLogout}
                  className="p-1.5 text-red-400 hover:text-red-300 hover:bg-red-950/20 rounded-md transition-colors cursor-pointer"
                  title="Logout"
                >
                  <LogOut className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2 border-l border-slate-800 pl-4">
                <button
                  onClick={() => onOpenAuth("login")}
                  className="px-3 py-1.5 text-xs font-bold text-slate-300 hover:text-white rounded-md hover:bg-white/5 transition-colors cursor-pointer"
                >
                  {t("btnLogin")}
                </button>
                <button
                  onClick={() => onOpenAuth("register")}
                  className="px-3 py-1.5 text-xs font-bold text-white bg-[#3B82F6] hover:bg-blue-600 rounded-md transition-all cursor-pointer shadow-sm"
                >
                  {t("btnRegister")}
                </button>
              </div>
            )}
          </div>

          {/* Mobile hamburger button */}
          <div className="flex items-center md:hidden gap-2">
            <button
              onClick={() => setLang(currentLang === "en" ? "hi" : "en")}
              className="p-1.5 text-slate-500 dark:text-slate-400"
            >
              <Languages className="w-4 h-4" />
            </button>
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-1.5 text-slate-500 dark:text-slate-400"
            >
              {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 pt-2 pb-4 space-y-1">
          {[
            { id: "home", label: t("navHome") },
            { id: "properties", label: t("navProperties") },
            { id: "about", label: t("navAbout") },
            { id: "contact", label: t("navContact") },
          ].map((link) => (
            <button
              key={link.id}
              onClick={() => {
                setActiveTab(link.id);
                setMobileMenuOpen(false);
              }}
              className={`block w-full text-left px-3 py-2 text-base font-medium rounded-lg transition-colors cursor-pointer ${
                activeTab === link.id
                  ? "text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-slate-800/80"
                  : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-800/40"
              }`}
            >
              {link.label}
            </button>
          ))}

          {currentUser && (
            <button
              onClick={() => {
                setActiveTab("dashboard");
                setMobileMenuOpen(false);
              }}
              className={`block w-full text-left px-3 py-2 text-base font-medium rounded-lg transition-colors cursor-pointer ${
                activeTab === "dashboard"
                  ? "text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-slate-800"
                  : "text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
              }`}
            >
              👤 {currentUser.name} ({currentUser.role})
            </button>
          )}

          <div className="pt-4 border-t border-slate-200 dark:border-slate-700 flex flex-col gap-2">
            {currentUser ? (
              <button
                onClick={() => {
                  onLogout();
                  setMobileMenuOpen(false);
                }}
                className="flex items-center justify-center gap-2 w-full px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-50 dark:hover:bg-red-950/20 rounded-lg transition-colors cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                <span>{t("logout")}</span>
              </button>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => {
                    onOpenAuth("login");
                    setMobileMenuOpen(false);
                  }}
                  className="px-4 py-2 text-center text-sm font-medium text-slate-700 dark:text-slate-200 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 rounded-lg cursor-pointer"
                >
                  {t("btnLogin")}
                </button>
                <button
                  onClick={() => {
                    onOpenAuth("register");
                    setMobileMenuOpen(false);
                  }}
                  className="px-4 py-2 text-center text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-sm cursor-pointer"
                >
                  {t("btnRegister")}
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
