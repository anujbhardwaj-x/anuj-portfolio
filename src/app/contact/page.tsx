export default function ContactPage() {
  return (
    <main className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-br from-[#0e0026] via-[#2b0066] to-[#5b00b3] text-white px-6">
      <div className="text-center max-w-3xl space-y-6">
        {/* Heading */}
        <h1 className="text-5xl font-bold bg-gradient-to-r from-purple-300 via-pink-400 to-purple-600 bg-clip-text text-transparent">
          Let’s Connect
        </h1>

        {/* Subheading */}
        <p className="text-gray-300 text-lg leading-relaxed">
          Whether it’s about a collaboration, internship opportunity, or just to share ideas —  
          I’d love to hear from you. Feel free to reach out through any of the platforms below.
        </p>

        {/* Email Button */}
        <div className="pt-6">
          <a
            href="mailto:anujbxd@gmail.com"
            className="bg-purple-600 hover:bg-purple-700 px-8 py-3 rounded-xl font-semibold shadow-[0_0_20px_rgba(155,107,255,0.4)] transition-all duration-300"
          >
            Say Hello 👋
          </a>
        </div>

        {/* Social Links */}
        <div className="mt-10 flex justify-center gap-8 text-purple-300 text-lg">
          <a
            href="https://linkedin.com/in/anujbhardwaj2006"
            target="_blank"
            className="hover:text-pink-400 transition"
          >
            LinkedIn
          </a>
          <a
            href="https://github.com/anujbhardwaj-x"
            target="_blank"
            className="hover:text-pink-400 transition"
          >
            GitHub
          </a>
          <a
            href="mailto:anujbxd@gmail.com"
            className="hover:text-pink-400 transition"
          >
            Email
          </a>
        </div>

        {/* Footer */}
        <footer className="pt-16 text-sm text-gray-500">
          © {new Date().getFullYear()} Anuj Bhardwaj — Built with 💜 using Next.js & Tailwind CSS
        </footer>
      </div>
    </main>
  );
}
