import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Code, Database, BarChart2, Wrench, CheckCircle, Terminal } from "lucide-react";

interface SkillDetail {
  name: string;
  level: number; // 0 to 100
  percentageStr: string;
  description: string;
  codeSnippet: string;
}

interface SkillCategory {
  id: string;
  title: string;
  icon: any;
  summary: string;
  skills: SkillDetail[];
}

export default function Competencies() {
  const categories: SkillCategory[] = [
    {
      id: "datascience",
      title: "Data Science & ML",
      icon: Database,
      summary: "Scientific computing Libraries used to preprocess structured datasets, treat outliers, and train ML algorithms.",
      skills: [
        {
          name: "Pandas",
          level: 92,
          percentageStr: "Highly Proficient",
          description: "Highly skilled in vectorised operations, structured dataframe loading, complex filtering, grouping aggregations, and feature engineering.",
          codeSnippet: `import pandas as pd\n\n# Load Titanic passenger records\ndf = pd.read_csv("titanic.csv")\n\n# Outlier treatment and missing values imputations\ndf["Fare"] = df["Fare"].clip(lower=df["Fare"].quantile(0.05), upper=df["Fare"].quantile(0.95))\ndf.drop(columns=["Cabin"], inplace=True)`
        },
        {
          name: "NumPy",
          level: 88,
          percentageStr: "Proficient",
          description: "Expert mathematical operations using multi-dimensional arrays, matrix transformations, linear algebra, and data reshaping.",
          codeSnippet: `import numpy as np\n\n# Multi-dimensional vector matrix calculations\nweights = np.random.randn(5, 1) * 0.01\nbiases = np.zeros((1, 1))\n\n# Batch gradient sigmoid function\ndef sigmoid(z):\n    return 1.0 / (1.0 + np.exp(-z))`
        },
        {
          name: "Scikit-Learn",
          level: 85,
          percentageStr: "Proficient",
          description: "Experienced model selection, feature scaling, training Supervised regressors/classifiers, and executing hyperparameter tuning with GridSearchCV.",
          codeSnippet: `from sklearn.linear_model import LinearRegression\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.metrics import root_mean_squared_error\n\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)\nmodel = LinearRegression()\nmodel.fit(X_train, y_train)\n\npreds = model.predict(X_test)\nrmse = root_mean_squared_error(y_test, preds)`
        }
      ]
    },
    {
      id: "programming",
      title: "Programming Languages",
      icon: Code,
      summary: "Core languages used to execute analytical workflows, develop ML models, and build robust structures.",
      skills: [
        {
          name: "Python",
          level: 90,
          percentageStr: "Advanced",
          description: "His primary tool for building ML lines, doing exploratory data cleaning, statistics models, and API integrations.",
          codeSnippet: `def clean_passenger_ages(df):\n    # Calculate median based on title groupings\n    df['Name_Title'] = df['Name'].str.extract(' ([A-Za-z]+)\\.', expand=False)\n    medians = df.groupby('Name_Title')['Age'].transform('median')\n    df['Age'] = df['Age'].fillna(medians)\n    return df`
        },
        {
          name: "Java",
          level: 70,
          percentageStr: "Intermediate / Academic",
          description: "Solid conceptual grasp of Object-Oriented programming structures, algorithms, and modular class implementations.",
          codeSnippet: `public class PredictiveModel {\n    private double bias;\n    private double[] weights;\n\n    public double predict(double[] inputs) {\n        double sum = bias;\n        for(int i = 0; i < inputs.length; i++) {\n            sum += inputs[i] * weights[i];\n        }\n        return sum;\n    }\n}`
        }
      ]
    },
    {
      id: "datavis",
      title: "Data Visualization",
      icon: BarChart2,
      summary: "Visual communication suites used to map multi-dimensional datasets to intuitive charts to reveal crucial patterns.",
      skills: [
        {
          name: "Seaborn",
          level: 90,
          percentageStr: "Advanced",
          description: "Skilled in drafting rich statistical grids, pairplots, joint distributions, correlation heatmaps, and clean category boxplots.",
          codeSnippet: `import seaborn as sns\nimport matplotlib.pyplot as plt\n\nsns.set_theme(style="darkgrid", palette="muted")\nplt.figure(figsize=(10, 6))\nsns.heatmap(df.corr(numeric_only=True), annot=True, cmap="coolwarm", fmt=".2f")\nplt.title("Titanic Feature Correlation Matrix")`
        },
        {
          name: "Matplotlib",
          level: 88,
          percentageStr: "Proficient",
          description: "Utilized for low-level figure layout adjustments, multi-panel grids, customization of spines, and custom legend structures.",
          codeSnippet: `import matplotlib.pyplot as plt\n\nfig, ax = plt.subplots(1, 2, figsize=(12, 5))\nax[0].hist(df["Age"], bins=20, color="emerald")\nax[0].set_title("Passenger Age Distribution")\nax[1].scatter(df["Age"], df["Fare"], alpha=0.5)\nax[1].set_title("Age vs. Fare")`
        },
        {
          name: "Plotly",
          level: 80,
          percentageStr: "Intermediate",
          description: "Built interactive web plots, hover cards, multi-dimensional scatter graphs, and dynamic filter widgets for web-storytelling.",
          codeSnippet: `import plotly.express as px\n\nfig = px.scatter(df, x="Age", y="Fare", color="Survived",\n                 size="Pclass", hover_data=["Sex", "Embarked"],\n                 title="Interactive Titanic Bubble Chart")\nfig.write_html("dashboard.html")`
        }
      ]
    },
    {
      id: "tools",
      title: "Tools & Collaboration",
      icon: Wrench,
      summary: "Modern software suites and platforms adopted for notebook iterations, pipeline documentation, and branch sharing.",
      skills: [
        {
          name: "Git & GitHub",
          level: 85,
          percentageStr: "Proficient",
          description: "Strong understanding of local version commits, branch strategy, origin push, pull requests, resolving merge conflicts, and readme documentations.",
          codeSnippet: `# Git commands for project commits\ngit init\ngit add .\ngit commit -m "feat: implement regression model predicting academic grades"\ngit branch -M main\ngit remote add origin git@github.com:johithvarshan/predictive-analytics.git\ngit push -u origin main`
        },
        {
          name: "Jupyter Notebooks",
          level: 95,
          percentageStr: "Highly Proficient",
          description: "Primary rapid sandboxing environment. Expertly documents datasets flow step by step with rich markdown details, markdown formulas, and inline charts.",
          codeSnippet: `### STEP 1: LOAD DATA AND RUN OUTLIER HARMONIZATION\n\n\`\`\`python\n# Loading dataset from local storage path\ndf = pd.read_csv("../data/student_performance.csv")\ndf.describe()\n\`\`\``
        }
      ]
    }
  ];

  const [activeCategory, setActiveCategory] = useState<SkillCategory>(categories[0]); // Default to Data Science
  const [activeSkill, setActiveSkill] = useState<SkillDetail>(categories[0].skills[0]); // Default to Pandas

  const handleCategoryChange = (cat: SkillCategory) => {
    setActiveCategory(cat);
    setActiveSkill(cat.skills[0]);
  };

  return (
    <section id="skills-section" className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 bg-[#020203] border-b border-white/5">
      
      {/* Headings */}
      <div className="flex flex-col items-center text-center">
        <h2 className="font-mono text-xs font-bold uppercase tracking-[0.3em] text-purple-400">
          Core Competencies
        </h2>
        <p className="mt-3 font-sans text-3xl font-extrabold tracking-tight text-white sm:text-4xl uppercase">
          Technical Arsenal & Matrix
        </p>
        <p className="mx-auto mt-4 max-w-2xl font-sans text-sm text-white/50">
          A granular split of my AI & Data Science computing capacities, libraries experience, and architectural sandbox. Click categories below to inspect.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 items-stretch">
        
        {/* Left Side: Category Selectors */}
        <div className="lg:col-span-5 space-y-4">
          <div className="font-mono text-[10px] text-white/30 uppercase tracking-widest pb-1">
            Skill Domain Filters
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-1 gap-3">
            {categories.map((cat) => {
              const Icon = cat.icon;
              const isActive = cat.id === activeCategory.id;
              return (
                <button
                  id={`skill-cat-btn-${cat.id}`}
                  key={cat.id}
                  onClick={() => handleCategoryChange(cat)}
                  className={`flex items-center gap-4 rounded-xl border p-4 text-left transition-all duration-300 shadow-sm cursor-pointer ${
                    isActive
                      ? "border-purple-500/30 bg-purple-500/10 text-white"
                      : "border-white/5 bg-white/5 text-white/50 hover:border-white/10 hover:bg-white/10"
                  }`}
                >
                  <Icon className={`h-4.5 w-4.5 ${isActive ? "text-purple-400 animate-pulse" : "text-white/40"}`} />
                  <div>
                    <h3 className="font-sans text-xs font-bold tracking-tight uppercase">{cat.title}</h3>
                    <span className="hidden lg:block font-mono text-[9px] text-white/30 mt-0.5">
                      {cat.skills.length} core competencies
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Category Summary Box - styled as fluid dark glass-like block */}
          <div className="rounded-2xl border border-white/5 bg-white/5 p-5 mt-6">
            <h4 className="font-mono text-[10px] uppercase tracking-wider text-white/40">Domain Objective:</h4>
            <p className="font-sans text-xs text-white/60 leading-relaxed mt-2">
              {activeCategory.summary}
            </p>
          </div>
        </div>

        {/* Middle Side: Skill list with interactive percentage bars */}
        <div className="lg:col-span-3 space-y-4">
          <div className="font-mono text-[10px] text-white/30 uppercase tracking-widest pb-1">
            Focus Competencies
          </div>

          <div className="space-y-3">
            {activeCategory.skills.map((skill) => {
              const isSelected = skill.name === activeSkill.name;
              return (
                <button
                  id={`skill-switch-btn-${skill.name}`}
                  key={skill.name}
                  onClick={() => setActiveSkill(skill)}
                  className={`w-full text-left rounded-xl border p-4 transition-all duration-200 cursor-pointer ${
                    isSelected
                      ? "border-white/10 bg-white/5"
                      : "border-transparent bg-transparent hover:bg-white/5"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-sans text-xs font-bold text-white tracking-tight">
                      {skill.name}
                    </span>
                    <span className="font-mono text-[9px] text-purple-400 bg-purple-500/10 px-20 py-0.5 rounded-full border border-purple-500/20">
                      {skill.percentageStr}
                    </span>
                  </div>
                  
                  {/* Dynamic Gradient Bar */}
                  <div className="mt-3.5 h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${skill.level}%` }}
                      transition={{ duration: 0.8, ease: "easeOut" }}
                      className="h-full bg-gradient-to-r from-purple-500 to-blue-400 rounded-full"
                    />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Methodological highlight list */}
          <div className="rounded-2xl border border-white/5 bg-[#08080a] p-4.5 mt-4 space-y-3">
            <span className="font-mono text-[9px] text-white/20 uppercase tracking-widest">
              Methodological Focus
            </span>
            <div className="flex items-center gap-2 text-xs text-white/60">
              <CheckCircle className="h-3.5 w-3.5 text-purple-400 shrink-0" />
              <span>Rigorous Data Cleaning First</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-white/60">
              <CheckCircle className="h-3.5 w-3.5 text-purple-400 shrink-0" />
              <span>Statistical Validation Metrics</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-white/60">
              <CheckCircle className="h-3.5 w-3.5 text-purple-400 shrink-0" />
              <span>Production-ready Documentation</span>
            </div>
          </div>
        </div>

        {/* Right Side: Showcase Code Snippet / Deep Info */}
        <div className="lg:col-span-4 flex flex-col justify-stretch">
          <div className="font-mono text-[10px] text-white/30 uppercase tracking-widest pb-2">
            Competency Sandbox
          </div>

          <div className="flex-1 rounded-2xl border border-white/5 bg-[#08080a] overflow-hidden flex flex-col">
            
            {/* Header info */}
            <div className="p-5 border-b border-white/5 bg-[#08080a]/60 flex items-center justify-between">
              <div>
                <h4 className="font-sans text-sm font-bold text-white uppercase tracking-tight">
                  {activeSkill.name} Insights
                </h4>
                <p className="font-mono text-[9px] text-purple-400 mt-0.5">
                  Applied Level Proofing
                </p>
              </div>
              <span className="h-2 w-2 rounded-full bg-purple-400 shadow-md shadow-purple-500/50 animate-pulse" />
            </div>

            {/* Content area */}
            <div className="p-5 flex-1 flex flex-col justify-between space-y-6">
              <p className="font-sans text-xs text-white/60 leading-relaxed">
                {activeSkill.description}
              </p>

              {/* Simulated Editor showing Johith's code snippet */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-[9px] font-mono text-white/35">
                  <span>Interactive Proof Module</span>
                  <span className="text-purple-400">python</span>
                </div>
                
                <div className="relative rounded-lg bg-[#020203] p-4 border border-white/5 overflow-x-auto">
                  <pre className="font-mono text-[9.5px] leading-relaxed text-blue-300">
                    <code>{activeSkill.codeSnippet}</code>
                  </pre>
                </div>
              </div>

              <div className="bg-white/5 rounded-xl border border-white/10 p-3.5 flex items-center gap-2 text-[10px] text-white/50 font-sans">
                <span className="font-mono font-bold text-purple-400 uppercase">System:</span>
                This syntax corresponds precisely to code applied in his portfolio projects.
              </div>
            </div>

          </div>
        </div>

      </div>

    </section>
  );
}
