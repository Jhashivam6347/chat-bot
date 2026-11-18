const profileAnswers = [
  {
    matches: ["who are you", "about you", "about me", "introduce yourself", "tell me about yourself", "what do you do"],
    reply:
      "I’m Shivam Jha, a Frontend Developer based in Ahmedabad, India, with 1.5+ years of professional experience building responsive web applications with React.js, Next.js, JavaScript, and Tailwind CSS.",
  },
  {
    matches: ["salary", "ctc", "compensation", "pay expectation", "expected salary"],
    reply:
      "For salary discussions, please feel free to contact me directly. I’d be happy to discuss based on the role and opportunity.\n\nEmail: jhashivam3003@gmail.com\nPhone: +91 6355278751",
  },
  {
    matches: ["contact", "reach you", "email", "phone", "hire you"],
    reply:
      "You can reach me at jhashivam3003@gmail.com or +91 6355278751. I’m based in Ahmedabad, India. GitHub: https://github.com/Jhashivam6347",
  },
  {
    matches: ["skill", "skills", "technology", "technologies", "tech stack", "programming language"],
    reply:
      "My main frontend skills are React.js, Next.js, JavaScript, HTML, CSS, and Tailwind CSS. I also work with Node.js, Express.js, REST APIs, MongoDB, Socket.IO, WebRTC, JWT, WordPress, and Git.",
  },
  {
    matches: ["experience", "work history", "work experience", "where do you work", "current role", "current job", "career", "company", "employer"],
    reply:
      "I have 1.5+ years of professional experience and currently work as a Frontend Developer at Variance Infotech in Ahmedabad. I build responsive React.js and Next.js features, integrate APIs, and contribute to products including SmartSync, Verbix.ai, and Wowchat. I’ve also completed internships in .NET development, machine learning, and web development.",
  },
  {
    matches: ["project", "projects", "portfolio work", "show me your work", "what have you built"],
    reply:
      "My projects include a real-time chat application built with React, Node.js, Express, MongoDB, and Socket.IO, as well as a document classifier, an education management system, and a café management application. My chat app supports live messaging and JWT authentication.",
  },
  {
    matches: ["education", "college", "degree", "university"],
    reply:
      "I have a B.Tech in Computer Science and Engineering from Indrashil University, where I graduated with a CGPA of 7.68.",
  },
  {
    matches: ["location", "where are you based", "where do you live"],
    reply: "I’m based in Ahmedabad, India.",
  },
  {
    matches: ["looking for", "job search", "job opportunity", "available for work", "job role", "opportunities"],
    reply:
      "I’m open to opportunities as a React Developer, Frontend Developer, or Full Stack Developer.",
  },
  {
    matches: ["real time", "socket", "webrtc", "voice call", "video call"],
    reply:
      "I’ve built real-time applications using Socket.IO for live messaging and WebRTC for peer-to-peer voice and video calling.",
  },
  {
    matches: ["authentication", "jwt", "security"],
    reply:
      "I’ve implemented JWT-based authentication for user login and session management in full-stack applications.",
  },
  {
    matches: ["performance", "optimization", "page speed"],
    reply:
      "I improve frontend performance with techniques such as lazy loading, memoization, and efficient state management.",
  },
  {
    matches: ["responsive", "mobile design", "responsive design"],
    reply:
      "I build responsive interfaces that work across mobile, tablet, and desktop devices using React.js, CSS, and Tailwind CSS.",
  },
  {
    matches: ["api", "backend", "express", "node js"],
    reply:
      "I build and integrate REST APIs using Node.js and Express.js, and have worked with MongoDB Atlas for application data.",
  },
  {
    matches: ["tools", "github", "vs code", "devtools"],
    reply:
      "I regularly use Git, GitHub, VS Code, and Chrome DevTools for development and debugging.",
  },
];

function normalizeMessage(message) {
  return message.toLowerCase().replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim();
}

export function getCustomReply(message) {
  if (typeof message !== "string" || !message.trim()) {
    return null;
  }

  const normalizedMessage = normalizeMessage(message);
  const paddedMessage = ` ${normalizedMessage} `;
  const answer = profileAnswers.find(({ matches }) =>
    matches.some((phrase) => paddedMessage.includes(` ${phrase} `)),
  );

  return answer?.reply ?? null;
}

export function getDefaultReply() {
  return "I’m Shivam Jha, a Frontend Developer. You can ask me about my skills, projects, experience, education, or contact details.";
}
