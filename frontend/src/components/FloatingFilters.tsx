import { Search } from "lucide-react";

interface FloatingFiltersProps {
  currentDevice: string;
  setDevice: (device: string) => void;
  currentGenre: string;
  setGenre: (genre: string) => void;
}

export function FloatingFilters({ currentDevice, setDevice, currentGenre, setGenre }: FloatingFiltersProps) {
  const devices = ["all", "desktop", "phone"];
  const genres = ["all", "anime", "nature", "dark", "abstract", "minimal"];

  return (
    <div className="fixed bottom-8 left-0 right-0 z-50 flex justify-center items-center pointer-events-none px-4">
      <div className="flex flex-col md:flex-row items-center gap-4 pointer-events-auto">
        
        {/* Device Filter */}
        <div className="flex items-center bg-[#1C1C1A]/80 backdrop-blur-xl border border-white/5 rounded-full p-1.5 shadow-2xl">
          {devices.map((d) => (
            <button
              key={d}
              onClick={() => setDevice(d)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                currentDevice === d
                  ? "bg-[#E8DCC4] text-black shadow-md"
                  : "text-white/60 hover:text-white hover:bg-white/5"
              }`}
            >
              {d.charAt(0).toUpperCase() + d.slice(1)}
            </button>
          ))}
        </div>

        {/* Genre Filter */}
        <div className="hidden md:flex items-center bg-[#1C1C1A]/80 backdrop-blur-xl border border-white/5 rounded-full p-1.5 shadow-2xl">
          {genres.map((g) => (
            <button
              key={g}
              onClick={() => setGenre(g)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                currentGenre === g
                  ? "bg-white/10 text-[#E8DCC4]"
                  : "text-white/60 hover:text-white hover:bg-white/5"
              }`}
            >
              {g.charAt(0).toUpperCase() + g.slice(1)}
            </button>
          ))}
        </div>

        {/* Search Bar Mockup */}
        <div className="flex items-center gap-2 bg-[#1C1C1A]/80 backdrop-blur-xl border border-white/5 rounded-full px-5 py-3 shadow-2xl">
          <Search size={18} className="text-white/40" />
          <input 
            type="text" 
            placeholder="Search by color, style, mood..." 
            className="bg-transparent border-none outline-none text-sm text-white placeholder-white/40 w-48 md:w-64"
          />
          <div className="hidden md:flex items-center justify-center bg-white/10 rounded px-2 py-0.5 ml-2">
            <span className="text-[10px] font-bold text-white/50 tracking-widest">CTRL K</span>
          </div>
        </div>

      </div>
    </div>
  );
}
