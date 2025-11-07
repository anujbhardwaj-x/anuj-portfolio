export default function ProjectsPage() {
  const projects = [
    {
      title: "KYC Automation System",
      desc: "A web-based KYC automation system designed for small businesses to simplify customer verification. Integrated Google Vision API for OCR-based document text extraction, demo Aadhaar verification logic, and Django authentication.",
      outcome: "Enabled automated document verification and identity validation through a production-ready workflow.",
      tech: ["Python", "Django", "Google Vision API", "Pandas", "OCR"],
      link: "https://github.com/anujbhardwaj-x/KYCAutomationPlatformForSmallBusinesses",
    },
    {
      title: "AI Mental Health Chatbot",
      desc: "An AI-powered chatbot providing empathetic, context-aware mental health conversations. Utilized NLP and Python libraries to ensure responsible AI responses with accessible, supportive communication.",
      tech: ["Python", "NLP", "AI", "Chatbot"],
      link: "https://github.com/anujbhardwaj-x/AI-Mental-Health-Chatbot",
    },
    {
      title: "AI Resume Screener",
      desc: "An AI-driven resume screening system automating candidate shortlisting. Used NLP for keyword extraction and ML for relevance scoring, reducing manual effort in recruitment processes.",
      tech: ["Python", "AI", "Machine Learning", "NLP"],
      link: "https://github.com/anujbhardwaj-x/AI-Resume-Screener",
    },
    {
      title: "Disaster Relief Platform",
      desc: "A tech-enabled disaster relief coordination system connecting affected individuals with resources and support teams. Implemented real-time reporting, tracking, and allocation for faster crisis response.",
      tech: ["Python", "AI", "Data Tracking", "Real-time Systems"],
      link: "https://github.com/anujbhardwaj-x/Disaster-Relief-Platform",
    },
    {
      title: "Smart Attendance System",
      desc: "An intelligent attendance tracking platform leveraging AI and automation for accuracy and real-time reporting. Integrated Python and database management for a seamless institutional workflow.",
      tech: ["Python", "AI", "Database Systems", "Automation"],
      link: "https://github.com/anujbhardwaj-x/Smart-Attendance-System",
    },
  ];

  return (
    <main className="min-h-screen bg-gradient-to-br from-[#0e0026] via-[#2b0066] to-[#5b00b3] text-white flex flex-col items-center py-20 px-6">
      <div className="max-w-6xl text-center">
        <h1 className="text-5xl font-bold bg-gradient-to-r from-purple-300 via-pink-400 to-purple-600 bg-clip-text text-transparent mb-12">
          My Projects
        </h1>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((p, i) => (
            <div
              key={i}
              className="bg-white/10 border border-white/10 backdrop-blur-xl rounded-2xl p-6 text-left hover:scale-105 hover:shadow-[0_0_25px_rgba(155,107,255,0.4)] transition-all duration-300"
            >
              <h2 className="text-xl font-semibold text-purple-300 mb-2">{p.title}</h2>
              <p className="text-gray-300 text-sm mb-3 leading-relaxed">{p.desc}</p>
              {p.outcome && (
                <p className="text-gray-400 text-xs italic mb-3">Outcome: {p.outcome}</p>
              )}
              <p className="text-xs text-gray-400 mb-3">
                <span className="font-semibold text-purple-400">Tech:</span> {p.tech.join(", ")}
              </p>
              <a
                href={p.link}
                target="_blank"
                className="inline-block text-purple-400 hover:text-pink-400 underline transition"
              >
                View on GitHub →
              </a>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
