import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import AuthWindow from "./components/AuthWindow.tsx";
import Navbar from "./components/Navbar.tsx";
import DashboardView from "./components/DashboardView.tsx";
import QuizView from "./components/QuizView.tsx";
import TutorView from "./components/TutorView.tsx";
import RecommendationsView from "./components/RecommendationsView.tsx";
import LeaderboardView from "./components/LeaderboardView.tsx";
import { UserProfile, Subject } from "./types.ts";
import { GraduationCap, Sparkles } from "lucide-react";

export default function App() {
  const [token, setToken] = useState<string | null>(null);
  const [user, setUser] = useState<UserProfile | null>(null);
  const [activeTab, setActiveTab] = useState<string>("dashboard");
  const [selectedQuizSubject, setSelectedQuizSubject] = useState<Subject | undefined>(undefined);
  const [checkingSession, setCheckingSession] = useState(true);

  // Load session from localStorage on start
  useEffect(() => {
    const storedToken = localStorage.getItem("codecraft_token");
    if (storedToken) {
      setToken(storedToken);
      fetchUserProfile(storedToken);
    } else {
      setCheckingSession(false);
    }
  }, []);

  const fetchUserProfile = async (authToken: string) => {
    try {
      const res = await fetch("/api/auth/profile", {
        headers: {
          Authorization: `Bearer ${authToken}`,
        },
      });
      const data = await res.json();
      if (res.ok) {
        setUser(data);
      } else {
        // Stale session
        handleLogout();
      }
    } catch (err) {
      console.error("Session fetch failed:", err);
    } finally {
      setCheckingSession(false);
    }
  };

  const handleAuthSuccess = (savedUser: UserProfile, savedToken: string) => {
    localStorage.setItem("codecraft_token", savedToken);
    setToken(savedToken);
    setUser(savedUser);
    setActiveTab("dashboard");
  };

  const handleLogout = () => {
    localStorage.removeItem("codecraft_token");
    setToken(null);
    setUser(null);
    setActiveTab("dashboard");
  };

  // Called when user submits quiz successfully to refresh student details
  const handleQuizCompleted = (updatedData: any) => {
    if (user) {
      setUser({
        ...user,
        coins: updatedData.newCoinsTotal,
        quizAttempts: [...user.quizAttempts, updatedData.attempt],
        weakSubjects: updatedData.weakSubjects,
        strongSubjects: updatedData.strongSubjects,
      });
    }
    // Refresh user profile fully from server
    if (token) {
      fetchUserProfile(token);
    }
  };

  // Switch to quiz page and configure focus subject
  const handleNavigateToQuiz = (subject?: Subject) => {
    setSelectedQuizSubject(subject);
    setActiveTab("quiz");
  };

  const renderActiveView = () => {
    if (!token || !user) return null;

    switch (activeTab) {
      case "dashboard":
        return (
          <DashboardView
            user={user}
            onNavigateToQuiz={handleNavigateToQuiz}
            onNavigateToTutor={() => setActiveTab("tutor")}
          />
        );
      case "quiz":
        return (
          <QuizView
            initialSubject={selectedQuizSubject}
            token={token}
            onQuizCompleted={handleQuizCompleted}
            onNavigateToDashboard={() => setActiveTab("dashboard")}
          />
        );
      case "tutor":
        return <TutorView token={token} />;
      case "recommendations":
        return (
          <RecommendationsView
            user={user}
            token={token}
            onNavigateToQuiz={() => handleNavigateToQuiz()}
            onNavigateToTutor={() => setActiveTab("tutor")}
          />
        );
      case "leaderboard":
        return <LeaderboardView token={token} />;
      default:
        return (
          <DashboardView
            user={user}
            onNavigateToQuiz={handleNavigateToQuiz}
            onNavigateToTutor={() => setActiveTab("tutor")}
          />
        );
    }
  };

  if (checkingSession) {
    return (
      <div className="flex h-screen w-screen flex-col items-center justify-center bg-[#0A0A0B] text-white/60 gap-3">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-blue-600 border-t-transparent"></div>
        <p className="text-sm font-semibold tracking-wide">Resuming academic session...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0A0A0B] text-[#F8FAFC] font-sans">
      {!token || !user ? (
        <AuthWindow onSuccess={handleAuthSuccess} />
      ) : (
        <div className="space-y-0">
          {/* Main Navigation Header */}
          <Navbar
            user={user}
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            onLogout={handleLogout}
          />

          {/* Sub-Layout Content Frame */}
          <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
              >
                {renderActiveView()}
              </motion.div>
            </AnimatePresence>
          </main>

          {/* Humble institutional Footer */}
          <footer className="mt-20 border-t border-white/10 py-8 text-center text-[11px] text-white/40 font-medium bg-[#0C0C0E]">
            <div className="flex justify-center items-center gap-1.5 mb-1.5 text-white/60">
              <GraduationCap className="w-4 h-4 text-blue-500" />
              <span className="font-bold tracking-wider uppercase text-[10px]">CodeCraft Platform Portfolio Project</span>
            </div>
            <p className="max-w-md mx-auto text-white/30 px-4">Designed for Computer Science engineering student evaluation and resume preparation.</p>
          </footer>
        </div>
      )}
    </div>
  );
}
