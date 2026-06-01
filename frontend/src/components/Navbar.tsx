import { Link } from "react-router-dom";

export function Navbar() {
  return (
    <nav className="absolute top-0 w-full z-50 pt-10 pb-4">
      <div className="max-w-[1600px] mx-auto px-8 flex items-center justify-center">
        <Link to="/" className="group flex items-center gap-3 hover:scale-105 transition-transform duration-500">
          {/* Abstract geometric logo */}
          <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="transform group-hover:rotate-90 transition-transform duration-700">
            <rect x="4" y="4" width="10" height="24" rx="5" fill="#E8DCC4" />
            <rect x="18" y="10" width="10" height="18" rx="5" fill="#E8DCC4" fillOpacity="0.5" />
            <circle cx="23" cy="6" r="3" fill="#E8DCC4" />
          </svg>
          <span className="text-2xl font-bold tracking-tight text-[#E8DCC4] font-['Bricolage_Grotesque']">
            Wallify
          </span>
        </Link>
      </div>
    </nav>
  );
}
