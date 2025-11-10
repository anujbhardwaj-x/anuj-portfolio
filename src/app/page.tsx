"use client";
import { Link as ScrollLink } from "react-scroll";
import Navbar from "../components/Navbar";

export default function HomePage() {
  return (
    <main className="bg-gradient-to-br from-[#0e0026] via-[#2b0066] to-[#5b00b3] text-white min-h-screen">
      {/* NAVBAR */}
      <Navbar />

      {/* HERO SECTION */}
      <section id="home" className="min-h-screen flex flex-col justify-center items-center text-center space-y-6">
        <h1 className="text-5xl font-bold bg-gradient-to-r from-purple-300 via-pink-400 to-purple-600 bg-clip-text text-transparent">
          Hi, I’m Anuj Bhardwaj 👋
        </h1>
        <p className="max-w-2xl text-gray-300">
          AI Intern • Developer • CSE @ MUJ | Passionate about tech, design, and impactful ideas.
        </p>
        <a
          href="/Resume.pdf"
          download
          className="bg-purple-600 hover:bg-purple-700 px-8 py-3 rounded-xl font-semibold shadow-[0_0_20px_rgba(155,107,255,0.4)] transition-all duration-300"
        >
          Download Resume 📄
        </a>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="min-h-screen flex flex-col justify-center items-center px-6 py-20">
        <h2 className="text-4xl font-bold mb-6 text-purple-300">About Me</h2>
        <p className="max-w-3xl text-gray-300 leading-relaxed text-center">
          I’m a Computer Science Engineering student at Manipal University Jaipur with a keen interest in
          Artificial Intelligence, Generative AI, and full-stack development. My focus lies in building
          creative, scalable, and impactful tech solutions.
        </p>
      </section>

      {/* PROJECTS SECTION */}
      <section id="projects" className="min-h-screen flex flex-col justify-center items-center px-6 py-20">
        <h2 className="text-4xl font-bold mb-10 text-purple-300">Projects</h2>
        <div className="grid sm:grid-cols-2 gap-8 max-w-4xl">
          {/* Example Project Card */}
          <div className="bg-white/10 p-6 rounded-2xl backdrop-blur-xl border border-white/10 hover:scale-105 transition-all duration-300">
            <h3 className="text-xl font-semibold mb-2">AI Mental Health Chatbot</h3>
            <p className="text-gray-300 text-sm">
              A chatbot that provides empathetic mental health responses using NLP and Python.
            </p>
          </div>
          <div className="bg-white/10 p-6 rounded-2xl backdrop-blur-xl border border-white/10 hover:scale-105 transition-all duration-300">
            <h3 className="text-xl font-semibold mb-2">AI Resume Screener</h3>
            <p className="text-gray-300 text-sm">
              AI-driven resume screening system using NLP and ML for candidate shortlisting.
            </p>
          </div>
        </div>
      </section>

      {/* EXPERIENCE SECTION */}
      <section id="experience" className="min-h-screen flex flex-col justify-center items-center px-6 py-20">
        <h2 className="text-4xl font-bold mb-6 text-purple-300">Experience</h2>
        <p className="max-w-3xl text-gray-300 text-center">
          Worked as an AI Intern at Accukhoj, Editorial Head at MUJ Toppers, and Contributor at GSSoC.  
          Experienced in event leadership, open-source, and AI-based development.
        </p>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="min-h-screen flex flex-col justify-center items-center px-6 py-20">
        <h2 className="text-4xl font-bold mb-6 text-purple-300">Let’s Connect</h2>
        <p className="text-gray-300 mb-6 text-center">
          Feel free to reach out for collaboration, internships, or just to say hi 👋
        </p>
        <div className="flex gap-8 text-lg">
          <a href="mailto:anujbxd@gmail.com" className="hover:text-pink-400 transition">
            Email
          </a>
          <a href="https://linkedin.com/in/anujbhardwaj2006" target="_blank" className="hover:text-pink-400 transition">
            LinkedIn
          </a>
          <a href="https://github.com/anujbhardwaj-x" target="_blank" className="hover:text-pink-400 transition">
            GitHub
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-10 text-center text-gray-400 text-sm">
        © {new Date().getFullYear()} Anuj Bhardwaj — Built with 💜 Next.js & Tailwind CSS
      </footer>
    </main>
  );
}