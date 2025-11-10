import { Link as ScrollLink } from "react-scroll";

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full backdrop-blur-xl bg-white/5 text-white flex justify-center gap-8 py-4 z-50">
      {["home", "about", "projects", "experience", "contact"].map((id) => (
        <ScrollLink
          key={id}
          to={id}
          smooth={true}
          duration={700}
          offset={-70}
          className="cursor-pointer hover:text-pink-400 transition"
        >
          {id.charAt(0).toUpperCase() + id.slice(1)}
        </ScrollLink>
      ))}
    </nav>
  );
}
