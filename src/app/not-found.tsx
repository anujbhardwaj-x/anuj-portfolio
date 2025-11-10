export default function NotFound() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-[#0e0026] via-[#2b0066] to-[#5b00b3] text-white">
      <h1 className="text-4xl font-bold mb-4">404 - Page Not Found</h1>
      <p className="text-gray-300 mb-6">Looks like you’re lost in the code space 🚀</p>
      <a
        href="/"
        className="bg-purple-600 hover:bg-purple-700 px-6 py-3 rounded-lg font-semibold transition-all"
      >
        Go Home
      </a>
    </main>
  );
}
