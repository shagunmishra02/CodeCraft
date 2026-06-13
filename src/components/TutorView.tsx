import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, Send, Copy, BookOpen, Clock, Bot, User, Check, RefreshCw, Code, MessageCircle, HelpCircle } from "lucide-react";
import { Subject, ChatMessage } from "../types.ts";

interface TutorViewProps {
  token: string;
}

const PRESET_TOPICS = [
  { label: "Explain Normalization", prompt: "Explain Normalization in DBMS with clear table examples up to 3NF.", category: "DBMS" },
  { label: "Difference TCP vs UDP", prompt: "What is the key difference between TCP and UDP protocols of Computer Networks? Provide a comparison table.", category: "Networking" },
  { label: "Solve Binary Search in Java", prompt: "Solve Binary Search in Java showing optimized O(log n) code with a dry run.", category: "DSA" },
  { label: "What is Deadlock?", prompt: "What is Deadlock in operating systems? Explain the 4 Coffman conditions briefly.", category: "OS" },
  { label: "Write a perfect SQL join", prompt: "Explain SQL INNER vs LEFT vs FULL outer join with sample query examples.", category: "SQL" },
  { label: "Resume & Placement Tips", prompt: "What are the top 3 projects to put on a resume for placement preparation? How can I style my developer portfolio?", category: "Career" }
];

export default function TutorView({ token }: TutorViewProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "model",
      content: "Hello! I am CodeCraft's resident AI Learning Companion. Ask me complex DSA doubts, coding questions, DBMS structural queries, or standard placement and resume advice. \n\nSelect a preset topic below to immediately explore concepts, or write your own specific query!",
      timestamp: new Date().toLocaleTimeString()
    }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [activePreset, setActivePreset] = useState("");
  const [selectedSubject, setSelectedSubject] = useState<string>("General");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const endOfChatRef = useRef<HTMLDivElement | null>(null);

  // Scroll to bottom on updates
  useEffect(() => {
    endOfChatRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim()) return;

    const userMsg: ChatMessage = {
      id: "msg_" + Math.random().toString(36).substring(2, 9),
      role: "user",
      content: textToSend,
      timestamp: new Date().toLocaleTimeString()
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      // Gather chat history to parse to endpoint
      const historyPayload = messages.map((m) => ({
        role: m.role,
        content: m.content
      }));

      const res = await fetch("/api/ai/tutor", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          message: textToSend,
          subject: selectedSubject === "General" ? undefined : selectedSubject,
          chatHistory: historyPayload
        })
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Tutor response failed.");
      }

      const tutorMsg: ChatMessage = {
        id: "msg_" + Math.random().toString(36).substring(2, 9),
        role: "model",
        content: data.text || "I was unable to complete the concept explanation. Check model logs.",
        timestamp: new Date().toLocaleTimeString()
      };

      setMessages((prev) => [...prev, tutorMsg]);
    } catch (err: any) {
      const errorMsg: ChatMessage = {
        id: "err_" + Math.random().toString(36).substring(2, 9),
        role: "model",
        content: `⚠️ Failed to fetch response: ${err.message || "Checking server status."}`,
        timestamp: new Date().toLocaleTimeString()
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setLoading(false);
    }
  };

  const handleCopyText = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  // Simple and highly effective custom Markdown parser to format headers, lists, code boxes & tables!
  const renderMessageContent = (text: string, messageId: string) => {
    const lines = text.split("\n");
    let isInsideCodeBlock = false;
    let codeBuffer: string[] = [];
    let codeLanguage = "";
    
    const parsedNodes: React.ReactNode[] = [];

    lines.forEach((line, index) => {
      // Check for code block opening/closing
      if (line.trim().startsWith("```")) {
        if (isInsideCodeBlock) {
          // Close Code Block
          const fullCode = codeBuffer.join("\n");
          const blockId = `${messageId}_code_${index}`;
          parsedNodes.push(
            <div key={blockId} className="my-3 border border-slate-800 rounded-2xl bg-slate-950 font-mono text-xs overflow-hidden shadow-lg">
              <div className="bg-slate-900 px-4 py-2 flex items-center justify-between text-slate-400 border-b border-slate-800 text-[10px] font-bold uppercase tracking-wider">
                <span className="flex items-center gap-1.5 font-sans">
                  <Code className="w-4 h-4 text-indigo-400" />
                  {codeLanguage || "code syntax"}
                </span>
                <button
                  onClick={() => handleCopyText(fullCode, blockId)}
                  className="flex items-center gap-1 hover:text-white transition-all text-[10px]"
                >
                  {copiedId === blockId ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      Copied!
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      Copy Code
                    </>
                  )}
                </button>
              </div>
              <pre className="p-4 text-indigo-200 overflow-x-auto leading-relaxed select-all">
                <code>{fullCode}</code>
              </pre>
            </div>
          );
          codeBuffer = [];
          isInsideCodeBlock = false;
        } else {
          // Open Code Block
          isInsideCodeBlock = true;
          codeLanguage = line.trim().substring(3) || "typescript";
        }
        return;
      }

      if (isInsideCodeBlock) {
        codeBuffer.push(line);
        return;
      }

      // Headers parsing
      if (line.startsWith("### ")) {
        parsedNodes.push(
          <h4 key={index} className="text-sm font-extrabold text-slate-800 mt-3 mb-1 uppercase tracking-wide">
            {line.slice(4)}
          </h4>
        );
        return;
      }
      if (line.startsWith("## ") || line.startsWith("# ")) {
        const titleText = line.startsWith("## ") ? line.slice(3) : line.slice(2);
        parsedNodes.push(
          <h3 key={index} className="text-base font-extrabold text-indigo-950 mt-4 mb-2 border-b border-slate-100 pb-1">
            {titleText}
          </h3>
        );
        return;
      }

      // Bullet list items
      if (line.trim().startsWith("- ") || line.trim().startsWith("* ")) {
        parsedNodes.push(
          <li key={index} className="ml-4 list-disc text-slate-700 text-xs leading-relaxed my-0.5">
            {line.trim().slice(2)}
          </li>
        );
        return;
      }

      // Ordered list items
      const orderedMatch = line.trim().match(/^(\d+)\.\s(.*)/);
      if (orderedMatch) {
        parsedNodes.push(
          <li key={index} className="ml-4 list-decimal text-slate-700 text-xs leading-relaxed my-0.5 font-bold">
            <span className="font-normal text-slate-600">{orderedMatch[2]}</span>
          </li>
        );
        return;
      }

      // Normal lines / paragraph
      if (line.trim().length > 0) {
        parsedNodes.push(
          <p key={index} className="text-slate-700 text-xs leading-relaxed my-1.5">
            {line}
          </p>
        );
      } else {
        parsedNodes.push(<div key={index} className="h-2"></div>);
      }
    });

    return <div className="space-y-1 font-sans">{parsedNodes}</div>;
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 min-h-[75vh]">
      
      {/* 1. Sidebar Preset Prompts Control */}
      <div className="lg:col-span-1 space-y-4">
        
        {/* Preset selections */}
        <div className="bg-white border border-slate-100 rounded-3xl p-5 shadow-sm space-y-4">
          <div>
            <h2 className="text-sm font-bold text-slate-800 uppercase tracking-widest flex items-center gap-2">
              <MessageCircle className="w-4 h-4 text-indigo-600 animate-pulse" />
              Quick Study Doubts
            </h2>
            <p className="text-[10px] text-slate-400 mt-1">
              Click any shortcut to instantly initiate a customized tutor lesson block.
            </p>
          </div>

          <div className="space-y-2 pt-2">
            {PRESET_TOPICS.map((preset) => (
              <button
                key={preset.label}
                onClick={() => {
                  setActivePreset(preset.label);
                  setInput(preset.prompt);
                  handleSendMessage(preset.prompt);
                }}
                className="w-full p-3 bg-slate-50 hover:bg-indigo-50 border border-slate-150 rounded-2xl transition-all text-left group flex flex-col justify-between"
              >
                <div className="flex items-center justify-between w-full">
                  <span className="text-xs font-bold text-slate-800 group-hover:text-indigo-700">
                    {preset.label}
                  </span>
                  <span className="text-[9px] uppercase tracking-wider font-extrabold bg-white/80 text-slate-500 group-hover:bg-indigo-100 px-2 py-0.5 rounded border border-slate-200">
                    {preset.category}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Selected Context Subject */}
        <div className="bg-white border border-slate-100 rounded-3xl p-5 shadow-sm space-y-3">
          <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest">
            AI Tutorial Focus
          </label>
          <select
            value={selectedSubject}
            onChange={(e) => setSelectedSubject(e.target.value)}
            className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold outline-none focus:border-indigo-500"
          >
            <option value="General">General Engineering Prep</option>
            {Object.values(Subject).map((sub) => (
              <option key={sub} value={sub}>{sub}</option>
            ))}
          </select>
          <p className="text-[9px] text-slate-400 leading-normal">
            Instructs the tutor to optimize solutions matching this specific academic focus.
          </p>
        </div>

      </div>

      {/* 2. Main Chat Thread Area */}
      <div className="lg:col-span-3 flex flex-col justify-between bg-white border border-slate-100 rounded-3xl overflow-hidden shadow-sm h-[75vh]">
        
        {/* Chat Header */}
        <div className="p-4 bg-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-indigo-500/20 rounded-xl border border-indigo-400/30">
              <Bot className="w-5 h-5 text-indigo-400" />
            </div>
            <div>
              <h3 className="text-xs font-extrabold tracking-widest uppercase text-white font-sans flex items-center gap-1.5">
                AI Companion Tutor
                <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
              </h3>
              <p className="text-[10px] text-slate-400 flex items-center gap-1">
                Active context: <strong className="text-indigo-300 font-semibold">{selectedSubject}</strong>
              </p>
            </div>
          </div>
          
          <button
            onClick={() => {
              if (confirm("Reset conversation logs?")) {
                setMessages([
                  {
                    id: "welcome",
                    role: "model",
                    content: "Hello! Log reset successfully. What topic can I help explain today?",
                    timestamp: new Date().toLocaleTimeString()
                  }
                ]);
              }
            }}
            className="px-2.5 py-1.5 hover:bg-slate-800 rounded-xl border border-slate-800 text-[10px] text-slate-400 font-bold transition-all"
          >
            Clear Thread
          </button>
        </div>

        {/* Message Feeds Area */}
        <div className="flex-1 p-6 overflow-y-auto bg-slate-50/50 space-y-4">
          <AnimatePresence initial={false}>
            {messages.map((message) => {
              const isModel = message.role === "model";
              return (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${isModel ? "justify-start" : "justify-end"} gap-3 max-w-full`}
                >
                  {isModel && (
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-100 text-indigo-600 shadow-sm shrink-0">
                      <Bot className="w-4 h-4" />
                    </div>
                  )}

                  <div className="space-y-1 max-w-[85%]">
                    <div
                      className={`p-4 rounded-3xl ${
                        isModel
                          ? "bg-white text-slate-800 border border-slate-100 shadow-sm"
                          : "bg-indigo-600 text-white shadow-md shadow-indigo-100 rounded-tr-none"
                      }`}
                    >
                      {/* Message parsing rendering */}
                      {isModel ? (
                        renderMessageContent(message.content, message.id)
                      ) : (
                        <p className="text-xs leading-relaxed font-sans">{message.content}</p>
                      )}
                    </div>
                    
                    <div className="flex items-center gap-1 justify-end px-2 text-[9px] text-slate-400 font-medium">
                      <span>{message.timestamp}</span>
                    </div>
                  </div>

                  {!isModel && (
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-900 text-white shadow-sm shrink-0">
                      <User className="w-4 h-4" />
                    </div>
                  )}
                </motion.div>
              );
            })}

            {loading && (
              <motion.div
                key="loading"
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex justify-start gap-3"
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-100 text-indigo-600 animate-spin shrink-0">
                  <RefreshCw className="w-4 h-4" />
                </div>
                <div className="bg-white border border-slate-100 text-slate-500 rounded-3xl p-4 shadow-sm text-xs italic flex items-center gap-2">
                  <span>Tutor is formulating solution, formatting structures...</span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          <div ref={endOfChatRef} />
        </div>

        {/* Input Controls Footer */}
        <div className="p-4 bg-white border-t border-slate-100">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage(input);
            }}
            className="flex items-center gap-2"
          >
            <input
              type="text"
              required
              value={input}
              disabled={loading}
              onChange={(e) => setInput(e.target.value)}
              className="flex-1 px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-xs font-semibold outline-none focus:border-indigo-500 text-slate-800 placeholder-slate-400"
              placeholder="Ask: 'Solve Binary Search in Java' or 'What is normalization in DBMS?'..."
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="p-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl transition-all shadow-md shadow-indigo-100 disabled:opacity-40"
            >
              <Send className="w-4.5 h-4.5" />
            </button>
          </form>
        </div>

      </div>

    </div>
  );
}
