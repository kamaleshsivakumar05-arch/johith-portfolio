import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Send, Bot, User, Trash2, X, Sparkles, MessageSquare, Terminal, HelpCircle } from "lucide-react";
import { ChatMessage } from "../types";

interface ChatProxyProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ChatProxy({ isOpen, onClose }: ChatProxyProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "init",
      role: "model",
      text: "Hello! IAM Johith's virtual Agent Proxy. I'm connected to a Gemini AI model with full retrieval context about his academic resume, qualifications, and engineering projects. Ask me anything about his technical timeline!",
      timestamp: new Date()
    }
  ]);
  const [inputMessage, setInputMessage] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  const starterQuestions = [
    "What python certifications do you hold?",
    "Tell me about the Predictive Analytics model",
    "Where do you study and when is your graduation?",
    "How can I contact Johithvarshan?"
  ];

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: Math.random().toString(),
      role: "user",
      text: textToSend,
      timestamp: new Date()
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputMessage("");
    setIsLoading(true);

    try {
      // Build history for the conversation
      const msgHistory = messages.map(m => ({
        role: m.role,
        text: m.text
      }));

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: textToSend,
          history: msgHistory
        })
      });

      const data = await res.json();
      
      const replyText = data.response || "No response received. Please contact Johith directly at asjohithvarshan@outlook.com";
      
      setMessages((prev) => [
        ...prev,
        {
          id: Math.random().toString(),
          role: "model",
          text: replyText,
          timestamp: new Date()
        }
      ]);
    } catch (err) {
      console.error("Chat API error:", err);
      setMessages((prev) => [
        ...prev,
        {
          id: Math.random().toString(),
          role: "model",
          text: "I met a connection problem. But I can tell you that Johith is a pre-final year AI & Data Science B.Tech student at Dhanalakshmi Srinivasan Engineering College (2023 - 2027) skilled in Python, Scikit-learn, and Pandas. Reach him at: asjohithvarshan@outlook.com",
          timestamp: new Date()
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClearChat = () => {
    setMessages([
      {
        id: Math.random().toString(),
        role: "model",
        text: "System cache purged. Ask me another question about Johith's skills, qualifications, or credentials!",
        timestamp: new Date()
      }
    ]);
  };

  // Convert custom bold markup **text** and bullet points \n• into basic styled JSX elements
  const formatMarkdown = (txt: string) => {
    const lines = txt.split("\n");
    return lines.map((line, lIdx) => {
      // If it starts with a bullet indicator
      const isBullet = line.trim().startsWith("•") || line.trim().startsWith("-") || line.trim().startsWith("*");
      let lineText = line;
      if (isBullet) {
        lineText = line.trim().replace(/^[•\-\*]\s*/, "");
      }

      // Parse bold elements **something**
      const parts = lineText.split(/\*\*([^*]+)\*\*/g);
      const parsedText = parts.map((part, pIdx) => {
        if (pIdx % 2 === 1) {
          return <strong key={pIdx} className="font-extrabold text-white bg-white/5 px-1 rounded">{part}</strong>;
        }
        return part;
      });

      if (isBullet) {
        return (
          <li key={lIdx} className="ml-4 list-disc text-white/80 my-1 text-xs leading-relaxed">
            {parsedText}
          </li>
        );
      }

      return (
        <p key={lIdx} className="my-1.5 text-xs text-white/80 leading-relaxed min-h-[1.2rem]">
          {parsedText}
        </p>
      );
    });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay mask backing */}
          <div 
            className="fixed inset-0 z-40 bg-[#020203]/40 backdrop-blur-sm cursor-pointer"
            onClick={onClose}
          />

          {/* Floating Immersive Dialog Terminal */}
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="fixed right-4 bottom-4 z-50 w-full max-w-sm sm:max-w-md h-[580px] bg-gradient-to-br from-white/10 to-transparent p-0.5 rounded-2xl shadow-2xl overflow-hidden border border-white/5 flex flex-col"
          >
            <div className="bg-[#08080a] w-full h-full rounded-2xl flex flex-col overflow-hidden justify-between relative">
              
              {/* Internal decorative background blobs */}
              <div className="absolute top-[-10%] right-[-10%] w-32 h-32 bg-purple-600/10 rounded-full blur-2xl pointer-events-none" />
              <div className="absolute bottom-[-10%] left-[-10%] w-32 h-32 bg-blue-600/10 rounded-full blur-2xl pointer-events-none" />

              {/* Chat Header */}
              <div className="relative z-10 p-4 border-b border-white/5 bg-[#08080a]/80 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="relative flex h-8 w-8 items-center justify-center rounded-lg bg-purple-500/10 border border-purple-500/20">
                    <Bot className="h-4.5 w-4.5 text-purple-400" />
                    <span className="absolute -top-0.5 -right-0.5 h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                  </div>
                  <div>
                    <h4 className="font-sans text-xs font-bold text-white tracking-wide flex items-center gap-1.5">
                      AI Recruiter Proxy
                      <span className="bg-white/5 text-[9px] font-mono text-white/50 px-1.5 py-0.5 rounded border border-white/10 uppercase">
                        Gemini
                      </span>
                    </h4>
                    <p className="font-mono text-[9px] text-[#ffffff60]">
                      Ask about skills, certificates & projects
                    </p>
                  </div>
                </div>

                {/* Header Controls */}
                <div className="flex items-center gap-1.5">
                  <button
                    id="btn-chat-clear"
                    onClick={handleClearChat}
                    title="Purge chat logs"
                    className="p-1.5 text-white/40 hover:text-white hover:bg-white/5 rounded-lg transition-colors cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                  <button
                    id="btn-chat-close"
                    onClick={onClose}
                    className="p-1.5 text-white/40 hover:text-white hover:bg-white/5 rounded-lg transition-colors cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Messaging Panel Area */}
              <div className="relative z-10 flex-1 overflow-y-auto p-4 space-y-4">
                
                {/* Messages scroll list */}
                {messages.map((m) => {
                  const isModel = m.role === "model";
                  return (
                    <div
                      key={m.id}
                      className={`flex gap-3 max-w-[85%] ${
                        isModel ? "self-start" : "self-end ml-auto flex-row-reverse"
                      }`}
                    >
                      {/* Avatar icon */}
                      <div
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-md border text-xs ${
                          isModel
                            ? "bg-purple-500/10 border-purple-500/20 text-purple-400"
                            : "bg-white/10 border-white/10 text-white"
                        }`}
                      >
                        {isModel ? <Bot className="h-3.5 w-3.5" /> : <User className="h-3.5 w-3.5" />}
                      </div>

                      {/* Msg bubble container */}
                      <div
                        className={`rounded-xl px-3.5 py-2 text-xs border tracking-tight ${
                          isModel
                            ? "bg-white/5 border-white/5 text-white/90"
                            : "bg-white text-black font-medium border-white shadow-xl"
                        }`}
                      >
                        {isModel ? (
                          <div className="space-y-1">{formatMarkdown(m.text)}</div>
                        ) : (
                          <p className="leading-relaxed whitespace-pre-line">{m.text}</p>
                        )}
                      </div>
                    </div>
                  );
                })}

                {/* Loader when processing query */}
                {isLoading && (
                  <div className="flex gap-3 max-w-[85%] self-start">
                    <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border bg-purple-500/10 border-purple-500/20 text-purple-400">
                      <Bot className="h-3.5 w-3.5 animate-bounce" />
                    </div>
                    <div className="rounded-xl px-3.5 py-2.5 bg-white/5 border border-white/5 text-white/50 text-xs flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-purple-400 animate-ping" />
                      <span>Gemini is modeling a response...</span>
                    </div>
                  </div>
                )}
                
                <div ref={bottomRef} />
              </div>

              {/* Suggestions Chips & Send Input */}
              <div className="relative z-10 border-t border-white/5 p-3 space-y-3 bg-[#08080a]/95">
                
                {/* Render suggestion prompt badges contextually */}
                {messages.length < 3 && (
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-1 text-[10px] text-white/30 font-mono">
                      <HelpCircle className="h-3 w-3" />
                      <span>SUGGESTED RETRIEVAL QUESTIONS:</span>
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {starterQuestions.map((q, idx) => (
                        <button
                          id={`suggest-chat-q-${idx}`}
                          key={idx}
                          onClick={() => handleSendMessage(q)}
                          className="bg-white/5 hover:bg-white/10 border border-white/5 hover:border-white/10 rounded-md px-2 py-1 font-sans text-[10px] text-white/70 transition-all text-left truncate max-w-full cursor-pointer"
                        >
                          {q}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Text input form block */}
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleSendMessage(inputMessage);
                  }}
                  className="flex gap-2"
                >
                  <input
                    id="input-chat-query"
                    type="text"
                    value={inputMessage}
                    onChange={(e) => setInputMessage(e.target.value)}
                    placeholder="Ask Gemini about Johith's resume..."
                    className="flex-1 bg-white/5 border border-white/10 focus:border-purple-400 focus:outline-none rounded-lg px-3 py-2 text-xs text-white placeholder-white/30 transition-all"
                  />
                  <button
                    id="btn-chat-send"
                    type="submit"
                    disabled={!inputMessage.trim() || isLoading}
                    className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-black hover:bg-white/90 disabled:bg-white/20 disabled:text-white/30 transition-colors cursor-pointer"
                  >
                    <Send className="h-3.5 w-3.5" />
                  </button>
                </form>

                {/* Disclaimer tagline */}
                <p className="text-[10px] font-mono text-white/25 text-center flex items-center justify-center gap-1">
                  <Terminal className="h-3 w-3" />
                  <span>Queries are parsed securely via server proxy.</span>
                </p>
              </div>

            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
