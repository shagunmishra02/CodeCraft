import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Sparkles, Library, AlertCircle, RefreshCw, Compass, ArrowUpRight, CheckSquare, Award } from "lucide-react";
import { UserProfile } from "../types.ts";

interface RecommendationsViewProps {
  user: UserProfile;
  token: string;
  onNavigateToQuiz: () => void;
  onNavigateToTutor: () => void;
}

export default function RecommendationsView({ user, token, onNavigateToQuiz, onNavigateToTutor }: RecommendationsViewProps) {
  const [recommendation, setRecommendation] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchRecommendations = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/ai/recommend", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        }
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to generate recommendations.");
      }
      setRecommendation(data.text);
    } catch (err: any) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  // Run automatically once on mount
  useEffect(() => {
    fetchRecommendations();
  }, []);

  const renderRecommendationContent = (text: string) => {
    if (!text) return null;
    const lines = text.split("\n");
    const parsedNodes: React.ReactNode[] = [];

    lines.forEach((line, index) => {
      // Heading level 3
      if (line.startsWith("### ")) {
        parsedNodes.push(
          <h4 key={index} className="text-sm font-extrabold text-slate-800 mt-4 mb-2 uppercase tracking-wide">
            {line.slice(4)}
          </h4>
        );
        return;
      }
      // Heading level 2
      if (line.startsWith("## ") || line.startsWith("# ")) {
        const hText = line.startsWith("## ") ? line.slice(3) : line.slice(2);
        parsedNodes.push(
          <h3 key={index} className="text-base font-extrabold text-indigo-950 mt-5 border-b border-indigo-50/70 pb-1.5 flex items-center gap-1.5">
            <span className="w-1.5 h-4 bg-indigo-600 rounded"></span>
            {hText}
          </h3>
        );
        return;
      }
      // List items
      if (line.trim().startsWith("- ") || line.trim().startsWith("* ")) {
        parsedNodes.push(
          <div key={index} className="flex gap-2.5 ml-1 mt-1.5 text-xs text-slate-705 leading-relaxed">
            <span className="text-indigo-500 font-bold font-sans">✓</span>
            <span>{line.trim().slice(2)}</span>
          </div>
        );
        return;
      }
      // Bold or simple bullet mapping
      const isListItemNum = line.trim().match(/^(\d+)\.\s(.*)/);
      if (isListItemNum) {
        parsedNodes.push(
          <div key={index} className="p-3 bg-slate-50/50 rounded-2xl border border-slate-150 my-2 text-xs leading-relaxed">
            <strong className="text-indigo-900 block font-bold mb-1">Step {isListItemNum[1]}</strong>
            <p className="text-slate-600 font-normal">{isListItemNum[2]}</p>
          </div>
        );
        return;
      }

      // Normal lines
      if (line.trim().length > 0) {
        parsedNodes.push(
          <p key={index} className="text-xs text-slate-650 leading-relaxed my-2">
            {line}
          </p>
        );
      }
    });

    return <div className="space-y-1.5">{parsedNodes}</div>;
  };

  return (
    <div className="space-y-6">
      
      {/* Dynamic Recommendation Header Card */}
      <div className="p-6 bg-gradient-to-r from-indigo-900 to-indigo-750 text-white rounded-3xl shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6 relative overflow-hidden">
        <div className="absolute -top-12 -right-12 w-48 h-48 bg-white/5 rounded-full blur-2xl"></div>
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-white/20 rounded-full text-[10px] font-bold border border-white/10 uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5" />
            AI Study Recommendation
          </div>
          <h1 className="text-2xl font-extrabold tracking-tight">Personalized Curriculum Advisor</h1>
          <p className="text-xs text-indigo-100 max-w-xl leading-relaxed">
            Our AI reviews your historic scorecard accuracies, calculates strengths and critical weakness vectors, and suggests daily tasks corresponding to placement needs.
          </p>
        </div>

        <button
          onClick={fetchRecommendations}
          disabled={loading}
          className="px-5 py-3 bg-white hover:bg-slate-50 text-indigo-900 font-extrabold rounded-2xl text-xs flex items-center gap-1.5 shadow-md active:scale-[0.98] transition-all disabled:opacity-50 shrink-0"
        >
          {loading ? (
            <>
              <RefreshCw className="w-4 h-4 animate-spin" />
              Re-evaluating metrics...
            </>
          ) : (
            <>
              <RefreshCw className="w-4 h-4" />
              Re-evaluate Metrics
            </>
          )}
        </button>
      </div>

      {/* Main recommendation layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Side: Study Action Checklist */}
        <div className="lg:col-span-1 space-y-4">
          
          {/* Action widgets */}
          <div className="bg-white border border-slate-100 rounded-3xl p-5 shadow-sm space-y-4">
            <h2 className="text-xs font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
              <Library className="w-4.5 h-4.5 text-indigo-600" />
              Next Milestones Recommended
            </h2>

            <div className="space-y-3 pt-2">
              
              {/* Card 1 */}
              <div className="p-4 bg-slate-50 border border-slate-150 rounded-2xl space-y-3">
                <div>
                  <h3 className="text-xs font-bold text-slate-800">Clear Trees & Graphs Weakness</h3>
                  <p className="text-[10px] text-slate-500 mt-1">Practice BFS/DFS search strategies on Binary Trees to clear your marked sub-topic gaps.</p>
                </div>
                <button
                  onClick={onNavigateToTutor}
                  className="w-full py-2 bg-indigo-50 hover:bg-indigo-150 text-indigo-700 font-bold rounded-xl text-[10px] transition-all"
                >
                  Consult AI Companion Tutor
                </button>
              </div>

              {/* Card 2 */}
              <div className="p-4 bg-slate-50 border border-slate-150 rounded-2xl space-y-3">
                <div>
                  <h3 className="text-xs font-bold text-slate-800">Earn Medium Subject Badges</h3>
                  <p className="text-[10px] text-slate-500 mt-1">Take a DBMS or DSA Medium Quiz, score 100%, and earn +150 bonus coins instantly!</p>
                </div>
                <button
                  onClick={onNavigateToQuiz}
                  className="w-full py-2 bg-indigo-65 text-indigo-700 font-bold rounded-xl text-[10px] transition-all"
                >
                  Attempt medium assessment
                </button>
              </div>

            </div>
          </div>

          {/* Quick study resource link */}
          <div className="p-5 bg-indigo-50/50 rounded-3xl border border-indigo-100/40 text-xs text-slate-700 space-y-2">
            <span className="font-extrabold text-indigo-700 flex items-center gap-1.5">
              <Compass className="w-4.5 h-4.5" />
              LMS Learning Guidelines
            </span>
            <p className="leading-relaxed">
              Maintain a consistent <strong>Daily login streak</strong> to receive extra bonus multipliers and prove resume readiness to standard corporate placement aggregators.
            </p>
          </div>

        </div>

        {/* Right Side: AI Generated Roadmap */}
        <div className="lg:col-span-2 p-6 sm:p-8 bg-white border border-slate-100 rounded-3xl shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h2 className="text-base font-extrabold text-slate-800 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-indigo-600 animate-pulse" />
              AI Recommendation Report & Roadmap
            </h2>
            <span className="text-[9px] uppercase tracking-wider font-extrabold bg-indigo-50 text-indigo-700 px-2.5 py-1 rounded-full border border-indigo-100">
              Live Analyzer
            </span>
          </div>

          {error && (
            <div className="p-3 bg-rose-50 text-rose-600 rounded-xl text-xs font-semibold border border-rose-100">
              {error}
            </div>
          )}

          {loading ? (
            <div className="flex flex-col items-center justify-center py-20 text-slate-400 text-sm gap-3">
              <RefreshCw className="w-8 h-8 text-indigo-600 animate-spin" />
              <span>Analyzing historic scorecard matrices, evaluating skill vectors...</span>
            </div>
          ) : recommendation ? (
            <div className="prose prose-slate max-w-none text-left">
              {renderRecommendationContent(recommendation)}
            </div>
          ) : (
            <div className="text-center py-12 text-slate-400 text-sm">
              No recommendations formulated yet. Click Re-evaluate metric button.
            </div>
          )}

        </div>

      </div>

    </div>
  );
}
