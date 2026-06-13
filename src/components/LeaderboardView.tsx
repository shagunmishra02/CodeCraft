import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Trophy, Medal, Flame, Star, Search, RefreshCw, Award, Target, Landmark } from "lucide-react";
import { LeaderboardEntry } from "../types.ts";

interface LeaderboardViewProps {
  token: string;
}

export default function LeaderboardView({ token }: LeaderboardViewProps) {
  const [board, setBoard] = useState<LeaderboardEntry[]>([]);
  const [sortBy, setSortBy] = useState<"coins" | "streak" | "accuracy">("coins");
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");

  const fetchLeaderboard = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/leaderboard", {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      const data = await res.json();
      if (res.ok) {
        setBoard(data);
      }
    } catch (err) {
      console.error("Failed to load leaderboard lists:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLeaderboard();
  }, [token]);

  // Sort logic client side depending on state
  const displayedList = [...board]
    .sort((a, b) => {
      if (sortBy === "coins") return b.coins - a.coins;
      if (sortBy === "streak") return b.dailyStreak - a.dailyStreak;
      return b.accuracy - a.accuracy;
    })
    .filter((entry) => entry.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      
      {/* Dynamic Header */}
      <div className="p-6 bg-slate-900 text-white rounded-3xl shadow-xl flex items-center justify-between gap-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-500/10 rounded-full blur-2xl"></div>
        <div className="flex items-center gap-3.5">
          <div className="p-3 bg-amber-500/20 text-yellow-400 rounded-2xl border border-yellow-400/30">
            <Trophy className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-extrabold tracking-tight">CodeCraft Academic Scoreboard</h1>
            <p className="text-xs text-slate-400">Competing against mock classroom peers to scale the corporate resume leaderboard.</p>
          </div>
        </div>

        <button
          onClick={fetchLeaderboard}
          disabled={loading}
          className="p-2.5 bg-slate-800 hover:bg-slate-750 text-slate-300 rounded-xl"
        >
          <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
        </button>
      </div>

      {/* Sorting Tabs & Filters */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white border border-slate-100 p-4 rounded-3xl shadow-sm">
        
        {/* Sort triggers */}
        <div className="flex gap-2 w-full sm:w-auto">
          {[
            { id: "coins", label: "Top Coins", icon: Landmark },
            { id: "streak", label: "Top Streaks", icon: Flame },
            { id: "accuracy", label: "Top Scores (Acc)", icon: Target }
          ].map((tab) => {
            const Icon = tab.icon;
            const isSelected = sortBy === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setSortBy(tab.id as any)}
                className={`flex items-center gap-1.5 px-4 py-2.5 text-xs font-bold rounded-xl transition-all flex-1 sm:flex-initial ${
                  isSelected
                    ? "bg-indigo-600 text-white shadow-md shadow-indigo-150"
                    : "bg-slate-50 text-slate-600 hover:bg-slate-100"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Search queries input */}
        <div className="relative w-full sm:w-64">
          <Search className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl outline-none text-xs font-semibold focus:border-indigo-500"
            placeholder="Search candidate names..."
          />
        </div>

      </div>

      {/* Leaderboard Table Grid */}
      <div className="bg-white border border-slate-100 rounded-3xl shadow-sm overflow-hidden">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 text-slate-400 text-xs gap-2">
            <RefreshCw className="w-6 h-6 animate-spin text-indigo-600" />
            <span>Updating peer records...</span>
          </div>
        ) : displayedList.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                  <th className="py-3.5 px-6">Rank</th>
                  <th className="py-3.5 px-4">Student Name</th>
                  <th className="py-3.5 px-4 text-center">Wallet Coins</th>
                  <th className="py-3.5 px-4 text-center">Daily Streak</th>
                  <th className="py-3.5 px-4 text-center">Quizzes Taken</th>
                  <th className="py-3.5 px-6 text-center">Avg Accuracy</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {displayedList.map((entry, index) => {
                  const medalEmoji = index === 0 ? "🥇" : index === 1 ? "🥈" : index === 2 ? "🥉" : null;
                  
                  return (
                    <tr
                      key={entry.name}
                      className={`text-slate-705 text-xs font-semibold transition-all ${
                        entry.isCurrentUser 
                          ? "bg-indigo-50/55 hover:bg-indigo-50 font-bold border-l-4 border-l-indigo-600" 
                          : "hover:bg-slate-50/60"
                      }`}
                    >
                      {/* Rank Column */}
                      <td className="py-4 px-6 font-mono font-bold text-slate-500">
                        {medalEmoji ? (
                          <span className="text-lg">{medalEmoji}</span>
                        ) : (
                          <span>#{index + 1}</span>
                        )}
                      </td>

                      {/* Name Card */}
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-slate-900">{entry.name}</span>
                          {entry.isCurrentUser && (
                            <span className="text-[9px] font-extrabold uppercase bg-indigo-100 text-indigo-700 px-1.5 py-0.5 rounded border border-indigo-200">
                              You
                            </span>
                          )}
                        </div>
                      </td>

                      {/* Coins Card */}
                      <td className="py-4 px-4 text-center">
                        <span className="text-slate-800 font-extrabold font-mono">🪙 {entry.coins}</span>
                      </td>

                      {/* Streak Card */}
                      <td className="py-4 px-4 text-center">
                        <div className="inline-flex items-center gap-1 font-extrabold text-orange-650 font-mono">
                          <span>🔥</span>
                          <span>{entry.dailyStreak}d</span>
                        </div>
                      </td>

                      {/* Quizzes Taken */}
                      <td className="py-4 px-4 text-center">
                        <span className="text-slate-500 font-mono">{entry.quizzesAttempted} quizzes</span>
                      </td>

                      {/* Accuracy Rate */}
                      <td className="py-4 px-6 text-center">
                        <span className={`px-2 py-1 rounded-lg text-[10px] font-bold ${
                          entry.accuracy >= 75 
                            ? "bg-emerald-50 text-emerald-700 border border-emerald-100" 
                            : "bg-slate-50 text-slate-505 border border-slate-100"
                        }`}>
                          {entry.accuracy}% Accuracy
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="text-center py-12 text-slate-400 text-sm">
            No matching students found on current scoreboard scope.
          </div>
        )}
      </div>

    </div>
  );
}
