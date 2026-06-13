import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { HelpCircle, Clock, ChevronRight, CheckCircle2, XCircle, Award, RotateCcw, AlertCircle, Bookmark, CodeSquare } from "lucide-react";
import { Subject, Difficulty, Question, QuestionType } from "../types.ts";
import { getQuestionsForSubject, SUBJECT_ICONS } from "../quizData.ts";

interface QuizViewProps {
  initialSubject?: Subject;
  token: string;
  onQuizCompleted: (updatedProfile: any) => void;
  onNavigateToDashboard: () => void;
}

export default function QuizView({ initialSubject, token, onQuizCompleted, onNavigateToDashboard }: QuizViewProps) {
  // Selector state
  const [subject, setSubject] = useState<Subject>(initialSubject || Subject.DSA);
  const [difficulty, setDifficulty] = useState<Difficulty>(Difficulty.Easy);
  const [hasStarted, setHasStarted] = useState(false);

  // Active quiz state
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<Record<number, number[]>>({}); // questionIndex -> list of selected indices
  const [timeLeft, setTimeLeft] = useState(0); // in seconds
  const [duration, setDuration] = useState(0); // overall selected quiz duration

  // Results state
  const [results, setResults] = useState<{
    score: number;
    accuracy: number;
    timeTaken: number;
    earnedCoins: number;
    newCoinsTotal: number;
    unlockedBadges: string[];
    correctAnswersCount: number;
  } | null>(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Auto-generate questions on start
  const handleStartQuiz = () => {
    // Determine number of required questions based on difficulty
    // Easy: 10, Medium: 15, Hard: 20
    let targetCount = 10;
    if (difficulty === Difficulty.Medium) targetCount = 15;
    if (difficulty === Difficulty.Hard) targetCount = 20;

    const baseQs = getQuestionsForSubject(subject, difficulty);
    
    // Shuffle the base questions (randomize)
    const shuffled = [...baseQs].sort(() => Math.random() - 0.5);
    
    // Take exactly targetCount questions (or as many as retrieved)
    const actualCount = Math.min(targetCount, shuffled.length);
    const compileQs = shuffled.slice(0, actualCount);

    setQuestions(compileQs);
    setCurrentIndex(0);
    setUserAnswers({});
    
    // Duration: 1 minute per question as standard
    const totalTime = actualCount * 60;
    setTimeLeft(totalTime);
    setDuration(totalTime);
    setResults(null);
    setHasStarted(true);
  };

  // Timer run loop
  useEffect(() => {
    if (hasStarted && timeLeft > 0 && !results) {
      timerRef.current = setTimeout(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (hasStarted && timeLeft === 0 && !results) {
      handleCompleteQuiz();
    }

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [hasStarted, timeLeft, results]);

  const handleSelectOption = (idx: number) => {
    const currentQuestion = questions[currentIndex];
    const selections = userAnswers[currentIndex] || [];

    if (currentQuestion.type === QuestionType.MultipleSelect) {
      // Toggle choice
      if (selections.includes(idx)) {
        setUserAnswers({
          ...userAnswers,
          [currentIndex]: selections.filter((v) => v !== idx),
        });
      } else {
        setUserAnswers({
          ...userAnswers,
          [currentIndex]: [...selections, idx],
        });
      }
    } else {
      // Single choice MCQ/Code/SQL
      setUserAnswers({
        ...userAnswers,
        [currentIndex]: [idx],
      });
    }
  };

  const handleCompleteQuiz = async () => {
    setLoading(true);
    setError("");

    // Calculate accuracy: how many match the correctAnswers array
    let correctCount = 0;
    questions.forEach((q, index) => {
      const answers = userAnswers[index] || [];
      const correct = q.correctAnswers;
      // Sort and match
      if (answers.length === correct.length && answers.every((v) => correct.includes(v))) {
        correctCount += 1;
      }
    });

    const accuracyVal = Math.round((correctCount / questions.length) * 100);
    const scoreVal = correctCount * 10; // Basic point score logic
    const timeSpent = duration - timeLeft;

    try {
      const res = await fetch("/api/quiz/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          subject,
          difficulty,
          score: scoreVal,
          totalQuestions: questions.length,
          accuracy: accuracyVal,
          timeTaken: timeSpent,
          correctAnswersCount: correctCount,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Submission failed");
      }

      setResults({
        score: scoreVal,
        accuracy: accuracyVal,
        timeTaken: timeSpent,
        earnedCoins: data.earnedCoins,
        newCoinsTotal: data.newCoinsTotal,
        unlockedBadges: data.unlockedBadges || [],
        correctAnswersCount: correctCount,
      });

      // Notify parent to fetch new user statistics
      onQuizCompleted(data);
    } catch (err: any) {
      setError(err.message || "An error occurred submitting results.");
    } finally {
      setLoading(false);
    }
  };

  const formatTime = (timeInSecs: number) => {
    const mm = Math.floor(timeInSecs / 60);
    const ss = timeInSecs % 60;
    return `${mm}:${ss < 10 ? "0" : ""}${ss}`;
  };

  const currentQuestion = questions[currentIndex];
  const isLastQuestion = currentIndex === questions.length - 1;

  return (
    <div className="max-w-4xl mx-auto space-y-6">

      {!hasStarted ? (
        /* 1. Selector view if quiz not alive */
        <div className="bg-white border border-slate-100 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
          <div className="text-center">
            <h1 className="text-2xl font-extrabold text-slate-800">LMS Examination Portal</h1>
            <p className="text-xs text-slate-500 mt-1">Configure diagnostic subjects and dynamic difficulty thresholds.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
            
            {/* Subject Selector */}
            <div className="space-y-3">
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest">
                Target Curriculum Subject
              </label>
              <div className="grid grid-cols-2 gap-2">
                {Object.values(Subject).map((sub) => (
                  <button
                    key={sub}
                    type="button"
                    onClick={() => setSubject(sub)}
                    className={`p-3 text-xs font-bold rounded-2xl border text-left flex items-center gap-2 transition-all ${
                      subject === sub
                        ? "bg-indigo-600 border-indigo-600 text-white shadow-md shadow-indigo-200"
                        : "bg-slate-50 border-slate-150 text-slate-700 hover:bg-slate-100"
                    }`}
                  >
                    <span className="text-base">{SUBJECT_ICONS[sub] || "📚"}</span>
                    <span className="truncate">{sub}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Difficulty and rules panel */}
            <div className="flex flex-col justify-between space-y-6">
              
              <div className="space-y-3">
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest">
                  Assessment Difficulty
                </label>
                <div className="flex gap-2.5">
                  {[Difficulty.Easy, Difficulty.Medium, Difficulty.Hard].map((diff) => {
                    const desc = diff === Difficulty.Easy ? "10 Qs • Time 10m" : diff === Difficulty.Medium ? "15 Qs • Time 15m" : "20 Qs • Time 20m";
                    return (
                      <button
                        key={diff}
                        type="button"
                        onClick={() => setDifficulty(diff)}
                        className={`flex-1 p-4 rounded-2xl border text-center transition-all ${
                          difficulty === diff
                            ? "bg-indigo-50 border-indigo-500 text-indigo-700 font-bold shadow-sm"
                            : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50"
                        }`}
                      >
                        <div className="text-sm font-extrabold">{diff}</div>
                        <div className="text-[10px] text-slate-400 mt-1">{desc}</div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Reward list */}
              <div className="p-4 bg-amber-50/60 rounded-2xl border border-amber-200/40 text-xs text-amber-900 space-y-2">
                <div className="font-extrabold flex items-center gap-1.5 text-amber-800">
                  <Award className="w-4 h-4" />
                  <span>Dynamic Gaming Multipliers</span>
                </div>
                <ul className="list-disc pl-4 space-y-1 text-amber-900/85">
                  <li>Correct Answer: <strong>+10 Coins</strong></li>
                  <li>Clear completion token: <strong>+50 Coins</strong></li>
                  <li>True perfect score (100%): <strong>+100 Coins</strong></li>
                  <li>Unlocks subject badges inside student records!</li>
                </ul>
              </div>

              <button
                onClick={handleStartQuiz}
                className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-2xl shadow-lg shadow-indigo-100 transition-all text-sm tracking-wide"
              >
                Launch Diagnostic Module
              </button>
            </div>

          </div>
        </div>
      ) : results ? (
        /* 2. Results Dashboard */
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white border border-slate-100 rounded-3xl p-6 sm:p-8 shadow-xl space-y-6 text-center"
        >
          <div className="flex justify-center">
            <div className={`p-4 rounded-full ${results.accuracy >= 75 ? "bg-emerald-50 text-emerald-600 animate-bounce" : "bg-orange-50 text-orange-600"}`}>
              <Award className="w-12 h-12" />
            </div>
          </div>

          <div className="space-y-1">
            <h1 className="text-2xl font-extrabold text-slate-800">Assessment Completed!</h1>
            <p className="text-xs text-slate-500">
              Diagnostic report captured successfully for <strong>{subject}</strong> ({difficulty} Level).
            </p>
          </div>

          {/* Results Grid */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 max-w-3xl mx-auto py-4">
            
            <div className="p-3 bg-slate-50 rounded-2xl">
              <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest">Accuracy</span>
              <strong className="text-xl font-extrabold text-slate-850">{results.accuracy}%</strong>
            </div>

            <div className="p-3 bg-slate-50 rounded-2xl">
              <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest">Correct Score</span>
              <strong className="text-xl font-extrabold text-indigo-600">
                {results.correctAnswersCount} / {questions.length}
              </strong>
            </div>

            <div className="p-3 bg-slate-50 rounded-2xl">
              <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest">Studied Score</span>
              <strong className="text-xl font-extrabold text-slate-850">{results.score} Pts</strong>
            </div>

            <div className="p-3 bg-slate-50 rounded-2xl">
              <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest">Coins Credited</span>
              <strong className="text-xl font-extrabold text-indigo-600">🪙 +{results.earnedCoins}</strong>
            </div>

            <div className="p-3 bg-slate-50 rounded-2xl col-span-2 md:col-span-1">
              <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest">Total Wallet</span>
              <strong className="text-xl font-extrabold text-yellow-600">🪙 {results.newCoinsTotal}</strong>
            </div>

          </div>

          {/* Unlocked Badges */}
          {results.unlockedBadges.length > 0 && (
            <div className="p-4 bg-indigo-50/70 border border-indigo-100 rounded-3xl max-w-md mx-auto text-left space-y-2">
              <h3 className="text-xs font-extrabold text-indigo-700 uppercase tracking-widest flex items-center gap-1.5">
                🌟 Medal Unlocked!
              </h3>
              <div className="space-y-1">
                {results.unlockedBadges.map((badgeName, i) => (
                  <div key={i} className="flex items-center gap-2 text-sm font-bold text-slate-800 bg-white/70 p-2.5 rounded-xl border border-indigo-100/50">
                    <span className="text-lg">🏅</span>
                    <span>{badgeName} Badge unlocked & registered!</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Performance evaluation review */}
          <div className="max-w-md mx-auto p-4 bg-slate-50 rounded-2xl text-xs text-slate-600 leading-relaxed italic">
            {results.accuracy >= 80 
              ? "🎯 outstanding mastery! You are strong in this subject block. Consider checking Placement prep roadmap."
              : "✍️ Good attempt! Go to Learning Recommendations to review core topic explanations and boost Trees/SQL parameters."}
          </div>

          <div className="flex justify-center gap-3 pt-4">
            <button
              onClick={() => setHasStarted(false)}
              className="flex items-center gap-1.5 px-5 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl text-xs transition-all"
            >
              <RotateCcw className="w-4 h-4" />
              Retake another set
            </button>
            <button
              onClick={onNavigateToDashboard}
              className="px-5 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl text-xs transition-all shadow-md"
            >
              Return to Student Dashboard
            </button>
          </div>
        </motion.div>
      ) : !currentQuestion ? (
        /* Safety Guard when no questions exist or currentQuestion is undefined */
        <div className="bg-white border border-slate-150 rounded-3xl p-8 text-center space-y-4">
          <div className="text-slate-400 mx-auto w-12 h-12 flex items-center justify-center bg-slate-100 rounded-full">
            <AlertCircle className="w-6 h-6 text-slate-500" />
          </div>
          <h3 className="text-lg font-bold text-slate-800">No Assessment Questions Loaded</h3>
          <p className="text-xs text-slate-500">Failed to compile diagnostic questions for this category.</p>
          <button
            onClick={() => setHasStarted(false)}
            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl text-xs transition-all shadow-md"
          >
            Select Another Subject
          </button>
        </div>
      ) : (
        /* 3. In-Progress Exam */
        <div className="bg-white border border-slate-150 rounded-3xl overflow-hidden shadow-xl">
          
          {/* Header strip */}
          <div className="p-4 bg-slate-900 text-white flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-lg">{SUBJECT_ICONS[subject]}</span>
              <div>
                <h2 className="text-xs font-bold font-mono tracking-widest text-indigo-300 uppercase">{subject}</h2>
                <p className="text-[10px] text-slate-400">Question {currentIndex + 1} of {questions.length}</p>
              </div>
            </div>

            {/* Timer countdown */}
            <div className="flex items-center gap-1.5 bg-slate-800 px-3 py-1.5 rounded-xl">
              <Clock className="w-4 h-4 text-amber-400" />
              <span className={`font-mono text-sm font-bold ${timeLeft < 60 ? "text-red-400 animate-pulse" : "text-white"}`}>
                {formatTime(timeLeft)}
              </span>
            </div>
          </div>

          {/* Progress bar */}
          <div className="w-full bg-slate-200 h-1">
            <div
              className="bg-indigo-600 h-1 transition-all duration-300"
              style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
            ></div>
          </div>

          {/* Question Body */}
          <div className="p-6 sm:p-8 space-y-6">
            
            {/* Tag Type Indicator */}
            <div className="flex items-center justify-between">
              <span className="text-[9px] uppercase font-extrabold bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded-full border border-indigo-100">
                {currentQuestion.type === QuestionType.MultipleSelect 
                  ? "Multiple Select (MSQ) - Click all valid answers" 
                  : `Single Choice (${currentQuestion.type})`}
              </span>
              <span className="text-xs font-bold text-slate-400">
                Correct answer worth +10 Coins
              </span>
            </div>

            <h3 className="text-lg font-bold text-slate-800 leading-snug">
              {currentQuestion.text}
            </h3>

            {/* Code layout with syntax look */}
            {currentQuestion.codeSnippet && (
              <div className="p-4 bg-slate-950 rounded-2xl text-left border border-slate-800 shadow-inner max-h-60 overflow-y-auto">
                <pre className="font-mono text-xs text-indigo-300 select-all leading-normal whitespace-pre-wrap">
                  <code>{currentQuestion.codeSnippet}</code>
                </pre>
              </div>
            )}

            {/* Options list */}
            <div className="grid grid-cols-1 gap-3">
              {currentQuestion.options.map((option, idx) => {
                const selections = userAnswers[currentIndex] || [];
                const isSelected = selections.includes(idx);
                const letter = ["A", "B", "C", "D", "E"][idx] || parseChar(idx);
                
                return (
                  <button
                    key={idx}
                    onClick={() => handleSelectOption(idx)}
                    className={`p-4 text-left border rounded-2xl transition-all flex items-center gap-3 font-semibold text-xs leading-relaxed ${
                      isSelected
                        ? "bg-indigo-50/75 border-indigo-600 text-indigo-900 shadow-sm"
                        : "bg-white border-slate-200 text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    <div className={`w-6 h-6 flex items-center justify-center rounded-lg border font-mono font-bold text-[10px] ${
                      isSelected ? "bg-indigo-600 border-indigo-600 text-white" : "bg-slate-100 border-slate-200 text-slate-500"
                    }`}>
                      {letter}
                    </div>
                    <span>{option}</span>
                  </button>
                );
              })}
            </div>

          </div>

          {/* Footer strip controls */}
          <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
            <button
              onClick={() => setCurrentIndex((p) => Math.max(0, p - 1))}
              disabled={currentIndex === 0}
              className="px-4 py-2 text-xs font-extrabold text-slate-500 hover:text-slate-800 disabled:opacity-40"
            >
              Previous Question
            </button>

            {isLastQuestion ? (
              <button
                onClick={handleCompleteQuiz}
                disabled={loading}
                className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold rounded-xl text-xs shadow-md transition-all disabled:opacity-55"
              >
                {loading ? "Submitting exam..." : "Submit Completed Quiz"}
              </button>
            ) : (
              <button
                onClick={() => setCurrentIndex((p) => Math.min(questions.length - 1, p + 1))}
                className="flex items-center gap-1.5 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold rounded-xl text-xs shadow-md transition-all"
              >
                Next Question
                <ChevronRight className="w-4 h-4" />
              </button>
            )}
          </div>

        </div>
      )}

    </div>
  );
}

function parseChar(idx: number): string {
  return String.fromCharCode(65 + idx);
}
