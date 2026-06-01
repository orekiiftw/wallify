import { useState, useEffect } from "react";
import axios from "axios";
import { BrowserRouter as Router } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import { Navbar } from "./components/Navbar";
import { Gallery } from "./components/Gallery";
import { WallpaperModal } from "./components/WallpaperModal";
import { FloatingFilters } from "./components/FloatingFilters";
import { GallerySkeleton } from "./components/GallerySkeleton";

export interface Wallpaper {
  id: number;
  cloudinaryId: string;
  imageUrl: string;
  previewUrl: string;
  deviceType: string;
  genres: string[];
  createdAt: string;
}

function App() {
  const [wallpapers, setWallpapers] = useState<Wallpaper[]>([]);
  const [device, setDevice] = useState<string>("all");
  const [genre, setGenre] = useState<string>("all");
  const [selectedWallpaper, setSelectedWallpaper] = useState<Wallpaper | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchWallpapers = async () => {
      setIsLoading(true);
      try {
        const res = await axios.get("http://localhost:3000/api/wallpapers", {
          params: { device, genre }
        });
        setWallpapers(res.data.data || []);
      } catch (error) {
        console.error("Failed to fetch wallpapers", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchWallpapers();
  }, [device, genre]);

  return (
    <Router>
      <div className="min-h-screen relative selection:bg-[#E8DCC4]/30 selection:text-[#E8DCC4]">
        <Navbar />
        
        {/* Hero Section */}
        <div className="pt-32 pb-12 px-6 flex flex-col items-center justify-center text-center">
          <h1 className="text-5xl md:text-[80px] font-extrabold tracking-tight text-[#E8DCC4] mb-4 leading-[0.9] font-['Bricolage_Grotesque']">
            Elevate your <br className="hidden md:block" />
            <span className="text-white/40 italic font-light">screens.</span>
          </h1>
          <p className="text-base md:text-lg text-white/60 max-w-2xl font-light tracking-wide">
            Escape the mundane. Discover a curated universe of transcendent visual experiences.
          </p>
        </div>

        {isLoading ? (
          <GallerySkeleton />
        ) : (
          <Gallery 
            wallpapers={wallpapers} 
            onSelect={setSelectedWallpaper} 
          />
        )}
        
        <FloatingFilters 
          currentDevice={device}
          setDevice={setDevice}
          currentGenre={genre}
          setGenre={setGenre}
        />

        <AnimatePresence>
          {selectedWallpaper && (
            <WallpaperModal 
              wallpaper={selectedWallpaper} 
              onClose={() => setSelectedWallpaper(null)} 
            />
          )}
        </AnimatePresence>
      </div>
    </Router>
  );
}

export default App;
