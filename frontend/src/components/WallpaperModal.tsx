import { motion } from "framer-motion";
import { Download, X } from "lucide-react";
import type { Wallpaper } from "../App";

interface WallpaperModalProps {
  wallpaper: Wallpaper;
  onClose: () => void;
}

export function WallpaperModal({ wallpaper, onClose }: WallpaperModalProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-xl p-4 md:p-8"
      onClick={onClose}
    >
      <button
        onClick={onClose}
        className="absolute top-6 right-6 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
      >
        <X size={24} />
      </button>

      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 20 }}
        transition={{ type: "spring", damping: 25, stiffness: 300 }}
        className="relative max-w-5xl w-full max-h-[90vh] flex flex-col md:flex-row bg-zinc-900 rounded-3xl overflow-hidden shadow-2xl border border-white/10"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex-1 bg-black flex items-center justify-center p-4">
          <img
            src={wallpaper.imageUrl}
            alt="High-resolution wallpaper"
            className="max-w-full max-h-[70vh] md:max-h-[85vh] object-contain rounded-xl"
          />
        </div>
        
        <div className="w-full md:w-80 bg-zinc-900 p-8 flex flex-col justify-between border-t md:border-t-0 md:border-l border-white/10">
          <div>
            <h2 className="text-2xl font-bold text-white mb-2">Details</h2>
            <div className="text-white/60 mb-6 flex flex-wrap gap-2">
              {wallpaper.genres.map((g: string) => (
                <span key={g} className="px-3 py-1 bg-white/5 rounded-full text-sm">
                  {g}
                </span>
              ))}
            </div>
            <div className="text-white/60 text-sm">
              Optimized for: <span className="text-white capitalize">{wallpaper.deviceType}</span>
            </div>
          </div>

          <a
            href={wallpaper.imageUrl.includes("/upload/") ? wallpaper.imageUrl.replace("/upload/", "/upload/fl_attachment/") : wallpaper.imageUrl}
            download="wallpaper.jpg"
            className="w-full mt-8 flex items-center justify-center gap-2 py-4 bg-white text-black font-semibold rounded-2xl hover:bg-white/90 transition-all hover:scale-[1.02] active:scale-[0.98]"
          >
            <Download size={20} />
            Download High-Res
          </a>
        </div>
      </motion.div>
    </motion.div>
  );
}

