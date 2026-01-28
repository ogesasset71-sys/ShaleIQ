import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

export const NewHeroSection = () => {
  const navigate = useNavigate();

  return (
    <section
      className="relative min-h-screen flex items-center bg-gradient-to-b 
            from-black from-0% 
            via-black via-80% 
            to-[#95691F] to-100% pt-20 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12 w-full">
        {/* Adjusted grid ratio to give the video more space (1.2fr) */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-8 lg:gap-16 items-center">
          
          {/* LEFT: Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="order-2 lg:order-1"
          >
            <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold text-white mb-8 leading-[1.1]">
              <span className="text-scaleiq-gold">Digital Engineering</span>
              <br />
              Partner for Energy
            </h1>

            <p className="text-xl text-gray-300 mb-12 leading-relaxed max-w-lg">
              Co-innovating with our customers to solve the real barriers – to
              technology adoption and transformation in the energy sector.
            </p>

            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => navigate("/about/overview")}
                className="px-8 py-4 border-2 border-white text-white hover:bg-white hover:text-black font-medium rounded-lg transition-all"
              >
                Explore
              </button>
              <button
                onClick={() => navigate("/contact")}
                className="px-8 py-4 border-2 border-scaleiq-gold text-scaleiq-gold hover:bg-scaleiq-gold hover:text-scaleiq-black font-medium rounded-lg transition-all"
              >
                Contact Us
              </button>
            </div>
          </motion.div>

          {/* RIGHT: Video */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.2, ease: "easeOut" }}
            className="order-1 lg:order-2 flex justify-center lg:justify-end relative"
          >
            
            <div className="relative w-full max-w-[600px] aspect-square flex items-center justify-center">
              
              <video
  autoPlay
  loop
  muted
  playsInline
  disablePictureInPicture // Removes the PiP option
  controlsList="nodownload nofullscreen noremoteplayback" // Hide specific menu items
  className="w-full h-full object-contain pointer-events-none" // pointer-events-none prevents clicking
  style={{
    maskImage: 'radial-gradient(circle, black 45%, transparent 75%)',
    WebkitMaskImage: 'radial-gradient(circle, black 45%, transparent 75%)',
  }}
  onContextMenu={(e) => e.preventDefault()} // Disables right-click menu
>
                <source src="/images/ScaleIQ_Video.mp4" type="video/mp4" />
              </video>

              {/* Enhanced Glow for larger size */}
              <div className="absolute -inset-20 bg-scaleiq-gold/10 blur-[150px] -z-10 rounded-full" />
            </div>
          </motion.div>

        </div>
      </div>  
    </section>
  );
};