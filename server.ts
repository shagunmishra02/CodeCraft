import express from "express";
import path from "path";
import fs from "fs";
import { GoogleGenAI } from "@google/genai";
import { createServer as createViteServer } from "vite";
import { fileURLToPath } from "url";
import { Subject, Difficulty, Question, QuizAttempt, Badge, UserProfile, LeaderboardEntry } from "./src/types.ts";

// Initialize express
const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini Client
const aiKey = process.env.GEMINI_API_KEY;
const ai = new GoogleGenAI({
  apiKey: aiKey || "",
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

// JSON file database path
const DB_PATH = path.join(process.cwd(), "db_store.json");

// Default initial leaderboard & student mock data
const INITIAL_DATABASE = {
  users: [
    {
      id: "mock_student_1",
      email: "rahul.ds@codecraft.edu",
      name: "Rahul Sharma",
      password: "password123", // SHA simulation
      coins: 1450,
      dailyStreak: 12,
      lastLoginDate: "2026-06-12",
      badges: [
        { id: "b_dsa", name: "DSA Warrior", description: "Cleared DSA hard level perfectly", icon: "🏅", unlockedAt: "2026-06-05T12:00:00Z" },
        { id: "b_qm", name: "Quiz Master", description: "Cleared 5+ distinct subjects", icon: "🏅", unlockedAt: "2026-06-08T15:30:00Z" }
      ],
      quizAttempts: [
        { id: "att_1", subject: "DSA", difficulty: "Hard", score: 180, totalQuestions: 20, accuracy: 90, timeTaken: 540, completedAt: "2026-06-10T10:00:00Z" },
        { id: "att_2", subject: "Computer Networks", difficulty: "Medium", score: 80, totalQuestions: 15, accuracy: 53, timeTaken: 420, completedAt: "2026-06-11T14:20:00Z" }
      ],
      weakSubjects: ["Computer Networks"],
      strongSubjects: ["DSA"]
    },
    {
      id: "mock_student_2",
      email: "anamika.sql@codecraft.edu",
      name: "Anamika Roy",
      password: "password123",
      coins: 1820,
      dailyStreak: 15,
      lastLoginDate: "2026-06-13",
      badges: [
        { id: "b_sql", name: "SQL Expert", description: "Wrote all complex SQL answers correctly", icon: "🏅", unlockedAt: "2026-06-01T09:00:00Z" },
        { id: "b_py", name: "Python Ninja", description: "Slices lists in reverse seamlessly", icon: "🏅", unlockedAt: "2026-06-07T11:15:00Z" }
      ],
      quizAttempts: [
        { id: "att_3", subject: "SQL", difficulty: "Hard", score: 200, totalQuestions: 20, accuracy: 100, timeTaken: 380, completedAt: "2026-06-12T16:00:00Z" },
        { id: "att_4", subject: "Python", difficulty: "Easy", score: 100, totalQuestions: 10, accuracy: 100, timeTaken: 120, completedAt: "2026-06-12T18:00:00Z" }
      ],
      weakSubjects: [],
      strongSubjects: ["SQL", "Python"]
    },
    {
      id: "mock_student_3",
      email: "tushar.net@codecraft.edu",
      name: "Tushar Gupta",
      password: "password123",
      coins: 980,
      dailyStreak: 5,
      lastLoginDate: "2026-06-11",
      badges: [
        { id: "b_ae", name: "AI Explorer", description: "Queried AI Tutor for concepts", icon: "🏅", unlockedAt: "2026-06-01T20:22:00Z" }
      ],
      quizAttempts: [
        { id: "att_5", subject: "Operating System", difficulty: "Easy", score: 70, totalQuestions: 10, accuracy: 70, timeTaken: 210, completedAt: "2026-06-09T17:00:00Z" },
        { id: "att_6", subject: "DBMS", difficulty: "Medium", score: 90, totalQuestions: 15, accuracy: 60, timeTaken: 300, completedAt: "2026-06-10T12:00:00Z" }
      ],
      weakSubjects: ["DBMS"],
      strongSubjects: ["Operating System"]
    }
  ],
  aiUsageCounters: {} as Record<string, number>
};

// Database utility functions
function getDB() {
  try {
    if (!fs.existsSync(DB_PATH)) {
      fs.writeFileSync(DB_PATH, JSON.stringify(INITIAL_DATABASE, null, 2));
      return INITIAL_DATABASE;
    }
    const data = fs.readFileSync(DB_PATH, "utf-8");
    return JSON.parse(data);
  } catch (error) {
    console.error("Database read error, falling back to initial data:", error);
    return INITIAL_DATABASE;
  }
}

function saveDB(data: any) {
  try {
    fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));
  } catch (error) {
    console.error("Database save error:", error);
  }
}

// Ensure database file initializes right away
getDB();

// Helper to generate a basic token
function generateToken(userId: string): string {
  return Buffer.from(`token_${userId}_${Date.now()}`).toString("base64");
}

function verifyTokenAndGetUser(authHeader: string | undefined, db: any) {
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return null;
  }
  const token = authHeader.split(" ")[1];
  try {
    const decoded = Buffer.from(token, "base64").toString("utf-8");
    if (decoded.startsWith("token_")) {
      const withoutPrefix = decoded.slice(6); // remove "token_"
      const lastUnderscoreIndex = withoutPrefix.lastIndexOf("_");
      const userId = lastUnderscoreIndex !== -1 ? withoutPrefix.slice(0, lastUnderscoreIndex) : withoutPrefix;
      const user = db.users.find((u: any) => u.id === userId);
      return user || null;
    }
  } catch (e) {
    return null;
  }
  return null;
}

// 1. Auth Endpoints
app.post("/api/auth/signup", (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) {
    return res.status(400).json({ error: "Name, email, and password are required." });
  }

  const db = getDB();
  const existing = db.users.find((u: any) => u.email.toLowerCase() === email.toLowerCase());
  if (existing) {
    return res.status(400).json({ error: "Email already registered." });
  }

  const todayStr = new Date().toISOString().split("T")[0];

  const newUser: UserProfile & { password?: string } = {
    id: "user_" + Math.random().toString(36).substring(2, 11),
    email: email.toLowerCase(),
    name,
    password, // Store as is for simulation
    coins: 100, // starting gift coins
    dailyStreak: 1,
    lastLoginDate: todayStr,
    badges: [],
    quizAttempts: [],
    weakSubjects: [],
    strongSubjects: []
  };

  db.users.push(newUser);
  saveDB(db);

  const token = generateToken(newUser.id);
  // Strip password for response
  const { password: _, ...userProfile } = newUser;
  res.status(201).json({ user: userProfile, token });
});

app.post("/api/auth/login", (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ error: "Email and password are required." });
  }

  const db = getDB();
  const user = db.users.find(
    (u: any) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
  );

  if (!user) {
    return res.status(401).json({ error: "Invalid email or password." });
  }

  // Update daily streak
  const todayStr = new Date().toISOString().split("T")[0];
  if (user.lastLoginDate !== todayStr) {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayStr = yesterday.toISOString().split("T")[0];

    if (user.lastLoginDate === yesterdayStr) {
      user.dailyStreak += 1;
    } else {
      user.dailyStreak = 1;
    }
    user.coins += 20; // +20 points for daily login streak boost!
    user.lastLoginDate = todayStr;

    // Check if streak badge unlocked
    if (user.dailyStreak >= 7 && !user.badges.find((b: Badge) => b.id === "b_7streak")) {
      user.badges.push({
        id: "b_7streak",
        name: "7-Day Streak",
        description: "Maintained a strong daily login streak of 7+ days",
        icon: "🏅",
        unlockedAt: new Date().toISOString()
      });
    }
    saveDB(db);
  }

  const token = generateToken(user.id);
  const { password: _, ...userProfile } = user;
  res.json({ user: userProfile, token });
});

app.post("/api/auth/forgot-password", (req, res) => {
  const { email } = req.body;
  if (!email) {
    return res.status(400).json({ error: "Email is required." });
  }
  const db = getDB();
  const user = db.users.find((u: any) => u.email.toLowerCase() === email.toLowerCase());
  
  // Real high-fidelity simulation
  if (!user) {
    return res.status(404).json({ error: "Email not found." });
  }

  res.json({
    message: "Password reset link generated successfully.",
    resetLink: `https://codecraft.edu/reset?email=${encodeURIComponent(email)}&token=reset_${Math.random().toString(36).substring(2, 9)}`,
    verificationCode: Math.floor(100000 + Math.random() * 900000).toString()
  });
});

app.post("/api/auth/reset-password", (req, res) => {
  const { email, newPassword } = req.body;
  if (!email || !newPassword) {
    return res.status(400).json({ error: "Email and new password are required." });
  }
  const db = getDB();
  const userIndex = db.users.findIndex((u: any) => u.email.toLowerCase() === email.toLowerCase());
  if (userIndex === -1) {
    return res.status(404).json({ error: "User not found." });
  }

  db.users[userIndex].password = newPassword;
  saveDB(db);
  res.json({ message: "Password updated successfully!" });
});

app.get("/api/auth/profile", (req, res) => {
  const db = getDB();
  const user = verifyTokenAndGetUser(req.headers.authorization, db);
  if (!user) {
    return res.status(401).json({ error: "Unauthorized access." });
  }
  const { password: _, ...userProfile } = user;
  res.json(userProfile);
});

// 2. Submit Quiz Results
app.post("/api/quiz/submit", (req, res) => {
  const db = getDB();
  const user = verifyTokenAndGetUser(req.headers.authorization, db);
  if (!user) {
    return res.status(401).json({ error: "Unauthorized access." });
  }

  const { subject, difficulty, score, totalQuestions, accuracy, timeTaken, correctAnswersCount } = req.body;
  if (!subject || !difficulty || score === undefined || !totalQuestions || accuracy === undefined) {
    return res.status(400).json({ error: "Incomplete quiz submit parameters." });
  }

  // Calculate Coin Reward
  // Correct answer (+10 coins per correct answer, so score / totalQuestions * 10 * totalQuestions)
  const calculatedCorrectCount = correctAnswersCount !== undefined 
    ? correctAnswersCount 
    : Math.round((accuracy / 100) * totalQuestions);
    
  let earnedCoins = calculatedCorrectCount * 10;
  
  // Quiz completion (+50 coins)
  earnedCoins += 50;

  // Perfect Score (+100 coins)
  const isPerfect = accuracy === 100;
  if (isPerfect) {
    earnedCoins += 100;
  }

  user.coins += earnedCoins;

  // Track specific quiz Attempt
  const newAttempt: QuizAttempt = {
    id: "att_" + Math.random().toString(36).substring(2, 9),
    subject,
    difficulty,
    score,
    totalQuestions,
    accuracy,
    timeTaken: timeTaken || 120,
    completedAt: new Date().toISOString(),
    correctAnswersCount: calculatedCorrectCount
  };

  user.quizAttempts.push(newAttempt);

  // Recalculate weak and strong areas
  // Gather overall results per subject
  const subjectScores: Record<string, { totalAcc: number; count: number }> = {};
  user.quizAttempts.forEach((att: QuizAttempt) => {
    if (!subjectScores[att.subject]) {
      subjectScores[att.subject] = { totalAcc: 0, count: 0 };
    }
    subjectScores[att.subject].totalAcc += att.accuracy;
    subjectScores[att.subject].count += 1;
  });

  const strongs: string[] = [];
  const weaks: string[] = [];

  Object.entries(subjectScores).forEach(([sub, data]) => {
    const avg = data.totalAcc / data.count;
    if (avg >= 80) {
      strongs.push(sub);
    } else if (avg < 65) {
      weaks.push(sub);
    }
  });

  user.strongSubjects = strongs;
  user.weakSubjects = weaks;

  // Badge System Evaluation
  const unlockedBadges: string[] = [];

  // 🏅 Quiz Master (Attempted 5+ quizzes)
  if (user.quizAttempts.length >= 5 && !user.badges.find((b: Badge) => b.id === "b_qm")) {
    const b: Badge = {
      id: "b_qm",
      name: "Quiz Master",
      description: "Successfully attempted 5+ learning quizzes!",
      icon: "🏅",
      unlockedAt: new Date().toISOString()
    };
    user.badges.push(b);
    unlockedBadges.push(b.name);
  }

  // 🏅 SQL Expert
  if (subject === Subject.SQL && difficulty === Difficulty.Hard && isPerfect && !user.badges.find((b: Badge) => b.id === "b_sql")) {
    const b: Badge = {
      id: "b_sql",
      name: "SQL Expert",
      description: "Scored 100% on a Hard SQL assessment!",
      icon: "🏅",
      unlockedAt: new Date().toISOString()
    };
    user.badges.push(b);
    unlockedBadges.push(b.name);
  }

  // 🏅 Python Ninja
  if (subject === Subject.Python && isPerfect && !user.badges.find((b: Badge) => b.id === "b_py")) {
    const b: Badge = {
      id: "b_py",
      name: "Python Ninja",
      description: "Represented Python programming flawlessly!",
      icon: "🏅",
      unlockedAt: new Date().toISOString()
    };
    user.badges.push(b);
    unlockedBadges.push(b.name);
  }

  // 🏅 DSA Warrior
  if (subject === Subject.DSA && (difficulty === Difficulty.Medium || difficulty === Difficulty.Hard) && isPerfect && !user.badges.find((b: Badge) => b.id === "b_dsa")) {
    const b: Badge = {
      id: "b_dsa",
      name: "DSA Warrior",
      description: "Answered self-balancing tree & complex graphs accurately!",
      icon: "🏅",
      unlockedAt: new Date().toISOString()
    };
    user.badges.push(b);
    unlockedBadges.push(b.name);
  }

  saveDB(db);
  res.json({
    attempt: newAttempt,
    earnedCoins,
    isPerfect,
    newCoinsTotal: user.coins,
    unlockedBadges,
    weakSubjects: user.weakSubjects,
    strongSubjects: user.strongSubjects
  });
});

// 3. Leaderboard
app.get("/api/leaderboard", (req, res) => {
  const db = getDB();
  const currentUser = verifyTokenAndGetUser(req.headers.authorization, db);

  // Compile entries
  const list: LeaderboardEntry[] = db.users.map((u: any) => {
    const attemptsCount = u.quizAttempts.length;
    const avgAccuracy = attemptsCount > 0 
      ? Math.round(u.quizAttempts.reduce((sum: number, cur: any) => sum + cur.accuracy, 0) / attemptsCount)
      : 0;

    return {
      name: u.name,
      coins: u.coins,
      dailyStreak: u.dailyStreak,
      quizzesAttempted: attemptsCount,
      accuracy: avgAccuracy,
      isCurrentUser: currentUser ? currentUser.id === u.id : false
    };
  });

  // Sort by Coins descending
  list.sort((a, b) => b.coins - a.coins);

  // Inject ranks
  const rankedList = list.map((entry, index) => ({
    ...entry,
    rank: index + 1
  }));

  res.json(rankedList);
});

// 4. AI Tutor Route (Powered by Gemini)
app.post("/api/ai/tutor", async (req, res) => {
  const db = getDB();
  const user = verifyTokenAndGetUser(req.headers.authorization, db);
  if (!user) {
    return res.status(401).json({ error: "Unauthorized access." });
  }

  const { message, subject, chatHistory } = req.body;
  if (!message) {
    return res.status(400).json({ error: "Message is required." });
  }

  try {
    // Increment AI counters
    if (!db.aiUsageCounters) {
      db.aiUsageCounters = {};
    }
    const currentCount = (db.aiUsageCounters[user.id] || 0) + 1;
    db.aiUsageCounters[user.id] = currentCount;

    // Check if AI Explorer badge is unlocked
    if (currentCount >= 5 && !user.badges.find((b: Badge) => b.id === "b_ae")) {
      user.badges.push({
        id: "b_ae",
        name: "AI Explorer",
        description: "Engaged in deep dialogue with the AI Learning Companion 5+ times!",
        icon: "🏅",
        unlockedAt: new Date().toISOString()
      });
    }
    saveDB(db);

    // Build chat structure or prompt with history
    const contextStr = subject ? `\n[Context: Student has chosen Subject: "${subject}"]` : "";
    const systemPrompt = `You are CodeCraft's Expert AI Personal Tutor. 
Provide extremely concise, practical, and correct teaching content.
Format your response elegantly in Markdown.
Always use bullet points, clean headings, and highlight critical words.
If requested code: output production-ready TypeScript/Java/Python/SQL depending on the question.
Include a dry-run explanation or practice questions if it makes the study topic much clearer.
Current context:
- Student's name: ${user.name}
- Current subject of interest: ${subject || "General Engineering/Placement Preparation"}
- Coins: ${user.coins}
- Streak: ${user.dailyStreak} days
${contextStr}
Reply naturally, keep it professional and highly educational. Avoid excessive greeting filler.`;

    const chatParts: any[] = [];
    if (chatHistory && Array.isArray(chatHistory)) {
      chatHistory.slice(-6).forEach((h: any) => {
        chatParts.push({ text: `${h.role === "user" ? "Student" : "Tutor"}: ${h.content}\n` });
      });
    }
    chatParts.push({ text: `Student says: ${message}` });

    if (!aiKey) {
      // Offline fallback when no key is configured
      return res.json({
        text: `**Hello ${user.name}!** \n\nI am currently running in offline preview mode because no Gemini API key was detected in the environment secrets.\n\nHere is a conceptual guide to your query *"${message}"*:\n- In **Core Tech Interviews**, standard concepts such as AVL Tree insertion complexity of $O(\\log n)$ and transitivity in DBMS database normalizations ($3^{rd}$ Normal Form) represent core evaluation criteria.\n- To activate real-time, production-strength AI teaching, configure your \`GEMINI_API_KEY\` in standard **Secrets** panel!`
      });
    }

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: chatParts.map(p => p.text).join("\n"),
      config: {
        systemInstruction: systemPrompt,
        temperature: 0.7,
      },
    });

    res.json({ text: response.text });
  } catch (error: any) {
    console.error("Gemini AI API failure:", error);
    res.status(500).json({ error: "Tutor was unable to fetch response. Try checking your credentials." });
  }
});

// 5. AI Recommendations (Powered by Gemini)
app.post("/api/ai/recommend", async (req, res) => {
  const db = getDB();
  const user = verifyTokenAndGetUser(req.headers.authorization, db);
  if (!user) {
    return res.status(401).json({ error: "Unauthorized access." });
  }

  try {
    const attemptsSummary = user.quizAttempts.map((att: QuizAttempt) => 
      `- ${att.subject} (${att.difficulty} Level): Score ${att.score}/${att.totalQuestions * 10} (${att.accuracy}% Accuracy) on ${att.completedAt.split("T")[0]}`
    ).join("\n");

    const systemPrompt = `You are an elite Placement & Engineering Coach analyzing Student Metrics.
Read the student's recent quiz score summary carefully and produce a comprehensive study plan in elegant Markdown format.
Focus strictly on:
1. **Identified Strong Subjects**: Congratulate them on topics where accuracy >= 80%.
2. **Identified Weak Subjects**: Highlight areas of risk (accuracy < 65% or unattempted foundational blocks).
3. **Weekly Practice Roadmap & Checklist**: Provide a distinct 3-step actionable guide. E.g., 'Practice Trees and Graphs - focus heavily on DFS / BFS on LeetCode'.
4. **Mock Interview Tips corresponding to their strongest skills.**

Format beautifully using bold highlights and numbered cards. Preserve a welcoming, highly focused, mentorship vibe.`;

    const userPrompt = `Generate studies recommendation for ${user.name}.
Recent Quiz Attempts:
${attemptsSummary || "No quizzes attempted yet. Student has 100 starting coins and is ready to attempt their first DSA/DBMS challenge!"}
Strong areas marked: ${user.strongSubjects.join(", ") || "None registered yet"}
Weak areas marked: ${user.weakSubjects.join(", ") || "None registered yet"}`;

    if (!aiKey) {
      // Offline fallback recommendation
      return res.json({
        text: `### 🎯 Personal Learning Recommendations for ${user.name}

*Note: running in offline sandbox environment. No active Gemini API key found to query live insights.*

#### 🛠️ Analysis & Weak Areas
- **DSA & DBMS Foundations**: 
  We noticed you need targeted exercises on Trees and Graphs. Focus on **DFS**, **BFS**, and **Binary Trees**.
- **Quiz Goals**: 
  Take a **Medium DSA** or **Hard DBMS** quiz soon to earn up to +150 Coins and unlock the premium **DSA Warrior** Badge!

#### 🚀 3-Step Action Plan
1. **Study Trees**: Spend 30 minutes reading the AVL balanced tree height principles. Balanced tree operations maintain O(log n) time complexity.
2. **Write SQL**: Practice nested aggregate functions for query execution optimizations.
3. **Attempt Quiz**: Test your mastery with a DBMS assessment.`
      });
    }

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: userPrompt,
      config: {
        systemInstruction: systemPrompt,
        temperature: 0.6,
      }
    });

    res.json({ text: response.text });
  } catch (error: any) {
    console.error("Gemini recommendations error:", error);
    res.status(500).json({ error: "Recommendations service failed." });
  }
});

// Serve frontend assets
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    // Vite Dev Server middleware
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Production static builds
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`CodeCraft full-stack server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
