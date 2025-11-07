export default function ExperiencePage() {
  const experiences = [
    {
      role: "AI Intern",
      company: "Accukhoj Technologies Pvt. Ltd.",
      duration: "Oct 2025 – Present",
      details: [
        "Developing and implementing AI-driven solutions for real-world applications.",
        "Working on machine learning models, data preprocessing, and automation workflows.",
        "Collaborated with the technical team to optimize algorithms for better scalability.",
        "Gained hands-on experience in applied AI techniques, Python, and data handling.",
      ],
    },
    {
      role: "Editorial Head",
      company: "MUJ Toppers",
      duration: "Sept 2025 – Present",
      details: [
        "Overseeing editorial planning, proofreading, and content strategy for college media.",
        "Produced and edited high-quality articles, increasing engagement on digital platforms.",
        "Mentored junior writers in creative writing, layout design, and effective communication.",
      ],
    },
    {
      role: "Open Source Contributor",
      company: "GirlScript Summer of Code",
      duration: "Sept 2025 – Nov 2025",
      details: [
        "Contributed to real-world open-source projects by writing clean and scalable code.",
        "Collaborated with mentors and contributors to review pull requests and resolve issues.",
        "Enhanced experience with Git, project management, and community-based development.",
      ],
    },
    {
      role: "Head of Esports",
      company: "Glitch! eSports Society, MUJ",
      duration: "Apr 2025 – Sept 2025",
      details: [
        "Led strategic planning and management of competitive gaming tournaments across BGMI.",
        "Coordinated cross-campus LAN events, fostering strong community participation.",
        "Managed production, marketing, and logistics teams to ensure high-quality execution.",
      ],
    },
    {
      role: "Junior Coordinator (Technical, Events & Media)",
      company: "Glitch! eSports Society, MUJ",
      duration: "Dec 2024 – Apr 2025",
      details: [
        "Assisted with hardware setup, live streaming, and logistics for esports tournaments.",
        "Supported event organization, team communication, and technical troubleshooting.",
        "Designed graphics and visuals aligning with branding and event themes.",
      ],
    },
  ];

  const certifications = [
    {
      title: "Patrika Scholar Award",
      organization: "Patrika Group",
      year: "2024",
      desc: "Recognized among the Top 1000 students in Rajasthan CBSE Class 12 Board results for outstanding academic performance.",
    },
    {
      title: "Student Excellence Certificate",
      organization: "Department of Computer Science and Engineering, Manipal University Jaipur",
      year: "2025",
      desc: "Awarded for academic consistency and excellence within the CSE department at MUJ.",
    },
    {
      title: "Contributor Certificate",
      organization: "GirlScript Summer of Code",
      year: "2025",
      desc: "Recognized as an official contributor for participation and contributions in open-source projects under GSSoC.",
    },
  ];

  return (
    <main className="min-h-screen bg-gradient-to-br from-[#0e0026] via-[#2b0066] to-[#5b00b3] text-white flex flex-col items-center py-20 px-6">
      <div className="max-w-5xl text-center">
        {/* EXPERIENCE SECTION */}
        <h1 className="text-5xl font-bold bg-gradient-to-r from-purple-300 via-pink-400 to-purple-600 bg-clip-text text-transparent mb-12">
          Experience & Leadership
        </h1>

        <div className="grid sm:grid-cols-2 gap-8 text-left mb-20">
          {experiences.map((exp, i) => (
            <div
              key={i}
              className="bg-white/10 border border-white/10 backdrop-blur-xl rounded-2xl p-6 hover:scale-105 hover:shadow-[0_0_25px_rgba(155,107,255,0.4)] transition-all duration-300"
            >
              <h2 className="text-xl font-semibold text-purple-300 mb-1">{exp.role}</h2>
              <p className="text-gray-400 text-sm mb-2 italic">{exp.company}</p>
              <p className="text-gray-500 text-xs mb-3">{exp.duration}</p>
              <ul className="list-disc list-inside text-gray-300 text-sm space-y-1">
                {exp.details.map((d, j) => (
                  <li key={j}>{d}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* CERTIFICATIONS SECTION */}
        <h2 className="text-4xl font-bold bg-gradient-to-r from-purple-300 via-pink-400 to-purple-600 bg-clip-text text-transparent mb-10">
          Certifications & Achievements
        </h2>

        <div className="grid sm:grid-cols-2 gap-8 text-left">
          {certifications.map((cert, i) => (
            <div
              key={i}
              className="bg-white/10 border border-white/10 backdrop-blur-xl rounded-2xl p-6 hover:scale-105 hover:shadow-[0_0_25px_rgba(155,107,255,0.4)] transition-all duration-300"
            >
              <h3 className="text-lg font-semibold text-purple-300 mb-1">{cert.title}</h3>
              <p className="text-gray-400 text-sm italic">{cert.organization}</p>
              <p className="text-gray-500 text-xs mb-2">{cert.year}</p>
              <p className="text-gray-300 text-sm">{cert.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
