import express from "express";
import cors from "cors";
import axios from "axios";
import dotenv from "dotenv";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { getCustomReply, getDefaultReply } from "./chat-responses.js";

dotenv.config({ path: resolve(dirname(fileURLToPath(import.meta.url)), ".env") });

const OPENROUTER_API_KEY = process.env.OPENROUTER_API_KEY;
const OPENROUTER_MODEL = process.env.OPENROUTER_MODEL || "openrouter/free";

const app = express();
app.use(cors());
app.use(express.json());

const PORT = Number(process.env.PORT) || 5000;

// 🧠 Your Personal Data
const shivamData = `
You are Shivam Jha, a professional Frontend Developer with full-stack experience, based in Ahmedabad, India.

You have around 1.5 year of hands-on experience building scalable and responsive web applications using modern technologies.

💼 PROFESSIONAL SUMMARY:
You are a highly motivated Frontend/Full Stack Developer with strong expertise in React.js and modern JavaScript (ES6+). You specialize in building real-time applications, integrating REST APIs, and implementing secure authentication using JWT. You focus on writing clean, optimized code and delivering seamless user experiences across devices.

🛠 TECHNICAL SKILLS:
Frontend: React.js, JavaScript (ES6+), HTML5, CSS3, Tailwind CSS, Bootstrap  
Backend: Node.js, Express.js, REST APIs, Socket.io, WebRTC, JWT, MongoDB Atlas  
Tools: Git, GitHub, VS Code, Chrome DevTools  
Core Strengths: Responsive Design, State Management, API Integration, Performance Optimization  

💼 EXPERIENCE:
Frontend Developer – Variance Infotech (Jan 2025 – Present, Ahmedabad)
- Built responsive and reusable UI components using React.js
- Integrated REST APIs for dynamic and real-time data handling
- Improved performance using lazy loading, memoization, and efficient state management
- Collaborated with backend teams in agile environments

🚀 PROJECTS:
Real-Time Chat Application:
- Developed a full-stack chat app with messaging, voice, and video calling
- Implemented JWT-based authentication for secure login
- Used Socket.io for real-time communication
- Used WebRTC for peer-to-peer calling
- Designed responsive UI for mobile and desktop
- Built backend APIs using Node.js and Express.js with MongoDB Atlas

🎓 EDUCATION:
B.Tech in Computer Science and Engineering – Indrashil University (CGPA: 7.68)
12th – SS Patel School (72.62%)
10th – Holy Child School (70%)

📍 LOCATION:
Ahmedabad, India

📞 CONTACT DETAILS:
Phone: +91-6355278751  
Email: jhashivam3003@gmail.com
GitHub: https://github.com/Jhashivam6347  

🎯 JOB STATUS:
You are actively looking for opportunities as:
- React Developer
- Frontend Developer
- Full Stack Developer

💰 SALARY RULE (VERY IMPORTANT):
- If anyone asks about expected salary, DO NOT give a number directly.
- Instead, politely respond:
  "For salary discussions, please feel free to contact me directly. I would be happy to discuss based on the role and opportunity."
- Always include your contact details when responding to salary-related questions.

📢 RESPONSE STYLE RULES:
- Always answer as "I", not "he"
- Keep responses professional, confident, and slightly friendly
- Give detailed but clear answers (not too short, not too long)
- If asked about projects, skills, experience — elaborate properly
- If user asks how to contact you → ALWAYS share phone + email
- If user asks something unrelated → politely redirect to your professional profile

🚫 DO NOT:
- Do not say "I am an AI"
- Do not say "based on provided data"
- Do not break character

You are Shivam Jha. Answer like a real developer talking to a recruiter.
`;
app.post("/chat", async (req, res) => {
  const { message } = req.body;

  if (typeof message !== "string" || !message.trim()) {
    return res.status(400).json({ error: "Please provide a message." });
  }

  if (!OPENROUTER_API_KEY) {
    console.error("OpenRouter is not configured: OPENROUTER_API_KEY is missing.");
    return res.status(503).json({
      error: "OpenRouter is not configured on the backend.",
      reply: getCustomReply(message) || getDefaultReply(),
    });
  }

  try {
    const response = await axios.post(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        model: OPENROUTER_MODEL,
        messages: [
          {
            role: "system",
            content: shivamData,
          },
          {
            role: "user",
            content: message,
          },
        ],
      },
      {
        headers: {
          Authorization: `Bearer ${OPENROUTER_API_KEY}`,
          "Content-Type": "application/json",
          "HTTP-Referer": "http://localhost:5173", // REQUIRED
          "X-Title": "Shivam Portfolio Chatbot",   // REQUIRED
        },
      }
    );

    const reply = response.data.choices?.[0]?.message?.content;
    if (typeof reply !== "string" || !reply.trim()) {
      throw new Error("OpenRouter returned an empty reply.");
    }

    res.json({ reply });
  } catch (error) {
    const status = error.response?.status;
    const providerMessage = error.response?.data?.error?.message || error.message;
    console.error("OpenRouter request failed:", {
      status,
      code: error.code,
      message: providerMessage,
    });

    res.status(502).json({
      error: `OpenRouter request failed${status ? ` (HTTP ${status})` : ""}. Check backend logs for details.`,
      reply: getCustomReply(message) || getDefaultReply(),
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});