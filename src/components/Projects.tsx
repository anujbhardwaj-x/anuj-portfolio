export default function Projects() {
  return (
    <section id="projects" className="py-20 text-white text-center">
      <h2 className="text-3xl font-semibold mb-4">Projects</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
        <div className="p-6 bg-white/10 rounded-xl backdrop-blur">
          <h3 className="text-xl font-semibold mb-2">IPL Auction 2023 Database</h3>
          <p className="text-gray-300">Python + MySQL based data system simulating IPL player auctions.</p>
        </div>
        <div className="p-6 bg-white/10 rounded-xl backdrop-blur">
          <h3 className="text-xl font-semibold mb-2">Portfolio</h3>
          <p className="text-gray-300">Personal website built with Next.js, Tailwind, and TypeScript.</p>
        </div>
      </div>
    </section>
  );
}
