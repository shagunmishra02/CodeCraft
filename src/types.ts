export enum Subject {
  DSA = "DSA",
  DBMS = "DBMS",
  ComputerNetworks = "Computer Networks",
  OperatingSystem = "Operating System",
  Python = "Python",
  Java = "Java",
  CPP = "C++",
  C = "C",
  SQL = "SQL",
  OOPs = "OOPs",
  SoftwareEngineering = "Software Engineering"
}

export enum Difficulty {
  Easy = "Easy",
  Medium = "Medium",
  Hard = "Hard"
}

export enum QuestionType {
  MCQ = "MCQ",
  MultipleSelect = "MultipleSelect", // Multiple correct choices
  CodeOutput = "CodeOutput",
  SQLQuery = "SQLQuery",
  CaseStudy = "CaseStudy"
}

export interface Question {
  id: string;
  type: QuestionType;
  text: string;
  codeSnippet?: string; // Optional code to show
  options: string[]; // List of options (A, B, C, D, etc.)
  correctAnswers: number[]; // Indices of the correct answers
  explanation: string;
}

export interface QuizAttempt {
  id: string;
  subject: Subject;
  difficulty: Difficulty;
  score: number;
  totalQuestions: number;
  accuracy: number; // percentage
  timeTaken: number; // in seconds
  completedAt: string; // ISO String
  correctAnswersCount?: number; // count of correct answers
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string; // Emoji
  unlockedAt: string;
}

export interface UserProfile {
  id: string;
  email: string;
  name: string;
  coins: number;
  dailyStreak: number;
  lastLoginDate?: string; // YYYY-MM-DD
  badges: Badge[];
  quizAttempts: QuizAttempt[];
  weakSubjects: string[];
  strongSubjects: string[];
}

export interface LeaderboardEntry {
  rank: number;
  name: string;
  coins: number;
  dailyStreak: number;
  quizzesAttempted: number;
  accuracy: number;
  isCurrentUser?: boolean;
}

export interface ChatMessage {
  id: string;
  role: "user" | "model";
  content: string;
  timestamp: string;
}
