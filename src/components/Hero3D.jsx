import React, { useRef, useState, useEffect } from 'react';
import ModelViewer from '../three/ModelViewer';
import { Search, ShieldAlert } from 'lucide-react';
import { motion, useScroll, useTransform } from 'framer-motion';

const Hero3D = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Track progress manually to pass to React Three Fiber
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    return scrollYProgress.onChange((latest) => {
      setProgress(latest);
    });
  }, [scrollYProgress]);

  // Framer Motion transforms for the text column
  const textOpacity = useTransform(scrollYProgress, [0, 0.4, 0.8], [0, 0, 1]);
  const textX = useTransform(scrollYProgress, [0, 0.4, 0.8], [100, 50, 0]);

  return (
    /* We make this section 300vh tall to create a long scrollable area */
    <section 
      ref={containerRef} 
      className="relative z-0 h-[300vh] bg-gradient-to-b from-amber-50 to-[#FAEDCD]"
    >
      
      {/* Sticky container stays in place while user scrolls through the 300vh */}
      <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden">

        {/* Full Screen 3D Canvas Background */}
        <div className="absolute inset-0 z-0 flex items-center justify-center">
            <div className="w-full h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <ModelViewer scrollProgress={progress} />
            </div>
        </div>

        {/* Text Content Overlay */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10 pointer-events-none">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            {/* Empty Left Column (Where the Bee flies to) */}
            <div className="hidden lg:block"></div>
            
            {/* Right Text Column (Fades in) */}
            <motion.div 
              style={{ opacity: textOpacity, x: textX }}
              className="space-y-8 pointer-events-auto"
            >
              <div className="inline-flex items-center px-3 py-1.5 rounded-full bg-amber-500/10 text-amber-700 text-sm font-semibold tracking-wide border border-amber-500/20 shadow-sm backdrop-blur-sm">
                <ShieldAlert className="w-4 h-4 mr-2" />
                Pre-Hospital Critical Care
              </div>
              
              <h1 className="text-5xl lg:text-6xl font-extrabold text-amber-950 tracking-tight leading-tight">
                Emergency Guidance, 
                <span className="block text-amber-600 drop-shadow-sm">When Seconds Matter.</span>
              </h1>
              
              <p className="text-lg text-amber-900/80 max-w-lg leading-relaxed font-medium">
                Step-by-step medical precautions during emergencies before reaching a hospital. Actionable, medically-sound directions to stabilize patients fast.
              </p>
              
              <div className="relative max-w-md group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Search className="h-5 w-5 text-amber-500 group-focus-within:text-amber-600 transition-colors" />
                </div>
                <input 
                  type="text" 
                  className="block w-full pl-11 pr-4 py-4 bg-white/80 backdrop-blur-md border border-amber-200/50 rounded-2xl leading-5 placeholder-amber-700/50 focus:outline-none focus:ring-4 focus:ring-amber-500/20 focus:border-amber-400 transition-all shadow-lg"
                  placeholder="Search emergency (e.g., snake bite)..."
                />
                <button className="absolute inset-y-2 right-2 px-6 bg-amber-500 hover:bg-amber-600 text-white font-semibold rounded-xl transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5 active:translate-y-0">
                  Find
                </button>
              </div>
              
              <div className="flex items-center space-x-4 text-sm text-amber-800 font-medium">
                <span>Popular:</span>
                <span className="cursor-pointer hover:text-amber-600 transition-colors border-b border-transparent hover:border-amber-600">Heart Attack</span>
                <span className="w-1.5 h-1.5 rounded-full bg-amber-300"></span>
                <span className="cursor-pointer hover:text-amber-600 transition-colors border-b border-transparent hover:border-amber-600">Choking</span>
              </div>
            </motion.div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Hero3D;
