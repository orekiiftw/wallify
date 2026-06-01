import { motion } from "framer-motion";

export function GallerySkeleton() {
  // Generate random heights for the skeleton cards to mimic masonry
  const heights = [300, 450, 250, 400, 350, 280, 500, 320];

  return (
    <div className="max-w-[1600px] mx-auto px-6 pb-32">
      <div className="flex gap-6 flex-wrap md:flex-nowrap">
        {/* Render 4 columns of skeleton items */}
        {[0, 1, 2, 3].map((colIndex) => (
          <div key={colIndex} className="flex-1 flex flex-col gap-6 w-full">
            {[0, 1].map((rowIndex) => {
              const height = heights[(colIndex * 2 + rowIndex) % heights.length];
              return (
                <motion.div
                  key={rowIndex}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ 
                    duration: 0.5, 
                    delay: (colIndex * 0.1) + (rowIndex * 0.1),
                    ease: "easeOut"
                  }}
                  className="w-full rounded-[2rem] bg-white/5 relative overflow-hidden"
                  style={{ height: `${height}px` }}
                >
                  {/* Shimmer effect */}
                  <motion.div
                    animate={{ x: ["-100%", "200%"] }}
                    transition={{ 
                      repeat: Infinity, 
                      duration: 1.5, 
                      ease: "linear",
                      repeatDelay: 0.2
                    }}
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/[0.05] to-transparent w-full"
                  />
                </motion.div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
