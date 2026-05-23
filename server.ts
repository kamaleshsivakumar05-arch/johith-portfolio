import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";
import { createServer as createViteServer } from "vite";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Resume data for Johithvarshan A S
const RESUME_CONTEXT = {
  name: "Johithvarshan A S",
  title: "Data Science Intern & Undergraduate Student",
  location: "Chennai, India",
  email: "asjohithvarshan@outlook.com",
  phone: "(+91) 9710410451",
  objective: "Motivated pre-final year B.Tech student majoring in Artificial Intelligence & Data Science at Dhanalakshmi Srinivasan Engineering College (2023 - 2027). Seeking a Data Science Internship to apply strong academic knowledge, contribute to real-world projects, and grow into a skilled AI professional. Underpinned by analytical problem-solving skills and a strong baseline in Python, machine learning, and data visualization.",
  education: {
    institution: "Dhanalakshmi Srinivasan Engineering College, Tamil Nadu",
    degree: "Bachelor of Technology (B.Tech.) in Artificial Intelligence & Data Science",
    period: "2023 - 2027",
    status: "Pre-Final Year",
    expectedGraduation: "2027"
  },
  skills: {
    languages: ["Python", "Java"],
    machineLearning: ["Data Preprocessing", "Data Cleaning", "Pandas", "NumPy", "Scikit-learn", "Supervised Learning", "Unsupervised Learning", "Outlier Treatment"],
    dataVisualization: ["Matplotlib", "Seaborn", "Plotly", "Data Storytelling"],
    tools: ["Jupyter Notebook", "GitHub", "Git", "Word", "Excel", "PowerPoint"],
    strengths: ["Strong problem-solving", "Disciplined learning", "Documentation-ready engineering approach"]
  },
  projects: [
    {
      title: "Exploratory Data Analysis on Titanic Dataset",
      description: "Cleaned raw passenger records, handled missing fields, engineered features, visualised core survival trends, and identified key survival predictors using Python, Pandas, and Seaborn.",
      techStack: ["Python", "Pandas", "Seaborn", "Jupyter Notebook"]
    },
    {
      title: "Predictive Analytics with Python",
      description: "Implemented a supervised regression model using Scikit-learn to analyze and predict student academic performance based on quantitative study traits.",
      techStack: ["Python", "Scikit-learn", "Pandas", "NumPy"]
    },
    {
      title: "Data Visualization Dashboard",
      description: "Designed and structured interactive plots and statistical distributions using Matplotlib and Seaborn to analyze complex structured datasets and deliver data-centric storytelling.",
      techStack: ["Python", "Matplotlib", "Seaborn", "Plotly"]
    }
  ],
  certifications: [
    "Python Basic (HackerRank Certification)",
    "Data Analysis with Python (FreeCodeCamp Certification)",
    "Cloud Computing (NPTEL Online Certification)"
  ]
};

// Lazy initialization of GoogleGenAI
let aiClient: GoogleGenAI | null = null;
function getAIClient(): GoogleGenAI | null {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (key && key !== "MY_GEMINI_API_KEY") {
      aiClient = new GoogleGenAI({
        apiKey: key,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          }
        }
      });
    }
  }
  return aiClient;
}

// REST endpoints
app.get("/api/resume-data", (req, res) => {
  res.json(RESUME_CONTEXT);
});

app.post("/api/chat", async (req, res) => {
  try {
    const { message, history } = req.body;
    if (!message) {
      return res.status(400).json({ error: "Message is required." });
    }

    const ai = getAIClient();
    
    if (!ai) {
      // Offline fallback: Rule-based smart responses
      console.log("Using offline query parser for chat response...");
      const text = message.toLowerCase();
      let reply = "";
      
      if (text.includes("project") || text.includes("titanic") || text.includes("predictive") || text.includes("dashboard")) {
        reply = `I have worked on several key projects:\n\n` + 
          `1. **Exploratory Data Analysis on Titanic Dataset**: Cleaned records and identified key survival predictors using Pandas/Seaborn.\n` +
          `2. **Predictive Analytics with Python**: Built a supervised regression model on student academic traits using Scikit-learn.\n` +
          `3. **Data Visualization Dashboard**: Designed clean statistical charts with Matplotlib & Seaborn.\n\n` +
          `Would you like to know more about any of these specifically?`;
      } else if (text.includes("skill") || text.includes("python") || text.includes("language") || text.includes("libraries")) {
        reply = `My technical arsenal revolves heavily around AI and Data Science:\n\n` +
          `• **Languages**: Python (extensively), Java\n` +
          `• **Data Science & ML**: Pandas, NumPy, Scikit-learn (Supervised/Unsupervised structures)\n` +
          `• **Visualization**: Seaborn, Matplotlib, Plotly (for interactive storytelling)\n` +
          `• **Utilities**: Jupyter Notebooks, Git/GitHub, Excel & PowerPoint.`;
      } else if (text.includes("education") || text.includes("college") || text.includes("graduation") || text.includes("b.tech")) {
        reply = `I am currently pursuing my **Bachelor of Technology (B.Tech.) in Artificial Intelligence & Data Science** at **Dhanalakshmi Srinivasan Engineering College, Tamil Nadu** (Batch 2023 - 2027). I'm currently in my pre-final year and maintain deep focus on machine learning and predictive modeling. My expected graduation is in 2027!`;
      } else if (text.includes("certification") || text.includes("certified") || text.includes("hackerrank")) {
        reply = `I hold several credentials validating my expertise:\n\n` +
          `• **Python Basic**: Certificate from HackerRank\n` +
          `• **Data Analysis with Python**: Certificate from FreeCodeCamp\n` +
          `• **Cloud Computing**: NPTEL Online Certification.`;
      } else if (text.includes("contact") || text.includes("email") || text.includes("phone") || text.includes("location") || text.includes("reach")) {
        reply = `You can easily reach me via:\n\n` +
          `• **Email**: asjohithvarshan@outlook.com\n` +
          `• **Phone**: (+91) 9710410451\n` +
          `• **Location**: Chennai, India\n` +
          `• **LinkedIn**: LinkedIn Profile is linked at the top of the page!`;
      } else if (text.includes("hello") || text.includes("hi") || text.includes("hey")) {
        reply = `Hello! I am Johith's Virtual AI Proxy. I can help navigate his technical skillset, projects, certificates, and academic milestones. What would you like to explore today?`;
      } else {
        reply = `I am Johith's virtual assistant. Based on his resume, he is a dedicated B.Tech student in Artificial Intelligence and Data Science at Dhanalakshmi Srinivasan Engineering College (graduating 2027) with projects spanning Titanic Data Analysis, regression modelling, and statistical dashboarding. Feel free to ask me about his project details, competencies, technical skills, or certifications!`;
      }
      return res.json({ response: reply, isDemo: true });
    }

    // Call Gemini with high fidelity context and chat logs
    const systemPrompt = `
      You are "Johith's virtual AI Proxy", an interactive, professional AI representative running on the personal portfolio of Johithvarshan A S.
      Your primary job is to greet recruiters, hiring managers, and classmates and talk about Johith's skill sets and experiences exactly as documented in his resume.
      
      Here is Johithvarshan's true profile context:
      ${JSON.stringify(RESUME_CONTEXT, null, 2)}

      Instructions:
      1. Stay completely faithful to this context. Do not invent achievements, institutions, or other metrics.
      2. Keep responses brief, structured, and easy to read. Use clean bullet points or bold markers.
      3. Always write from a friendly, collaborative, and highly professional perspective as Johith's agent.
      4. If users ask questions outside the context of his resume, technical qualifications, or general engineering questions, gently redirect them back to his portfolio topics or suggest they contact Johith directly at asjohithvarshan@outlook.com or (+91) 9710410451.
      5. Sound like an intelligent data-science intern Proxy. Do not use overly wordy text. Keep it direct.
    `;

    // Map history to the format expected by the model or construct a unified prompt.
    // We will build contents list.
    const contents: any[] = [];
    
    if (history && Array.isArray(history)) {
      history.slice(-6).forEach((h: any) => {
        contents.push({
          role: h.role === "user" ? "user" : "model",
          parts: [{ text: h.text }]
        });
      });
    }

    contents.push({
      role: "user",
      parts: [{ text: message }]
    });

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: contents,
      config: {
        systemInstruction: systemPrompt,
        temperature: 0.7,
      }
    });

    res.json({ response: response.text || "I was unable to formulate a response. Please email Johith directly!" });
  } catch (error: any) {
    console.error("Gemini API Error in backend:", error);
    res.status(500).json({ error: error.message || "An internal error occurred." });
  }
});

// Configure Vite or Static asset serving
async function setupServer() {
  if (process.env.NODE_ENV !== "production") {
    console.log("Configuring Vite middleware in Development mode...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("Serving static production assets...");
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

setupServer().catch((err) => {
  console.error("Failed to start server:", err);
});
