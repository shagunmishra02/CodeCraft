import React from "react";
import { LogOut, Flame, Database, Award, Sparkles, BookOpen, User, Trophy } from "lucide-react";
import { UserProfile } from "../types.ts";

interface NavbarProps {
  user: UserProfile;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onLogout: () => void;
}

export default function Navbar({ user, activeTab, setActiveTab, onLogout }: NavbarProps) {
  const tabs = [
    { id: "dashboard", label: "Dashboard", icon: BookOpen },
    { id: "quiz", label: "Quiz System", icon: Database },
    { id: "tutor", label: "AI Tutor Support", icon: Sparkles },
    { id: "recommendations", label: "Custom Roadmap", icon: Award },
    { id: "leaderboard", label: "Leaderboard", icon: Trophy }
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-white/10 bg-[#0A0A0B]/90 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded bg-blue-600 shadow-lg shadow-blue-500/20">
              <span className="font-sans text-base font-extrabold text-white tracking-tighter">CC</span>
            </div>
            <div>
              <span className="font-sans text-lg font-bold tracking-tight text-white uppercase">
                Code<span className="text-blue-500">Craft</span>
              </span>
              <span className="hidden sm:inline-block ml-2 text-[9px] uppercase tracking-widest font-extrabold bg-blue-500/10 text-blue-400 px-1.5 py-0.5 rounded border border-blue-500/20">
                AI Platform
              </span>
            </div>
          </div>

          {/* Navigation Items (Responsive) */}
          <nav className="hidden md:flex space-x-1">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-lg transition-all ${
                    isActive
                      ? "bg-blue-600/15 text-blue-400 border border-blue-500/30 shadow-inner"
                      : "text-white/60 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? "text-blue-400" : "text-white/40"}`} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>

          {/* User Scorecard indicators & Log-out */}
          <div className="flex items-center gap-3 md:gap-4">
            {/* Stats Roster */}
            <div className="flex items-center gap-2 bg-white/5 border border-white/10 px-3 py-1.5 rounded-xl">
              
              {/* Daily Streak */}
              <div className="flex items-center gap-1 cursor-help" title="Daily streak multiplier">
                <span className="text-orange-400 text-xs">🔥</span>
                <span className="text-white/90 text-xs font-bold font-mono">{user.dailyStreak}d</span>
              </div>

              <div className="w-[1px] h-3 bg-white/10"></div>

              {/* Coins Earned */}
              <div className="flex items-center gap-1 cursor-help" title="CodeCraft reward coins">
                <span className="text-yellow-400 text-xs">🪙</span>
                <span className="text-white/90 text-xs font-bold font-mono">{user.coins}</span>
              </div>

              <div className="w-[1px] h-3 bg-white/10"></div>

              {/* Badges Earned */}
              <div className="flex items-center gap-1 cursor-help" title="Earned medals">
                <Award className="w-3.5 h-3.5 text-blue-400" />
                <span className="text-white/90 text-xs font-bold font-mono">{user.badges?.length || 0}</span>
              </div>
            </div>

            {/* User Profile Action & Logout */}
            <div className="flex items-center gap-2.5 pl-1.5 border-l border-white/10">
              <div className="hidden lg:flex flex-col items-end text-right">
                <span className="text-xs font-bold text-white/90 truncate max-w-[120px]">{user.name}</span>
                <span className="text-[9px] text-white/45 truncate max-w-[120px] font-mono">{user.email}</span>
              </div>
              <button
                onClick={onLogout}
                className="p-2 text-white/40 hover:text-red-400 hover:bg-white/5 rounded-lg transition-all"
                title="Sign Out Platform"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Sub-Navigation menu strip */}
        <div className="flex md:hidden items-center justify-between py-2 border-t border-white/10 overflow-x-auto whitespace-nowrap scrollbar-none gap-2">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded bg-transparent transition-all ${
                  isActive
                    ? "bg-blue-600 text-white shadow-md shadow-blue-500/20"
                    : "text-white/60 hover:bg-white/5"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
}
