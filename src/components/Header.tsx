import { Mail, Phone, MapPin, Linkedin, Sparkles, FileText, Bot } from "lucide-react";

interface HeaderProps {
  viewMode: "interactive" | "resume";
  setViewMode: (mode: "interactive" | "resume") => void;
  onOpenChat: () => void;
}

export default function Header({ viewMode, setViewMode, onOpenChat }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-white/5 bg-[#020203]/80 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 sm:px-8">
        
        {/* Identical high-contrast logo details inspired by Immersive UI */}
        <div className="flex items-center gap-3.5">
          <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-purple-500 to-blue-500 p-[1px]">
            <div className="flex h-full w-full items-center justify-center rounded-[11px] bg-[#020203]">
              <span className="font-mono text-sm font-black tracking-widest text-white">JV</span>
            </div>
            <div className="absolute -top-0.5 -right-0.5 h-2 w-2 rounded-full bg-purple-400 animate-ping" />
          </div>
          <div>
            <h1 className="font-sans text-sm font-black tracking-tighter text-white uppercase sm:text-base">
              JOHITHVARSHAN A S
            </h1>
            <p className="font-mono text-[9px] text-white/40 tracking-widest uppercase">
              Artificial Intelligence & Data Science
            </p>
          </div>
        </div>

        {/* Navigation, switcher, and actions */}
        <div className="flex items-center gap-4">
          <div className="flex items-center rounded-full bg-white/5 p-1 border border-white/10 shadow-inner">
            <button
              id="switch-btn-interactive"
              onClick={() => setViewMode("interactive")}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full font-sans text-[11px] font-bold tracking-tight uppercase transition-all cursor-pointer ${
                viewMode === "interactive"
                  ? "bg-white text-black font-extrabold shadow-lg"
                  : "text-white/50 hover:text-white"
              }`}
            >
              <Sparkles className="h-3 w-3" />
              <span>Interactive</span>
            </button>
            <button
              id="switch-btn-resume"
              onClick={() => setViewMode("resume")}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full font-sans text-[11px] font-bold tracking-tight uppercase transition-all cursor-pointer ${
                viewMode === "resume"
                  ? "bg-white text-black font-extrabold shadow-lg"
                  : "text-white/50 hover:text-white"
              }`}
            >
              <FileText className="h-3 w-3" />
              <span>Academic Resume</span>
            </button>
          </div>

          {/* Consultation button */}
          <button
            id="header-btn-chat"
            onClick={onOpenChat}
            className="hidden sm:flex items-center gap-2 rounded-full border border-white/10 hover:border-white/30 bg-white/5 px-4 py-1.5 font-sans text-xs font-bold tracking-tight text-white hover:bg-white/10 transition-all cursor-pointer"
          >
            <Bot className="h-3.5 w-3.5 text-purple-400" />
            <span>Consult Agent</span>
          </button>
        </div>
      </div>

      {/* Sub-header address ribbon */}
      <div className="border-t border-white/5 bg-[#020203]/50 py-2">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-y-2 px-6 sm:px-8 font-mono text-[10px] text-white/45 uppercase tracking-widest">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <a href="mailto:asjohithvarshan@outlook.com" className="flex items-center gap-1.5 hover:text-white transition-colors">
              <Mail className="h-3.5 w-3.5 text-purple-400" />
              <span className="normal-case select-all">asjohithvarshan@outlook.com</span>
            </a>
            <span className="hidden sm:inline text-white/10">|</span>
            <a href="tel:+919710410451" className="flex items-center gap-1.5 hover:text-white transition-colors">
              <Phone className="h-3.5 w-3.5 text-blue-400" />
              <span className="select-all">(+91) 9710410451</span>
            </a>
            <span className="hidden sm:inline text-white/10">|</span>
            <div className="flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-emerald-400" />
              <span>Chennai, India</span>
            </div>
          </div>
          <div>
            <a 
              href="https://linkedin.com" 
              target="_blank" 
              rel="noreferrer" 
              className="flex items-center gap-1 hover:text-white transition-colors"
            >
              <Linkedin className="h-3.5 w-3.5 text-blue-400" />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
