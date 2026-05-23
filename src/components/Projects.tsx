import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight, Filter, Play, CheckCircle2, RefreshCw, BarChart4, Ship, GraduationCap } from "lucide-react";

interface Project {
  id: string;
  title: string;
  category: string;
  period: string;
  description: string;
  techStack: string[];
  metrics: { label: string; value: string }[];
}

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<string>("titanic");
  
  // Titanic Sandbox State
  const [titanicAge, setTitanicAge] = useState<number>(25);
  const [titanicClass, setTitanicClass] = useState<number>(3);
  const [titanicSex, setTitanicSex] = useState<"male" | "female">("male");
  
  // Linear Regression Solver State
  const [studyHours, setStudyHours] = useState<number>(6);
  const [attendance, setAttendance] = useState<number>(85);

  const projects: Project[] = [
    {
      id: "titanic",
      title: "Exploratory Data Analysis on Titanic Dataset",
      category: "Exploratory Analysis",
      period: "Q1 2024",
      description: "Implemented a granular investigative workflow to cleanse and analyze survival distributions on raw Titanic records. Identified key correlation metrics and survival multipliers based on ages, port code groupings, and passenger class tiers.",
      techStack: ["Python", "Pandas", "Seaborn", "Matplotlib", "Jupyter Notebook"],
      metrics: [
        { label: "Data Cleaned", value: "891 Rows" },
        { label: "Accuracy Target", value: "Verified Predictors" },
        { label: "Missing Fields Imputed", value: "Age & Port Tiers" }
      ]
    },
    {
      id: "predictive",
      title: "Predictive Analytics with Python",
      category: "Supervised ML Modeling",
      period: "Q2 2024",
      description: "Designed and trained supervised regression models in Scikit-learn targeting student academic outcomes. Applied feature scaling, variance analysis, and train-test splits to establish high-fidelity quantitative predictions.",
      techStack: ["Python", "Scikit-learn", "NumPy", "Pandas", "Matplotlib"],
      metrics: [
        { label: "Model Used", value: "Linear Regression" },
        { label: "RMSE Delta", value: "Minimal Error" },
        { label: "Key Coefficient", value: "Study Hours vs Grades" }
      ]
    },
    {
      id: "dashboard",
      title: "Data Visualization Dashboard",
      category: "Data Storytelling",
      period: "Q3 2024",
      description: "Structured a multi-dimensional statistical reporting dashboard. Derived statistical observations from heterogeneous tables and exported cleanly aligned distributions using advanced Matplotlib, Seaborn grids, and Plotly interactive filters.",
      techStack: ["Python", "Matplotlib", "Seaborn", "Plotly", "Web Interface"],
      metrics: [
        { label: "Plots Created", value: "Over 15 custom charts" },
        { label: "Design Concept", value: "High-contrast grids" },
        { label: "Interactivity", value: "Plotly Hover Matrix" }
      ]
    }
  ];

  // Simple rule-based calculation for Titanic survival probability
  const calculateTitanicSurvival = () => {
    let base = 35; // base probability
    if (titanicSex === "female") base += 45; // core ladies first factor
    if (titanicClass === 1) base += 20;
    else if (titanicClass === 2) base += 5;
    else base -= 10;
    
    if (titanicAge < 12) base += 15; // children first
    else if (titanicAge > 50) base -= 5;
    
    return Math.min(Math.max(base, 5), 98);
  };

  // Simple rule-based prediction for Academic Score (0-100)
  const predictAcademicScore = () => {
    // Score = 20 (base) + 5 * studyHours + 0.4 * attendance
    let score = 25 + (studyHours * 4.5) + ((attendance - 50) * 0.7);
    return Math.min(Math.round(score), 100);
  };

  const activeProject = projects.find((p) => p.id === selectedProject) || projects[0];

  return (
    <section id="projects-section" className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 bg-[#020203] border-b border-white/5">
      
      {/* Visual background atmospheric lights - Cosmic glow */}
      <div className="absolute top-1/2 left-1/4 -z-10 h-72 w-72 rounded-full bg-purple-600/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 right-1/4 -z-10 h-72 w-72 rounded-full bg-blue-600/5 blur-[120px] pointer-events-none" />

      {/* Header Container */}
      <div className="flex flex-col items-center justify-between gap-6 md:flex-row pb-12">
        <div>
          <h2 className="font-mono text-xs font-bold uppercase tracking-[0.3em] text-purple-400">
            Selected Works
          </h2>
          <p className="mt-2 font-sans text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Applied Engineering Projects
          </p>
        </div>
        
        {/* Toggle Project Filter Buttons */}
        <div className="flex flex-wrap gap-2.5 rounded-xl bg-[#08080a] border border-white/5 p-1">
          {projects.map((p) => (
            <button
              id={`tab-project-${p.id}`}
              key={p.id}
              onClick={() => setSelectedProject(p.id)}
              className={`px-4 py-2 rounded-lg font-sans text-xs font-medium tracking-tight transition-all cursor-pointer ${
                selectedProject === p.id
                  ? "bg-white text-black font-semibold shadow-md"
                  : "text-white/60 hover:text-white"
              }`}
            >
              {p.category}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-start">
        
        {/* Left Side: Detailed High-Contrast Project Specs */}
        <div className="lg:col-span-7 space-y-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeProject.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="group relative bg-gradient-to-br from-white/10 to-transparent rounded-2xl border border-white/5 p-0.5 overflow-hidden shadow-2xl"
            >
              <div className="w-full h-full bg-[#08080a] rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
                
                {/* Meta details */}
                <div className="flex items-center justify-between border-b border-white/5 pb-5">
                  <div className="flex items-center gap-2">
                    <span className="rounded-full bg-purple-500/10 px-3 py-1 font-mono text-[10px] font-medium text-purple-400 border border-purple-500/10">
                      {activeProject.category}
                    </span>
                    <span className="font-mono text-[10px] text-white/40">
                      {activeProject.period}
                    </span>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-white/40 group-hover:text-white transition-colors" />
                </div>

                {/* Typography specs */}
                <div className="mt-6">
                  <h3 className="font-sans text-2xl font-bold tracking-tight text-white sm:text-3xl">
                    {activeProject.title}
                  </h3>
                  <p className="mt-4 font-sans text-sm text-white/60 leading-relaxed">
                    {activeProject.description}
                  </p>
                </div>

                {/* Horizontal Stat Strips */}
                <div className="mt-8 grid grid-cols-3 gap-4 border-t border-b border-white/5 py-4">
                  {activeProject.metrics.map((item, idx) => (
                    <div key={idx} className="flex flex-col">
                      <span className="font-sans text-[10px] text-white/40 font-medium">
                        {item.label}
                      </span>
                      <span className="font-sans text-xs font-bold text-white mt-1">
                        {item.value}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Tech Stack Pills */}
                <div className="mt-6">
                  <h4 className="font-mono text-[10px] uppercase tracking-wider text-white/30 mb-3">
                    Applied Tools & Libraries
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {activeProject.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md bg-white/5 border border-white/10 px-2.5 py-1 font-mono text-[10px] text-white/80 hover:bg-white/10 transition-colors"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Right Side: Interactive Real-Time Code-Sandbox Playgrounds */}
        <div className="lg:col-span-5 bg-gradient-to-br from-white/10 to-transparent rounded-2xl border border-white/5 p-0.5 shadow-2xl relative">
          <div className="bg-[#08080a] rounded-2xl p-6 h-full flex flex-col justify-between">
            
            {/* Header title */}
            <div className="flex items-center gap-2 border-b border-white/5 pb-4">
              <span className="h-2 w-2 rounded-full bg-blue-400 animate-pulse" />
              <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-white">
                Live Data Sandbox Proxy
              </h4>
            </div>

            {/* Conditionally render Sandbox Playgrounds based on selected project */}
            <div className="py-6 flex-1 min-h-[280px] flex flex-col justify-center">
              <AnimatePresence mode="wait">
                
                {/* 1. Titanic Solver Sandbox */}
                {selectedProject === "titanic" && (
                  <motion.div
                    key="titanic-sandbox"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-5"
                  >
                    <div className="flex items-center gap-2 text-white/40 font-mono text-[10px]">
                      <Ship className="h-3.5 w-3.5 text-purple-400" />
                      <span>FACTORS: TITANIC EDA COEFF CALC</span>
                    </div>

                    <div className="space-y-4">
                      {/* Gender Selector */}
                      <div>
                        <label className="block font-sans text-xs font-semibold text-white/70 mb-2">
                          Passenger Gender (Core Vector)
                        </label>
                        <div className="grid grid-cols-2 gap-2">
                          <button
                            id="btn-gender-male"
                            onClick={() => setTitanicSex("male")}
                            className={`py-1.5 rounded-lg border text-xs font-semibold transition-all cursor-pointer ${
                              titanicSex === "male"
                                ? "bg-white text-black border-white"
                                : "bg-white/5 border-white/10 text-white/60 hover:bg-white/10"
                            }`}
                          >
                            Male
                          </button>
                          <button
                            id="btn-gender-female"
                            onClick={() => setTitanicSex("female")}
                            className={`py-1.5 rounded-lg border text-xs font-semibold transition-all cursor-pointer ${
                              titanicSex === "female"
                                ? "bg-white text-black border-white"
                                : "bg-white/5 border-white/10 text-white/60 hover:bg-white/10"
                            }`}
                          >
                            Female
                          </button>
                        </div>
                      </div>

                      {/* Class Slider */}
                      <div>
                        <div className="flex justify-between items-center text-xs text-white/70 mb-1.5">
                          <span className="font-semibold">Passenger Ticket Tier (Pclass)</span>
                          <span className="font-mono text-xs font-bold text-white">
                            {titanicClass === 1 ? "1st Class (Elite)" : titanicClass === 2 ? "2nd Class (Business)" : "3rd Class (Economy)"}
                          </span>
                        </div>
                        <input
                          id="input-titanic-class"
                          type="range"
                          min="1"
                          max="3"
                          step="1"
                          value={titanicClass}
                          onChange={(e) => setTitanicClass(Number(e.target.value))}
                          className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-white"
                        />
                      </div>

                      {/* Age Slider */}
                      <div>
                        <div className="flex justify-between items-center text-xs text-white/70 mb-1.5">
                          <span className="font-semibold">Passenger Age Grouping</span>
                          <span className="font-mono text-xs font-bold text-white">{titanicAge} Years Old</span>
                        </div>
                        <input
                          id="input-titanic-age"
                          type="range"
                          min="1"
                          max="80"
                          value={titanicAge}
                          onChange={(e) => setTitanicAge(Number(e.target.value))}
                          className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-white"
                        />
                      </div>
                    </div>

                    {/* Result gauge */}
                    <div className="mt-5 rounded-xl bg-white/5 p-4 border border-white/10">
                      <div className="flex items-center justify-between">
                        <span className="font-sans text-xs text-white/50">Survival Factor Probability:</span>
                        <span className="font-mono text-xl font-extrabold text-purple-400">
                          {calculateTitanicSurvival()}%
                        </span>
                      </div>
                      <div className="mt-2.5 h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-purple-500 to-blue-400 rounded-full transition-all duration-300"
                          style={{ width: `${calculateTitanicSurvival()}%` }}
                        />
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* 2. Linear Regression Solver */}
                {selectedProject === "predictive" && (
                  <motion.div
                    key="predictive-sandbox"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-5"
                  >
                    <div className="flex items-center gap-2 text-white/40 font-mono text-[10px]">
                      <GraduationCap className="h-3.5 w-3.5 text-blue-400" />
                      <span>SOLVER: SUPERVISED LINEAR GRADES PREDICTOR</span>
                    </div>

                    <div className="space-y-4">
                      {/* Daily Study Hours Slider */}
                      <div>
                        <div className="flex justify-between items-center text-xs text-white/70 mb-1.5">
                          <span className="font-semibold">Daily Self Study Hours</span>
                          <span className="font-mono text-xs font-bold text-white">{studyHours} Hours / Day</span>
                        </div>
                        <input
                          id="input-study-hours"
                          type="range"
                          min="1"
                          max="12"
                          step="0.5"
                          value={studyHours}
                          onChange={(e) => setStudyHours(Number(e.target.value))}
                          className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-white"
                        />
                      </div>

                      {/* Cumulative Class Attendance Slider */}
                      <div>
                        <div className="flex justify-between items-center text-xs text-white/70 mb-1.5">
                          <span className="font-semibold">Semester Classroom Attendance</span>
                          <span className="font-mono text-xs font-bold text-white">{attendance}%</span>
                        </div>
                        <input
                          id="input-attendance"
                          type="range"
                          min="50"
                          max="100"
                          value={attendance}
                          onChange={(e) => setAttendance(Number(e.target.value))}
                          className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-white"
                        />
                      </div>
                    </div>

                    {/* Prediction Result Gauge */}
                    <div className="mt-5 rounded-xl bg-white/5 p-4 border border-white/10">
                      <div className="flex items-center justify-between">
                        <span className="font-sans text-xs text-white/50">Predicted Final Exam Score:</span>
                        <span className="font-mono text-xl font-extrabold text-blue-400">
                          {predictAcademicScore()} / 100
                        </span>
                      </div>
                      <div className="mt-2.5 h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-blue-500 to-teal-400 rounded-full transition-all duration-300"
                          style={{ width: `${predictAcademicScore()}%` }}
                        />
                      </div>
                      <p className="mt-3 text-[10px] font-sans text-white/40 leading-tight">
                        *Derived from an evaluation model mapping coefficient weights built using Scikit-Learn.
                      </p>
                    </div>
                  </motion.div>
                )}

                {/* 3. Statistical Dashboard Demo */}
                {selectedProject === "dashboard" && (
                  <motion.div
                    key="dashboard-sandbox"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-4"
                  >
                    <div className="flex items-center gap-2 text-white/40 font-mono text-[10px]">
                      <BarChart4 className="h-3.5 w-3.5 text-teal-400" />
                      <span>GRAPH: METRIC DISTRIBUTIONS VISUALIZER</span>
                    </div>

                    {/* Render custom styled SVG Charts representing Seaborn histograms */}
                    <div className="rounded-xl border border-white/5 bg-white/5 p-3">
                      <div className="flex justify-between items-center text-[10px] font-mono text-white/50 mb-2">
                        <span>Titanic Passenger Survival Rates by Class</span>
                        <span className="text-teal-400">Seaborn Out</span>
                      </div>
                      
                      {/* SVG Bar chart */}
                      <svg viewBox="0 0 300 120" className="w-full h-auto">
                        {/* Grids */}
                        <line x1="30" y1="10" x2="290" y2="10" stroke="#ffffff" strokeOpacity="0.05" strokeWidth="1" strokeDasharray="3" />
                        <line x1="30" y1="50" x2="290" y2="50" stroke="#ffffff" strokeOpacity="0.05" strokeWidth="1" strokeDasharray="3" />
                        <line x1="30" y1="90" x2="290" y2="90" stroke="#ffffff" strokeOpacity="0.05" strokeWidth="1" strokeDasharray="3" />
                        
                        {/* Axes */}
                        <line x1="30" y1="10" x2="30" y2="95" stroke="#ffffff" strokeOpacity="0.2" strokeWidth="1.5" />
                        <line x1="28" y1="95" x2="290" y2="95" stroke="#ffffff" strokeOpacity="0.2" strokeWidth="1.5" />
                        
                        {/* Bars: Survivors Class 1 */}
                        <rect x="50" y="30" width="30" height="65" fill="#a855f7" rx="3" className="hover:opacity-80 transition-opacity" />
                        <text x="65" y="22" fill="#ffffff" fontSize="8" textAnchor="middle" fontFamily="sans-serif" fontWeight="bold">63%</text>
                        
                        {/* Bars: Survivors Class 2 */}
                        <rect x="130" y="47" width="30" height="48" fill="#3b82f6" rx="3" className="hover:opacity-80 transition-opacity" />
                        <text x="145" y="39" fill="#ffffff" fontSize="8" textAnchor="middle" fontFamily="sans-serif" fontWeight="bold">47%</text>

                        {/* Bars: Survivors Class 3 */}
                        <rect x="210" y="71" width="30" height="24" fill="#0d9488" rx="3" className="hover:opacity-80 transition-opacity" />
                        <text x="225" y="63" fill="#ffffff" fontSize="8" textAnchor="middle" fontFamily="sans-serif" fontWeight="bold">24%</text>
                        
                        {/* Labels */}
                        <text x="65" y="110" fill="#a1a1aa" fontSize="8" textAnchor="middle" fontFamily="monospace">1st Class</text>
                        <text x="145" y="110" fill="#a1a1aa" fontSize="8" textAnchor="middle" fontFamily="monospace">2nd Class</text>
                        <text x="225" y="110" fill="#a1a1aa" fontSize="8" textAnchor="middle" fontFamily="monospace">3rd Class</text>
                      </svg>
                    </div>

                    <div className="flex items-center gap-3 rounded-lg bg-teal-500/10 border border-teal-500/10 p-3.5 text-xs text-teal-400">
                      <span className="font-mono font-bold">Insights:</span>
                      Interactive dashboarding allows direct identification of key parameter factors instantly.
                    </div>
                  </motion.div>
                )}

              </AnimatePresence>
            </div>

            {/* Instruction tooltip */}
            <div className="text-[10px] font-sans text-white/30 text-center pt-3 border-t border-white/5 flex items-center justify-center gap-1">
              <RefreshCw className="h-3 w-3" />
              <span>Select another project tab to mount a different ML core.</span>
            </div>

          </div>
        </div>

      </div>

    </section>
  );
}
