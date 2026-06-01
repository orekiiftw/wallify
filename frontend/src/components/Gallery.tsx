import { motion, AnimatePresence } from "framer-motion";
import type { Wallpaper } from "../App";
import { Download, Heart, Share2, Maximize2 } from "lucide-react";

interface GalleryProps {
  wallpapers: Wallpaper[];
  onSelect: (wallpaper: Wallpaper) => void;
}

export function Gallery({ wallpapers, onSelect }: GalleryProps) {
  return (
    <div className="max-w-[1600px] mx-auto px-6 pb-32">
      <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-6">
        <AnimatePresence>
          {wallpapers.map((wp: Wallpaper) => (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              key={wp.id}
              className="break-inside-avoid mb-6 relative group cursor-pointer overflow-hidden rounded-[1.2rem] bg-[#1C1C1A]"
              onClick={() => onSelect(wp)}
            >
              <img
                src={wp.previewUrl}
                alt="Wallpaper"
                className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
                loading="lazy"
              />

              <div className="absolute inset-0 z-20 flex flex-col justify-between p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-t from-black/80 via-black/10 to-black/30 pointer-events-none">
                
                <div className="flex justify-end items-start pointer-events-auto">
                  <span className="px-3 py-1.5 bg-white/20 backdrop-blur-md text-white/90 text-xs font-medium rounded-full shadow-sm capitalize">
                    {wp.deviceType}
                  </span>
                </div>

                <div className="flex flex-col gap-3 pointer-events-auto">
                  <h3 className="text-white/90 font-medium text-sm drop-shadow-md truncate">
                    {wp.genres.length > 0 ? wp.genres.join("-") : "beautiful-wallpaper"}
                  </h3>
                  
                  <div className="flex gap-2">
                    <a 
                      href={wp.imageUrl.includes("/upload/") ? wp.imageUrl.replace("/upload/", "/upload/fl_attachment/") : wp.imageUrl}
                      download="wallpaper.jpg"
                      onClick={(e) => e.stopPropagation()}
                      className="p-2.5 rounded-full bg-black/60 hover:bg-black/80 text-white backdrop-blur-md transition-colors flex items-center justify-center"
                    >
                      <Download size={16} strokeWidth={2.5} />
                    </a>
                    <button 
                      onClick={(e) => { e.stopPropagation(); }}
                      className="p-2.5 rounded-full bg-black/60 hover:bg-black/80 text-white backdrop-blur-md transition-colors"
                    >
                      <Heart size={16} strokeWidth={2.5} />
                    </button>
                    <button 
                      onClick={(e) => { e.stopPropagation(); }}
                      className="p-2.5 rounded-full bg-black/60 hover:bg-black/80 text-white backdrop-blur-md transition-colors"
                    >
                      <Share2 size={16} strokeWidth={2.5} />
                    </button>
                    <button 
                      onClick={(e) => { e.stopPropagation(); onSelect(wp); }}
                      className="p-2.5 rounded-full bg-black/60 hover:bg-black/80 text-white backdrop-blur-md transition-colors"
                    >
                      <Maximize2 size={16} strokeWidth={2.5} />
                    </button>
                  </div>
                </div>

              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
