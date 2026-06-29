import express from "express";
import cors from "cors";
import axios from "axios";
import dotenv from "dotenv";

dotenv.config();

const OPENROUTER_API_KEY = process.env.OPENROUTER_API_KEY;
if (!OPENROUTER_API_KEY) {
  console.error("Missing OPENROUTER_API_KEY in environment. Please set it in .env or your deployment environment.");
  process.exit(1);
}

const app = express();
app.use(cors());
app.use(express.json());

const PORT = 5000;

// 🧠 Your Personal Data
const shivamData = `
You are Shivam Jha, a professional Full Stack Developer based in Ahmedabad, India.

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
// 🔥 Custom fallback answers

const fallbackReplies = (msg) => {
  const text = msg.toLowerCase();

  // 👤 INTRO / ABOUT
  if (
    text.includes("who are you") ||
    text.includes("about you") ||
    text.includes("introduce yourself")
  ) {
    return "I am Shivam Jha, a Full Stack Developer based in Ahmedabad, India, with around 1 year of experience building scalable and responsive web applications using React.js, Node.js, and MongoDB.";
  }

  // 🛠 SKILLS
  if (
    text.includes("skills") ||
    text.includes("technologies") ||
    text.includes("tech stack")
  ) {
    return "I work with React.js, JavaScript (ES6+), HTML5, CSS3, Tailwind CSS, and Bootstrap on the frontend. On the backend, I use Node.js, Express.js, REST APIs, Socket.io, WebRTC, JWT, and MongoDB Atlas.";
  }

  // 💼 EXPERIENCE
  if (
    text.includes("experience") ||
    text.includes("work") ||
    text.includes("company")
  ) {
    return "I am currently working as a Frontend Developer at Variance Infotech (since Jan 2025), where I build reusable React components, integrate REST APIs, and optimize performance using modern techniques like lazy loading and memoization.";
  }

  // 🚀 PROJECTS
  if (
    text.includes("projects") ||
    text.includes("project") ||
    text.includes("work you built")
  ) {
    return "One of my key projects is a real-time chat application where I implemented messaging, voice, and video calling using Socket.io and WebRTC. It also includes JWT-based authentication and a fully responsive UI.";
  }

  // 🔐 AUTH / SECURITY
  if (
    text.includes("authentication") ||
    text.includes("jwt") ||
    text.includes("security")
  ) {
    return "I have implemented secure authentication using JWT for user login and session management in my full-stack applications.";
  }

  // ⚡ PERFORMANCE
  if (
    text.includes("performance") ||
    text.includes("optimization") ||
    text.includes("speed")
  ) {
    return "I focus on performance optimization using techniques like lazy loading, memoization, and efficient state management to ensure smooth user experience.";
  }

  // 📡 REAL-TIME / SOCKET
  if (
    text.includes("real-time") ||
    text.includes("socket") ||
    text.includes("webrtc")
  ) {
    return "I have built real-time applications using Socket.io for live messaging and WebRTC for peer-to-peer voice and video calling.";
  }

  // 🎓 EDUCATION
  if (
    text.includes("education") ||
    text.includes("college") ||
    text.includes("degree")
  ) {
    return "I have completed my B.Tech in Computer Science and Engineering from Indrashil University with a CGPA of 7.68.";
  }

  // 📍 LOCATION
  if (
    text.includes("location") ||
    text.includes("where are you") ||
    text.includes("based")
  ) {
    return "I am based in Ahmedabad, India.";
  }

  // 💰 SALARY (IMPORTANT RULE)
  if (
    text.includes("salary") ||
    text.includes("ctc") ||
    text.includes("expected")
  ) {
    return "For salary discussions, please feel free to contact me directly. I would be happy to discuss based on the role and opportunity.\n\n📞 Phone: +91-6355278751\n🔗 GitHub: https://github.com/Jhashivam6347";
  }

  // 📞 CONTACT
  if (
    text.includes("contact") ||
    text.includes("reach") ||
    text.includes("hire") ||
    text.includes("email") ||
    text.includes("phone")
  ) {
    return "You can contact me here:\n\n📞 Phone: +91-6355278751\n🔗 GitHub: https://github.com/Jhashivam6347\n📍 Ahmedabad, India";
  }

  // 🎯 JOB ROLE
  if (
    text.includes("job") ||
    text.includes("role") ||
    text.includes("looking for")
  ) {
    return "I am currently looking for opportunities as a React Developer, Frontend Developer, or Full Stack Developer.";
  }

  // ⚙️ TOOLS
  if (
    text.includes("tools") ||
    text.includes("github") ||
    text.includes("vs code")
  ) {
    return "I regularly use tools like Git, GitHub, VS Code, and Chrome DevTools for development and debugging.";
  }

  // 🌐 API / BACKEND
  if (
    text.includes("api") ||
    text.includes("backend") ||
    text.includes("express")
  ) {
    return "I build REST APIs using Node.js and Express.js and connect them with MongoDB Atlas for efficient data handling.";
  }

  // 🔄 STATE MANAGEMENT
  if (
    text.includes("state") ||
    text.includes("management")
  ) {
    return "I use efficient state management techniques in React to ensure optimal performance and maintainability.";
  }

  // 📱 RESPONSIVE DESIGN
  if (
    text.includes("responsive") ||
    text.includes("mobile") ||
    text.includes("ui")
  ) {
    return "I design fully responsive user interfaces that work seamlessly across mobile, tablet, and desktop devices.";
  }

  // 🔥 DEFAULT
  return "I’m Shivam Jha, a Full Stack Developer. You can ask me about my skills, projects, experience, or how to contact me 😊";
};

// 🔥 Chat API
app.post("/chat", async (req, res) => {
  const { message } = req.body;

  try {
    const response = await axios.post(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        model: "meta-llama/llama-3-8b-instruct",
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

    res.json({
      reply: response.data.choices[0].message.content,
    });
  } catch (error) {
    console.log("ERROR:", error.response?.data || error.message);

    // ✅ Fallback triggered here
    res.json({
      reply: fallbackReplies(message),
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});