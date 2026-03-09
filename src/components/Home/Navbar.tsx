import { Home, UserCircle, Cpu, Mail, BookOpen } from "lucide-react";

function Navbar() {
  return (
    <nav
      className="fixed z-30 top-2 left-8 h-[8vh] max-w-[40rem] flex items-center
       text-white px-6 md:px-12 rounded-3xl bg-neutral-950/30 backdrop-blur-lg"
    >
      <div className="flex items-center gap-6 text-sm md:text-base">
        {/* Logo */}
        <span
          className="font-bold text-xl bg-gradient-to-r
          from-red-900 via-red-600 to-red-900
          bg-clip-text text-transparent"
        >
          OB
        </span>

        {/* Icons */}
        <a href="#home" className="hover:text-red-500 transition">
          <Home size={20} />
        </a>

        <a href="#about" className="hover:text-red-500 transition">
          <UserCircle size={20} />
        </a>

        <a href="#skills" className="hover:text-red-500 transition">
          <Cpu size={20} />
        </a>
        <a href="#projects" className="hover:text-red-500 transition">
          <BookOpen size={20} />
        </a>

        <a href="#connect" className="hover:text-red-500 transition">
          <Mail size={20} />
        </a>
      </div>
    </nav>
  );
}

export default Navbar;
