import { Mail, Phone, MapPin, Linkedin, Printer, Clipboard, CheckCircle, Search, FileText } from "lucide-react";
import { useState } from "react";

export default function ResumeView() {
  const [copied, setCopied] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const handlePrint = () => {
    window.print();
  };

  const resumeRawText = `JOHITHVARSHAN A S - Data Science Intern
Phone: (+91) 9710410451 | Email: asjohithvarshan@outlook.com | Chennai, India

OBJECTIVE
Motivated pre-final year engineering student with strong foundations in Python, machine learning, and data visualization. Seeking a Data Science Internship to apply academic knowledge, contribute to real-world projects, and grow into a skilled AI professional. Eager to learn, adapt, and bring value through analytical thinking and problem-solving.

CORE COMPETENCIES
- Data preprocessing and cleaning (handling missing values, outlier treatment)
- Exploratory data analysis (EDA) with python libraries (Pandas, Numpy, Matplotlib, Seaborn)
- Machine learning fundamentals (supervised & unsupervised learning with scikit-learn)
- Data visualization and storytelling (Seaborn, Plotly)
- Basics of version controls and collaborations (Git, Github)

TECHNICAL SKILLS
- Programming Languages: Python, Java
- Data Science & Machine Learning: Pandas, NumPy, Scikit-learn, supervised & unsupervised learning basics
- Data Visualization: Matplotlib, Seaborn, Plotly
- Tools & Platforms: Jupyter Notebook, GitHub, Word, Excel, PowerPoint
- Other Strengths: Strong problem-solving, disciplined learning, documentation-ready approach

PROJECTS
- Exploratory Data Analysis on Titanic Dataset: Cleaned data, visualized survival trends, and identified key predictors using Pandas and Seaborn.
- Predictive Analytics with Python: Built a simple regression model to predict student performance using Scikit-learn.
- Data Visualization Dashboard: Created interactive plots with Matplotlib and Seaborn to analyze datasets.

CERTIFICATIONS
- Python Basic (Hacker Rank Certification)
- Data Analysis with Python (Free Code Camp Certification)
- Cloud Computing (NPTEL Online Certification)

EDUCATION
Dhanalakshmi Srinivasan Engineering College, Tamil Nadu (2023 - 2027)
Bachelor of Technology (B.Tech.) - Artificial Intelligence & Data Science (Pre-Final Year)
Expected Graduation: 2027`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(resumeRawText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy", err);
    }
  };

  // Basic highlight function
  const highlightMatch = (text: string) => {
    if (!searchTerm.trim()) return text;
    const parts = text.split(new RegExp(`(${searchTerm})`, "gi"));
    return (
      <>
        {parts.map((part, i) =>
          part.toLowerCase() === searchTerm.toLowerCase() ? (
            <mark key={i} className="bg-amber-300 text-black px-0.5 rounded">
              {part}
            </mark>
          ) : (
            part
          )
        )}
      </>
    );
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      
      {/* Resume Top Control bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl bg-white/5 border border-white/10 p-4 mb-8">
        <div className="flex items-center gap-3">
          <FileText className="h-5 w-5 text-purple-400" />
          <div>
            <h4 className="font-sans text-xs font-bold text-white uppercase tracking-wider">
              Formal Officer Resume
            </h4>
            <p className="font-mono text-[10px] text-white/50">
              Print-matched & styled representation
            </p>
          </div>
        </div>

        {/* Input search keywords in Academic Resume */}
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <div className="relative flex-1 sm:flex-initial">
            <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-white/40" />
            <input
              id="search-resume-field"
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search keyword..."
              className="bg-white/5 border border-white/10 focus:border-white/30 focus:outline-none rounded-lg pl-9 pr-3 py-2 text-xs text-white placeholder-white/30 w-full sm:w-48 transition-all"
            />
          </div>

          <button
            id="btn-copy-resume"
            onClick={handleCopy}
            className="flex items-center gap-1.5 rounded-lg border border-white/10 hover:border-white/20 bg-white/5 hover:bg-white/10 px-3.5 py-2 font-sans text-xs font-semibold text-white tracking-tight transition-all cursor-pointer"
          >
            {copied ? (
              <>
                <CheckCircle className="h-3.5 w-3.5 text-emerald-400" />
                <span>Copied!</span>
              </>
            ) : (
              <>
                <Clipboard className="h-3.5 w-3.5" />
                <span>Copy TXT</span>
              </>
            )}
          </button>

          <button
            id="btn-print-resume"
            onClick={handlePrint}
            className="flex items-center gap-1.5 rounded-lg bg-white text-black hover:bg-white/90 px-3.5 py-2 font-sans text-xs font-semibold tracking-tight transition-all cursor-pointer"
          >
            <Printer className="h-3.5 w-3.5" />
            <span>Print PDF</span>
          </button>
        </div>
      </div>

      {/* PRINT AREA (matches the classic layout of the provided screenshot) */}
      <div 
        id="resume-print-sheet"
        className="bg-white text-black p-8 sm:p-12 shadow-2xl rounded-xl border border-neutral-200 font-sans tracking-tight leading-relaxed select-text"
        style={{ contentVisibility: "auto" }}
      >
        
        {/* Main Name Heading */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b-2 border-black pb-2.5">
          <div>
            <h1 className="text-3xl font-extrabold tracking-[0.1em] text-neutral-900 uppercase">
              {highlightMatch("JOHITHVARSHAN A S")}
            </h1>
            <p className="mt-1 font-sans text-xs font-semibold tracking-wide text-neutral-600 uppercase">
              Email: <span className="underline select-all">asjohithvarshan@outlook.com</span> | Port: <span className="select-all">(+91) 9710410451</span>
            </p>
          </div>
          <div className="mt-2 sm:mt-0 text-left sm:text-right">
            <span className="font-sans text-xs font-bold tracking-wide text-neutral-800 uppercase block">
              Data Science Intern
            </span>
            <span className="font-sans text-[10px] text-neutral-500 uppercase block">
              Chennai, India | LinkedIn Listed
            </span>
          </div>
        </div>

        {/* SECTION: OBJECTIVE */}
        <div className="mt-6">
          <h2 className="text-sm font-extrabold tracking-widest text-neutral-950 uppercase border-b border-neutral-300 pb-1">
            OBJECTIVE
          </h2>
          <p className="mt-2.5 text-[11px] sm:text-xs text-neutral-800 leading-relaxed text-justify">
            {highlightMatch(
              "Motivated pre-final year engineering student with strong foundations in Python, machine learning, and data visualization. Seeking a Data Science Internship to apply academic knowledge, contribute to real-world projects, and grow into a skilled AI professional. Eager to learn, adapt, and bring value through analytical thinking and problem-solving."
            )}
          </p>
        </div>

        {/* SECTION: CORE COMPETENCIES */}
        <div className="mt-6">
          <h2 className="text-sm font-extrabold tracking-widest text-neutral-950 uppercase border-b border-neutral-300 pb-1">
            CORE COMPETENCIES
          </h2>
          <ul className="mt-3 space-y-1.5 pl-4 list-disc text-[11px] sm:text-xs text-neutral-800">
            <li>
              {highlightMatch("Data preprocessing and cleaning (handling missing values, outlier treatment)")}
            </li>
            <li>
              {highlightMatch("Exploratory data analysis (EDA) with python libraries (Pandas, Numpy, Matplotlib, Seaborn)")}
            </li>
            <li>
              {highlightMatch("Machine learning fundamentals (supervised & unsupervised learning with scikit-learn)")}
            </li>
            <li>
              {highlightMatch("Data visualization and storytelling (Seaborn, Plotly)")}
            </li>
            <li>
              {highlightMatch("Basics of version controls and collaborations (Git, Github)")}
            </li>
          </ul>
        </div>

        {/* SECTION: TECHNICAL SKILLS */}
        <div className="mt-6">
          <h2 className="text-sm font-extrabold tracking-widest text-neutral-950 uppercase border-b border-neutral-300 pb-1">
            TECHNICAL SKILLS
          </h2>
          <div className="mt-3 space-y-2 text-[11px] sm:text-xs text-neutral-800">
            <div>
              <strong className="font-bold text-neutral-900">• Programming Languages:</strong> {highlightMatch("Python, Java")}
            </div>
            <div>
              <strong className="font-bold text-neutral-900">• Data Science & Machine Learning:</strong> {highlightMatch("Pandas, NumPy, Scikit-learn, supervised & unsupervised learning basics")}
            </div>
            <div>
              <strong className="font-bold text-neutral-900">• Data Visualization:</strong> {highlightMatch("Matplotlib, Seaborn, Plotly")}
            </div>
            <div>
              <strong className="font-bold text-neutral-900">• Tools & Platforms:</strong> {highlightMatch("Jupyter Notebook, GitHub, Word, Excel, Power point")}
            </div>
            <div>
              <strong className="font-bold text-neutral-900">• Other Strengths:</strong> {highlightMatch("Strong problem-solving, disciplined learning, documentation-ready approach")}
            </div>
          </div>
        </div>

        {/* SECTION: PROJECTS */}
        <div className="mt-6">
          <h2 className="text-sm font-extrabold tracking-widest text-neutral-950 uppercase border-b border-neutral-300 pb-1">
            PROJECTS
          </h2>
          <ul className="mt-3 space-y-2.5 pl-4 list-disc text-[11px] sm:text-xs text-neutral-800">
            <li className="text-justify">
              <strong className="font-bold text-neutral-900">{highlightMatch("Exploratory Data Analysis on Titanic Dataset:")}</strong> {highlightMatch("Cleaned data, visualized survival trends, and identified key predictors using Pandas and Seaborn.")}
            </li>
            <li className="text-justify">
              <strong className="font-bold text-neutral-900">{highlightMatch("Predictive Analytics with Python:")}</strong> {highlightMatch("Built a simple regression model to predict student performance using Scikit-learn.")}
            </li>
            <li className="text-justify">
              <strong className="font-bold text-neutral-900">{highlightMatch("Data Visualization Dashboard:")}</strong> {highlightMatch("Created interactive plots with Matplotlib and Seaborn to analyze datasets.")}
            </li>
          </ul>
        </div>

        {/* SECTION: CERTIFICATIONS */}
        <div className="mt-6">
          <h2 className="text-sm font-extrabold tracking-widest text-neutral-1000 uppercase border-b border-neutral-300 pb-1">
            CERTIFICATIONS
          </h2>
          <ul className="mt-3 space-y-1.5 pl-4 list-disc text-[11px] sm:text-xs text-neutral-800">
            <li>{highlightMatch("Python Basic (Hacker Rank Certification)")}</li>
            <li>{highlightMatch("Data Analysis with Python (Free Code Camp Certification)")}</li>
            <li>{highlightMatch("Cloud Computing (NPTEL Online Certification)")}</li>
          </ul>
        </div>

        {/* SECTION: EDUCATION */}
        <div className="mt-6 pb-2">
          <h2 className="text-sm font-extrabold tracking-widest text-neutral-950 uppercase border-b border-neutral-300 pb-1">
            EDUCATION
          </h2>
          <div className="mt-3 text-[11px] sm:text-xs text-neutral-800">
            <div className="flex flex-col sm:flex-row justify-between font-bold text-neutral-900">
              <span>{highlightMatch("DHANALAKSHMI SRINIVASAN ENGINEERING COLLEGE, TAMIL NADU")}</span>
              <span>2023 – 2027</span>
            </div>
            <div className="mt-1 font-sans italic text-neutral-700">
              {highlightMatch("BACHELOR OF TECHNOLOGY (B.TECH.) – ARTIFICIAL INTELLIGENCE & DATA SCIENCE (PRE-FINAL YEAR)")}
            </div>
            <div className="mt-1 font-mono text-[10px] text-neutral-500 uppercase tracking-wider">
              {highlightMatch("EXPECTED GRADUATION: 2027")}
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
