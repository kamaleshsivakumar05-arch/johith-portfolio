import { motion } from "motion/react";
import { Brain, ArrowRight, CornerDownRight, Award, ChevronRight, Terminal } from "lucide-react";

interface HeroProps {
  onOpenChat: () => void;
  onExploreSkills: () => void;
}

export default function Hero({ onOpenChat, onExploreSkills }: HeroProps) {
  return (
    <section className="relative overflow-hidden bg-[#020203] py-20 lg:py-28 border-b border-white/5">
      
      {/* 1. Atmospheric Background Elements - Immersive UI theme */}
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-5%] right-[-5%] w-[400px] h-[400px] bg-blue-600/15 rounded-full blur-[100px] pointer-events-none" />
      
      {/* 2. Abstract Grid overlay for a high-tech data science motif */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:3.5rem_3.5rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_40%,#000_70%,transparent_100%)] opacity-75 pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-6 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12">
          
          {/* Main Visual Typography Area */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            
            {/* Pill Indicator */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex w-fit items-center gap-2 rounded-full bg-white/5 px-4 py-1.5 border border-white/10 text-[10px] font-mono tracking-widest uppercase text-purple-400"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-purple-400 animate-pulse" />
              <span>Seeking Data Science Internship</span>
            </motion.div>

            {/* Giant Immersive Typography Title */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mt-6 text-left"
            >
              <h2 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold leading-[0.95] tracking-tighter text-white uppercase font-sans">
                CRAFTING <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white/85 to-white/40">
                  DECISIVE AI
                </span> <br />
                MODELS
              </h2>
            </motion.div>

            {/* Dynamic Intro Paragraph */}
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-6 font-sans text-sm sm:text-base text-white/50 max-w-xl leading-relaxed"
            >
              Hi, I am <strong className="text-white font-extrabold">Johithvarshan A S</strong>, an academic specialist in Artificial Intelligence & Data Science at Dhanalakshmi Srinivasan Engineering College (graduating 2027). I engineer high-fidelity statistics, model datasets, and build predictive machine learning systems.
            </motion.p>

            {/* Micro CTAs */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <button
                id="hero-proxy-agent-btn"
                onClick={onOpenChat}
                className="group flex items-center gap-2 rounded-full bg-white text-black px-6 py-2.5 font-sans text-xs font-black uppercase tracking-widest hover:bg-white/90 transition-all active:scale-98 cursor-pointer"
              >
                <span>Consult AI Proxy</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </button>

              <button
                id="hero-skills-matrix-btn"
                onClick={onExploreSkills}
                className="flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 px-5 py-2.5 font-sans text-xs font-bold uppercase tracking-widest text-white transition-all cursor-pointer"
              >
                <span>Explore ML Matrix</span>
              </button>
            </motion.div>

            {/* Stats strip matching footer style */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mt-12 grid grid-cols-3 gap-6 border-t border-white/5 pt-8 font-mono"
            >
              <div>
                <span className="text-[10px] text-white/30 uppercase tracking-widest block">Academic Scope</span>
                <span className="text-xs text-white/80 mt-1 block">B.Tech AI & DS</span>
              </div>
              <div className="border-l border-white/5 pl-6">
                <span className="text-[10px] text-white/30 uppercase tracking-widest block">Expected Grad</span>
                <span className="text-xs text-white/80 mt-1 block">Summer 2027</span>
              </div>
              <div className="border-l border-white/5 pl-6">
                <span className="text-[10px] text-white/30 uppercase tracking-widest block">Vetted Stack</span>
                <span className="text-xs text-white/80 mt-1 block">Python / ML</span>
              </div>
            </motion.div>

          </div>

          {/* Right Column: Immersive interactive sandboxing representation */}
          <div className="lg:col-span-5 relative mt-6 lg:mt-0">
            <motion.div 
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="relative overflow-hidden rounded-2xl border border-white/5 bg-[#08080a] p-6 shadow-2xl"
            >
              {/* Window Controls */}
              <div className="flex items-center justify-between border-b border-white/5 pb-4">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
                </div>
                <div className="font-mono text-[9px] text-white/30 uppercase tracking-wider flex items-center gap-1">
                  <Terminal className="h-3 w-3" />
                  <span>johithvarshan_model.py</span>
                </div>
              </div>

              {/* Code blocks and definitions */}
              <div className="mt-5 space-y-4 text-xs font-mono select-none">
                <div className="text-white/40">
                  <span className="text-purple-400">from</span> sklearn.ensemble <span className="text-purple-400">import</span> RandomForestRegressor
                  <br />
                  <span className="text-purple-400">import</span> pandas <span className="text-purple-400">as</span> pd
                </div>

                <div className="text-white/80">
                  <span className="text-blue-400">def</span> <span className="text-amber-400">initialize_pipeline</span>():
                  <div className="pl-4 text-white/50">
                    context = &#123;
                    <div className="pl-4">
                      <span className="text-emerald-400">"candidate"</span>: <span className="text-white">"Johithvarshan A S"</span>,
                      <br />
                      <span className="text-emerald-400">"focus"</span>: <span className="text-white">"Machine Learning Models"</span>,
                      <br />
                      <span className="text-emerald-400">"certifications"</span>: <span className="text-white">["HackerRank", "FreeCodeCamp"]</span>
                    </div>
                    &#125;
                    <br />
                    <span className="text-purple-400">return</span> context
                  </div>
                </div>

                <div className="bg-white/5 rounded-lg border border-white/5 p-3.5 space-y-2 mt-4">
                  <div className="flex items-center gap-1.5 text-[10px] text-purple-400 font-bold uppercase tracking-wider">
                    <Award className="h-3.5 w-3.5" />
                    <span>Academic Badges</span>
                  </div>
                  <div className="space-y-1 text-[11px] text-white/70 font-sans">
                    <div className="flex items-center gap-1.5">
                      <CornerDownRight className="h-3 w-3 text-white/35 shrink-0" />
                      <span>Python Core (HackerRank Verified)</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <CornerDownRight className="h-3 w-3 text-white/35 shrink-0" />
                      <span>Data Analytics (FreeCodeCamp Certified)</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <CornerDownRight className="h-3 w-3 text-white/35 shrink-0" />
                      <span>Cloud Computing (NPTEL Online Certified)</span>
                    </div>
                  </div>
                </div>
              </div>

            </motion.div>
          </div>

        </div>
      </div>

    </section>
  );
}
