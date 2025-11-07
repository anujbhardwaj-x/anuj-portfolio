export default function Hero() {
  return (
    <section
      id="hero"
      className="h-[90vh] flex flex-col justify-center items-center text-center px-4 
                 bg-gradient-to-r from-[#2a0066] via-[#5e00b3] to-[#a855f7]
                 animate-gradientMove bg-[length:200%_200%] shadow-[0_0_80px_rgba(168,85,247,0.4)] 
"
    >
      <h1 className="text-5xl md:text-6xl font-extrabold mb-4">
        Hi, I’m{" "}
        <span className="bg-gradient-to-r from-purple-300 to-pink-400 bg-clip-text text-transparent">
          Anuj Bhardwaj
        </span>
      </h1>
      <p className="text-gray-200 max-w-2xl mb-6">
        Tech Enthusiast · AI Intern @ Accukhoj Technologies · Editorial Head @ MUJ Toppers
      </p>
      <a
        href="/Anuj_Bhardwaj_Resume.pdf"
        download
        className="bg-purple-600 px-6 py-3 rounded-xl hover:bg-purple-700 transition shadow-lg shadow-purple-900/40"
      >
        Download Resume
      </a>
    </section>
  );
}
