export default function AboutPage() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#0e0026] via-[#2b0066] to-[#5b00b3] text-white px-6">
      <div className="max-w-4xl text-center space-y-6">
        <h1 className="text-5xl font-bold bg-gradient-to-r from-purple-300 via-pink-400 to-purple-600 bg-clip-text text-transparent">
          About Me
        </h1>

        <p className="text-lg md:text-xl text-gray-300 leading-relaxed">
          I’m <span className="text-purple-400 font-semibold">Anuj Bhardwaj</span>, 
          a Computer Science student at <span className="font-medium">Manipal University Jaipur</span>.  
          I enjoy exploring different areas of technology — from programming logic to modern web design — 
          and I’m always curious about how things work behind the scenes.
        </p>

        <p className="text-lg md:text-xl text-gray-300 leading-relaxed">
          I’ve worked with languages and tools like <b>Python</b>, <b>C</b>, <b>HTML</b>, <b>MySQL</b>, 
          and I’m currently learning how to build and deploy smarter, interactive applications using 
          new-age technologies like <span className="text-purple-400 font-semibold">AI</span> 
          and <span className="text-purple-400 font-semibold">Next.js</span>.  
          I enjoy creating things that feel meaningful — even if it’s just a small project done right.
        </p>

        <p className="text-lg md:text-xl text-gray-300 leading-relaxed">
          Outside academics, I’ve explored different creative spaces — from managing college events 
          to being part of gaming and esports communities.  
          Though I’ve moved away from esports now, the teamwork, focus, and production experience I gained 
          still shapes how I approach every project.
        </p>

        <p className="text-lg md:text-xl text-gray-300 leading-relaxed">
          I’m constantly learning, improving, and trying to find my direction in tech — 
          one line of code, one project, and one challenge at a time.
        </p>

        <div className="pt-8">
          <a
            href="/Anuj_Bhardwaj_Resume.pdf"
            download
            className="bg-purple-600 hover:bg-purple-700 px-8 py-3 rounded-xl font-semibold transition-all shadow-[0_0_20px_rgba(155,107,255,0.4)]"
          >
            View Resume →
          </a>
        </div>
      </div>
    </main>
  );
}
