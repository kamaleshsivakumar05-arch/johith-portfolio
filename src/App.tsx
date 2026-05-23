import { useState, useEffect } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Competencies from "./components/Competencies";
import Projects from "./components/Projects";
import ResumeView from "./components/ResumeView";
import ChatProxy from "./components/ChatProxy";
import { MessageSquare, Bot, ArrowRight, Github, Linkedin, Award, Cpu, Brain, Database } from "lucide-react";

export default function App() {
  const [viewMode, setViewMode] = useState<"interactive" | "resume">("interactive");
  const [isChatOpen, setIsChatOpen] = useState<boolean>(false);
  const [currentTime, setCurrentTime] = useState<string>("");

  // Real-time ticking clock for footer (high-fidelity feature)
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      // Format as e.g. "09:45:15 AM"
      setCurrentTime(now.toLocaleTimeString("en-US", { hour12: true }));
    };
    
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Simple scroll utility
  const scrollToSkills = () => {
    document.getElementById("skills-section")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="relative min-h-screen bg-[#020203] text-white font-sans overflow-x-hidden flex flex-col justify-between selection:bg-purple-500 selection:text-white">
      
      {/* 1. Global Header Navigation */}
      <Header 
        viewMode={viewMode} 
        setViewMode={setViewMode} 
        onOpenChat={() => setIsChatOpen(true)} 
      />

      {/* 2. Switchable Core Content Panels */}
      <main className="flex-1">
        {viewMode === "interactive" ? (
          <div>
            {/* Immersive Hero section */}
            <Hero 
              onOpenChat={() => setIsChatOpen(true)} 
              onExploreSkills={scrollToSkills} 
            />

            {/* Selected Projects Grid */}
            <Projects />

            {/* Core Competencies Matrix */}
            <Competencies />

            {/* Extra High-Fidelity Call-out: Hiring Prompt */}
            <section className="relative overflow-hidden py-16 bg-[#020203] border-b border-white/5">
              <div className="absolute inset-0 bg-radial-gradient(at_top_right,rgba(168,85,247,0.04),transparent_50%) pointer-events-none" />
              <div className="mx-auto max-w-5xl px-6 sm:px-8">
                <div className="rounded-2xl bg-gradient-to-br from-white/10 to-transparent p-[1px] border border-white/5 shadow-2xl">
                  <div className="rounded-2xl bg-[#08080a] p-8 sm:p-12 text-center relative overflow-hidden">
                    
                    {/* Tiny decor circles */}
                    <div className="absolute top-0 right-0 h-24 w-24 bg-purple-500/10 blur-[40px] rounded-full" />
                    <div className="absolute bottom-0 left-0 h-24 w-24 bg-blue-500/15 blur-[40px] rounded-full" />

                    <div className="relative z-10 max-w-2xl mx-auto flex flex-col items-center">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-purple-500/10 border border-purple-500/20 text-purple-400 mb-6">
                        <Cpu className="h-6 w-6 animate-pulse" />
                      </div>
                      
                      <h3 className="font-sans text-2xl sm:text-3xl font-extrabold tracking-tight text-white uppercase">
                        Interested in Collaborative ML or Internships?
                      </h3>
                      
                      <p className="mt-4 font-sans text-sm text-white/50 leading-relaxed">
                        I am highly adapted to analytical modeling, predictive algorithms, and statistical validation workflows. You can query my virtual agent about specific credentials instantly, or dispatch an email directly to begin conversations.
                      </p>

                      <div className="mt-8 flex flex-wrap justify-center gap-3">
                        <button
                          id="cta-bottom-btn-chat"
                          onClick={() => setIsChatOpen(true)}
                          className="flex items-center gap-2 rounded-full bg-white text-black px-6 py-2.5 font-sans text-xs font-black uppercase tracking-widest hover:bg-white/90 transition-all cursor-pointer"
                        >
                          <span>Ask virtual agent</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                        <a
                          id="cta-bottom-mail-link"
                          href="mailto:asjohithvarshan@outlook.com"
                          className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 px-6 py-2.5 font-sans text-xs font-bold uppercase tracking-widest text-white transition-all"
                        >
                          <span>Send Email Inquiry</span>
                        </a>
                      </div>
                    </div>

                  </div>
                </div>
              </div>
            </section>
          </div>
        ) : (
          /* Formal Academic resume sheet representation */
          <div className="bg-[#020203]">
            <ResumeView />
          </div>
        )}
      </main>

      {/* 3. Global Immersive Footer Module */}
      <footer className="relative z-10 px-8 py-8 border-t border-white/5 bg-[#020203] flex flex-col md:flex-row items-center justify-between gap-y-4 text-[10px] uppercase tracking-widest text-white/30">
        <div className="flex flex-wrap gap-x-12 gap-y-2 justify-center text-center md:text-left">
          <div>
            Based in <span className="text-white/60 font-semibold">Chennai, India</span>
          </div>
          <div>
            Local Standard Time{" "}
            <span className="text-white/60 font-mono font-bold tracking-normal">{currentTime || "09:17 AM"}</span>
          </div>
        </div>

        <div className="flex gap-8 justify-center">
          <a 
            href="https://linkedin.com" 
            target="_blank" 
            rel="noreferrer" 
            className="hover:text-white transition-colors flex items-center gap-1 font-bold"
          >
            <Linkedin className="h-3 w-3" />
            <span>LinkedIn</span>
          </a>
          <a 
            href="https://github.com" 
            target="_blank" 
            rel="noreferrer" 
            className="hover:text-white transition-colors flex items-center gap-1 font-bold"
          >
            <Github className="h-3 w-3" />
            <span>GitHub</span>
          </a>
        </div>

        <div className="text-center md:text-right">
          © {new Date().getFullYear()} JOHITHVARSHAN A S • DIGITAL DESIGN
        </div>
      </footer>

      {/* 4. Chat Proxy Assistant Overlay (Slide-Out Terminal) */}
      <ChatProxy 
        isOpen={isChatOpen} 
        onClose={() => setIsChatOpen(false)} 
      />

      {/* 5. Persistent Floating Recruiter Floating Capsule Button */}
      <div className="fixed bottom-6 left-6 z-30">
        <button
          id="btn-floating-agent"
          onClick={() => setIsChatOpen(true)}
          className="group flex items-center gap-2 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 px-4 py-2.5 text-xs font-bold uppercase tracking-widest text-white hover:opacity-90 shadow-xl shadow-purple-500/20 active:scale-95 transition-all cursor-pointer"
        >
          <Bot className="h-4.5 w-4.5 animate-pulse" />
          <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 ease-out whitespace-nowrap">
            Ask Gemini Agent
          </span>
        </button>
      </div>

    </div>
  );
}
