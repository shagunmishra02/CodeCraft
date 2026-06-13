import React from "react";
import { motion } from "motion/react";
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";
import { BookOpen, AlertTriangle, CheckCircle, Award, BarChart3, Hourglass, HelpCircle, ArrowUpRight } from "lucide-react";
import { UserProfile, Subject } from "../types.ts";
import { SUBJECT_ICONS } from "../quizData.ts";

interface DashboardViewProps {
  user: UserProfile;
  onNavigateToQuiz: (subject?: Subject) => void;
  onNavigateToTutor: () => void;
}

const ALL_GAMIFICATION_BADGES = [
  { id: "b_qm", name: "Quiz Master", description: "Attempted 5+ learning quizzes", icon: "🏅", criteria: "Attempt 5+ quizzes of any topic" },
  { id: "b_sql", name: "SQL Expert", description: "Cleared SQL Hard level perfectly", icon: "🏅", criteria: "Score 100% on SQL Hard level" },
  { id: "b_py", name: "Python Ninja", description: "Slices Python lists in reverse effortlessly", icon: "🏅", criteria: "Score 100% on Python quiz" },
  { id: "b_dsa", name: "DSA Warrior", description: "Balanced trees or complex graph traversals", icon: "🏅", criteria: "Score 100% on DSA Medium/Hard quiz" },
  { id: "b_7streak", name: "7-Day Streak", description: "Logged in and learned for 7 days in a row", icon: "🏅", criteria: "Reach a 7-day learning streak" },
  { id: "b_ae", name: "AI Explorer", description: "Queried AI Tutor for concept notes", icon: "🏅", criteria: "Ask the AI Tutor 5+ engineering questions" }
];

export default function DashboardView({ user, onNavigateToQuiz, onNavigateToTutor }: DashboardViewProps) {
  const attempts = user.quizAttempts || [];
  
  // Calculate aggregate metrics
  const totalAttempted = attempts.length;
  const avgAccuracy = totalAttempted > 0
    ? Math.round(attempts.reduce((sum, item) => sum + item.accuracy, 0) / totalAttempted)
    : 0;
  
  const totalTimeSpentMinutes = Math.round(attempts.reduce((sum, item) => sum + item.timeTaken, 0) / 60);

  // Prepare chart data chronologically
  const chartData = attempts
    .map((att, idx) => ({
      name: `T${idx + 1}`,
      accuracy: att.accuracy,
      score: att.score,
      subject: att.subject,
      completedAt: new Date(att.completedAt).toLocaleDateString(undefined, { month: "short", day: "numeric" })
    }))
    .slice(-10); // last 10 attempts

  return (
    <div className="space-y-6">
      
      {/* Welcome Hero Grid */}
      <div className="relative p-6 sm:p-8 bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 rounded-3xl text-white overflow-hidden shadow-xl">
        <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-10 left-20 w-60 h-60 bg-violet-500/10 rounded-full blur-3xl"></div>
        
        <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-indigo-500/20 text-indigo-300 rounded-full text-xs font-bold border border-indigo-500/30">
              <span className="h-1.5 w-1.5 bg-indigo-400 rounded-full animate-ping"></span>
              LMS Portfolio Active
            </div>
            <h1 className="text-3xl font-extrabold tracking-tight">
              Hello, {user.name}! 👋
            </h1>
            <p className="text-sm text-slate-300 max-w-xl leading-relaxed">
              Track your DSA, DBMS, and core operating system competencies in real-time. Review your custom skill recommendations or start interactive quizzes below to earn bonus coins!
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => onNavigateToQuiz()}
              className="flex items-center gap-2 px-5 py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-2xl transition-all shadow-lg hover:translate-y-[-1px]"
            >
              Start Subject Quiz
              <ArrowUpRight className="w-4 h-4" />
            </button>
            <button
              onClick={onNavigateToTutor}
              className="flex items-center gap-2 px-5 py-3 bg-white/10 hover:bg-white/20 text-white font-bold rounded-2xl transition-all backdrop-blur-sm border border-white/10"
            >
              Query Expert Tutor
            </button>
          </div>
        </div>
      </div>

      {/* Stats Bento Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Total Quizzes */}
        <div className="p-5 bg-white border border-slate-100 rounded-3xl shadow-sm hover:shadow-md transition-all">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-bold uppercase tracking-wider">Quizzes Taken</span>
            <div className="p-2.5 bg-indigo-50 rounded-xl text-indigo-600">
              <BookOpen className="w-5 h-5" />
            </div>
          </div>
          <p className="text-3xl font-extrabold text-slate-900 mt-3">{totalAttempted}</p>
          <div className="text-[10px] text-slate-400 font-semibold mt-1">Foundational subjects</div>
        </div>

        {/* Global Accuracy */}
        <div className="p-5 bg-white border border-slate-100 rounded-3xl shadow-sm hover:shadow-md transition-all">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-bold uppercase tracking-wider">Global Accuracy</span>
            <div className={`p-2.5 rounded-xl ${avgAccuracy >= 75 ? "bg-emerald-50 text-emerald-600" : "bg-orange-50 text-orange-600"}`}>
              <BarChart3 className="w-5 h-5" />
            </div>
          </div>
          <p className="text-3xl font-extrabold text-slate-900 mt-3">{avgAccuracy}%</p>
          <div className="text-[10px] text-slate-400 font-semibold mt-1">Average corrected scores</div>
        </div>

        {/* Daily Streak */}
        <div className="p-5 bg-white border border-slate-100 rounded-3xl shadow-sm hover:shadow-md transition-all">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-bold uppercase tracking-wider">Daily Streak</span>
            <div className="p-2.5 bg-orange-55 shadow-sm text-yellow-600 bg-amber-50 rounded-xl">
              <span className="font-extrabold text-lg">🔥</span>
            </div>
          </div>
          <p className="text-3xl font-extrabold text-slate-900 mt-3">{user.dailyStreak} Days</p>
          <div className="text-[10px] text-slate-400 font-semibold mt-1">Daily learning continuity</div>
        </div>

        {/* Total Wallet Coins */}
        <div className="p-5 bg-white border border-slate-100 rounded-3xl shadow-sm hover:shadow-md transition-all">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-bold uppercase tracking-wider">Earned Coins</span>
            <div className="p-2.5 bg-yellow-50 rounded-xl">
              <span className="font-semibold text-lg text-yellow-600">🪙</span>
            </div>
          </div>
          <p className="text-3xl font-extrabold text-slate-900 mt-3">{user.coins}</p>
          <div className="text-[10px] text-slate-400 font-semibold mt-1">+10 coins per correct Q</div>
        </div>

      </div>

      {/* Main Graph & Subjects Overview Side by Side */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Analytics Chart */}
        <div className="lg:col-span-2 p-6 bg-white border border-slate-100 rounded-3xl shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-800">Performance Improvement Trend</h2>
              <span className="text-[10px] font-bold text-indigo-600 bg-indigo-50 px-2 py-1 rounded-full uppercase tracking-wider">
                Accuracy Track
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-1">
              Analyzing accuracy trends across your last 10 quiz attempts to measure subject knowledge retention.
            </p>
          </div>

          <div className="h-64 mt-6">
            {chartData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorAcc" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.2}/>
                      <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="name" fontSize={11} stroke="#64748b" tickLine={false} />
                  <YAxis domain={[0, 100]} fontSize={11} stroke="#64748b" tickLine={false} />
                  <Tooltip 
                    content={({ active, payload }) => {
                      if (active && payload && payload.length) {
                        const data = payload[0].payload;
                        return (
                          <div className="bg-slate-950 text-white p-3 rounded-2xl shadow-xl border border-slate-800 text-xs text-left max-w-[180px]">
                            <p className="font-bold text-indigo-400 mb-1">{data.subject}</p>
                            <p>Accuracy: <strong className="text-white">{data.accuracy}%</strong></p>
                            <p>Score: <strong className="text-white">{data.score} pts</strong></p>
                            <p className="text-[10px] text-slate-400 mt-1">{data.completedAt}</p>
                          </div>
                        );
                      }
                      return null;
                    }}
                  />
                  <Area type="monotone" dataKey="accuracy" stroke="#4f46e5" strokeWidth={2.5} fillOpacity={1} fill="url(#colorAcc)" />
                </AreaChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex flex-col items-center justify-center h-full text-slate-400 text-sm gap-2 bg-slate-50 rounded-2xl border border-dashed border-slate-200">
                <BarChart3 className="w-8 h-8 text-slate-300" />
                <span>No attempt records generated yet.</span>
                <button
                  onClick={() => onNavigateToQuiz()}
                  className="text-xs font-bold text-indigo-600 hover:underline"
                >
                  Take your first test now
                </button>
              </div>
            )}
          </div>
          
          <div className="flex items-center justify-between text-[11px] text-slate-400 font-semibold border-t border-slate-50 pt-3">
            <span>T1, T2: Index of quiz attempts</span>
            <span>Total Time spent studying: {totalTimeSpentMinutes} mins</span>
          </div>
        </div>

        {/* Strong vs Weak Assessment Column */}
        <div className="p-6 bg-white border border-slate-100 rounded-3xl shadow-sm flex flex-col justify-between">
          <div>
            <h2 className="text-lg font-bold text-slate-800">Skill Competency Profile</h2>
            <p className="text-xs text-slate-500 mt-1">Calculated from subject average scores.</p>
          </div>

          <div className="space-y-4 my-6">
            
            {/* Strong Subjects */}
            <div>
              <div className="flex items-center gap-2 mb-2 text-xs font-bold text-slate-500 uppercase tracking-widest">
                <CheckCircle className="w-4 h-4 text-emerald-500" />
                <span>Strong Subjects (Avg &gt;= 80%)</span>
              </div>
              {user.strongSubjects?.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {user.strongSubjects.map((sub, i) => (
                    <span key={i} className="px-2.5 py-1 text-xs font-bold text-emerald-700 bg-emerald-50 rounded-lg border border-emerald-100">
                      {SUBJECT_ICONS[sub] || "📚"} {sub}
                    </span>
                  ))}
                </div>
              ) : (
                <p className="text-slate-400 text-xs italic">Clear quizzes perfectly to mark topics strong.</p>
              )}
            </div>

            {/* Weak Subjects */}
            <div>
              <div className="flex items-center gap-2 mb-2 text-xs font-bold text-slate-500 uppercase tracking-widest">
                <AlertTriangle className="w-4 h-4 text-amber-500" />
                <span>Weak Subjects (Avg &lt; 65%)</span>
              </div>
              {user.weakSubjects?.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {user.weakSubjects.map((sub, i) => (
                    <span key={i} className="px-2.5 py-1 text-xs font-bold text-amber-700 bg-amber-50 rounded-lg border border-amber-100">
                      {SUBJECT_ICONS[sub] || "📚"} {sub}
                    </span>
                  ))}
                </div>
              ) : (
                <p className="text-slate-400 text-xs italic">No critical weak subjects identified. Great job!</p>
              )}
            </div>

            {/* Personalized prompt widget */}
            <div className="p-4 bg-indigo-50/50 rounded-2xl border border-indigo-100/50 text-xs text-slate-700 space-y-2">
              <span className="font-bold text-indigo-700 flex items-center gap-1">
                💬 AI Academic Advisory
              </span>
              <p className="leading-relaxed">
                {user.weakSubjects?.length > 0 
                  ? `Focus heavily on ${user.weakSubjects.join(" & ")}. Go to AI Tutor or dynamic recommendations page to plan learning schedules!`
                  : "Excellent academic balance. Query the AI Tutor for advanced career placement concepts to take your competencies to elite levels!"}
              </p>
            </div>
          </div>

          <div className="text-[11px] text-slate-400 text-center font-bold">
            Updated just now
          </div>
        </div>

      </div>

      {/* Recent Quiz Attempts History */}
      {attempts.length > 0 && (
        <div className="p-6 bg-white border border-slate-100 rounded-3xl shadow-sm">
          <div className="mb-4">
            <h2 className="text-lg font-bold text-slate-800">Recent Quiz Attempts Ledger</h2>
            <p className="text-xs text-slate-500 mt-1">
              Your historical diagnostic results and correct answer counts recorded on CodeCraft.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-slate-150 text-slate-400 font-bold uppercase tracking-wider">
                  <th className="py-3 px-4">Subject</th>
                  <th className="py-3 px-4">Difficulty</th>
                  <th className="py-3 px-4 text-center">Correct Answers</th>
                  <th className="py-3 px-4 text-center">Accuracy</th>
                  <th className="py-3 px-4 text-center">Points Score</th>
                  <th className="py-3 px-4 text-center">Time Taken</th>
                  <th className="py-3 px-4 text-right">Date Completed</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700 font-semibold">
                {[...attempts]
                  .reverse()
                  .slice(0, 5) // Show top 5 recent
                  .map((att) => {
                    const cCount = att.correctAnswersCount !== undefined 
                      ? att.correctAnswersCount 
                      : Math.round((att.accuracy / 100) * att.totalQuestions);
                    
                    return (
                      <tr key={att.id} className="hover:bg-slate-50/50 transition-colors">
                        <td className="py-3 px-4 flex items-center gap-2">
                          <span className="text-lg">{SUBJECT_ICONS[att.subject] || "📚"}</span>
                          <span className="text-slate-800 font-bold">{att.subject}</span>
                        </td>
                        <td className="py-3 px-4">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-extrabold ${
                            att.difficulty === "Easy" ? "bg-green-50 text-green-700 border border-green-100" :
                            att.difficulty === "Medium" ? "bg-amber-50 text-amber-700 border border-amber-100" :
                            "bg-rose-50 text-rose-700 border border-rose-100"
                          }`}>
                            {att.difficulty}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-center text-indigo-600 font-extrabold text-sm">
                          {cCount} / {att.totalQuestions}
                        </td>
                        <td className="py-3 px-4 text-center font-bold">
                          {att.accuracy}%
                        </td>
                        <td className="py-3 px-4 text-center text-slate-900">
                          {att.score} Pts
                        </td>
                        <td className="py-3 px-4 text-center text-slate-500 font-mono text-[11px]">
                          {Math.floor(att.timeTaken / 60)}m {att.timeTaken % 60}s
                        </td>
                        <td className="py-3 px-4 text-right text-slate-400 text-[10px] font-medium">
                          {new Date(att.completedAt).toLocaleString(undefined, {
                            month: "short",
                            day: "numeric",
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </td>
                      </tr>
                    );
                  })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Grid of Subjects Selection */}
      <div className="bg-slate-50 p-6 rounded-3xl border border-slate-150">
        <div className="mb-4">
          <h2 className="text-lg font-bold text-slate-800">LMS Curriculum Subjects ({Object.keys(SUBJECT_ICONS).length})</h2>
          <p className="text-xs text-slate-500 mt-1">Select any engineering or coding subject below to initiate high-fidelity diagnostic quizzes immediately.</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
          {Object.entries(SUBJECT_ICONS).map(([subKey, emoji]) => (
            <button
              key={subKey}
              onClick={() => onNavigateToQuiz(subKey as Subject)}
              className="flex items-center gap-2 p-3 bg-white hover:bg-indigo-55 hover:text-indigo-700 border border-slate-150 hover:border-indigo-400 rounded-2xl transition-all shadow-sm text-xs font-bold text-slate-700 text-left active:scale-[0.98]"
            >
              <span className="text-lg">{emoji}</span>
              <span className="truncate">{subKey}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Gamification Badges Roster */}
      <div className="p-6 bg-white border border-slate-100 rounded-3xl shadow-sm">
        <div className="mb-6">
          <h2 className="text-lg font-bold text-slate-800">Dynamic Badges & Milestones Ledger</h2>
          <p className="text-xs text-slate-500 mt-1">Unlock badges to gain massive coin rewards and strengthen your engineering resume details.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {ALL_GAMIFICATION_BADGES.map((badge) => {
            const hasBagde = user.badges?.some(b => b.id === badge.id);
            return (
              <div 
                key={badge.id}
                className={`p-4 rounded-2xl border transition-all ${
                  hasBagde 
                    ? "bg-slate-50/50 border-slate-200" 
                    : "bg-white border-dashed border-slate-200 opacity-60"
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className={`text-2xl p-1 rounded-lg ${hasBagde ? "bg-amber-100 animate-pulse" : "bg-slate-100 filter grayscale"}`}>
                      {badge.icon}
                    </span>
                    <div>
                      <h3 className="text-xs font-bold text-slate-800">{badge.name}</h3>
                      <p className="text-[10px] text-slate-500">{badge.description}</p>
                    </div>
                  </div>
                  {hasBagde ? (
                    <span className="text-[9px] uppercase tracking-widest font-extrabold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-100">
                      Unlocked
                    </span>
                  ) : (
                    <span className="text-[9px] uppercase tracking-widest font-extrabold text-slate-500 bg-slate-50 px-2 py-0.5 rounded-full border border-slate-100">
                      Locked
                    </span>
                  )}
                </div>
                <div className="text-[10px] text-slate-400 mt-2 font-medium">
                  Goal: {badge.criteria}
                </div>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
}
