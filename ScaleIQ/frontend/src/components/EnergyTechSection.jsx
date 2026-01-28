import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";

export const EnergyTechSection = () => {
  const navigate = useNavigate();
  const [activeIndex, setActiveIndex] = useState(0);
  const autoPlayRef = useRef(null);

  const caseStudies = [
    {
      title: "AI Hackathon with Real Upstream Use Case Implementation",
      description: "Udbhav is an AI-driven innovation program designed to identify real operational challenges and transform employee ideas into working AI prototypes. It addressed the lack of a structured way for employees to refine ideas, resulting in 591 submissions and 20 working prototypes that drive a stronger innovation culture and smoother collaboration across roles.",
    },
    {
      title: "Operational Excellence in Upstream Logistics Management",
      description: "A leading energy services company achieved significant cost savings and operational excellence by implementing HVMS. This intelligent fleet management platform revolutionized their heavy vehicle operations, resulting in a 30% reduction in operating costs per kilometer and a 35% increase in average kilometers driven through optimized truck allocation and automated workflows.",
    },
    {
      title: "AI Based Reservoir Modelling Implementation ",
      description: "An energy provider transformed their reservoir engineering workflow by implementing an AI-powered platform. By automating history matching and production profile predictions with machine learning, they reduced field modeling time from several weeks to just 3 days while achieving 95% forecasting accuracy.",
    },
    {
      title: "Command and Control Centre for Upstream Management",
      description: "ScaleIQ built an integrated command center for executive management, providing real-time visibility across 50+ fields. This digital operations hub transformed reactive management into proactive, data-driven decision-making, resulting in a 40% faster decision cycle and a 25% reduction in unplanned downtime.",
    },
  ];

  const startAutoPlay = () => {
    stopAutoPlay();
    autoPlayRef.current = setInterval(() => {
      setActiveIndex((prev) => (prev === caseStudies.length - 1 ? 0 : prev + 1));
    }, 2000); 
  };

  const stopAutoPlay = () => {
    if (autoPlayRef.current) clearInterval(autoPlayRef.current);
  };

  useEffect(() => {
    startAutoPlay();
    return () => stopAutoPlay();
  }, []);

  const handleDotClick = (idx) => {
    stopAutoPlay();
    setActiveIndex(idx);
    startAutoPlay();
  };

  return (
    <section className="py-24 bg-black relative overflow-hidden font-sans">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        
        {/* --- ADDED HEADER TEXT  --- */}
        <div className="mb-24 grid lg:grid-cols-12 gap-8 items-start">
  
  {/* Left Side: Heading with Vertical Separation */}
  <div className="lg:col-span-6">
    <h2 className="font-bold tracking-tighter uppercase">
      {/* Top Line */}
      <div className="text-scaleiq-gold text-5xl md:text-7xl mb-1 lg:mb-2 leading-none">
        Energy tech
      </div>
      
      {/* Bottom Line - Spaced out */}
      <div className="text-white text-5xl md:text-7xl opacity-90 leading-none  tracking-normal">
        that works.
      </div>
    </h2>
  </div>

  {/* Right Side: Description */}
  <div className="lg:col-span-6 lg:pt-5">
    <div className="max-w-xl ml-auto">
      <p className="text-gray-400 text-lg md:text-xl leading-relaxed border-l-2 border-[#D9BD6A]/30 pl-8">
        The next phase of energy transformation demands a different approach. 
        To <span className="text-white font-medium">stay ahead in an increasingly complex, asset-heavy environment</span>, 
        companies must move beyond tools and traditional service models.
      </p>
    </div>
  </div>
</div>
        {/* --- END ADDED HEADER TEXT --- */}

        <div className="relative">
          <div className="flex flex-col lg:flex-row items-stretch gap-8">
            {/* Left: Image */}
            <div className="lg:w-1/2 overflow-hidden shadow-sm">
              <img
                src="/images/energy_section.png"
                alt="Energy"
                className="w-full h-[300px] lg:h-[450px] object-cover rounded-sm"
              />
            </div>

            {/* Right: Content */}
            <motion.div 
              className="group lg:w-1/2 bg-black/40 backdrop-blur-md text-white p-10 md:p-14 flex flex-col justify-between rounded-sm min-h-[400px] border border-white/10 relative overflow-hidden transition-all duration-300 scaleiq-font-futura"
              whileHover={{ y: -5, borderColor: "rgba(217, 189, 106, 0.5)" }} 
              onMouseEnter={stopAutoPlay}
              onMouseLeave={startAutoPlay}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#D9BD6A]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

              <div className="relative z-10">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeIndex}
                    initial={{ opacity: 0, x: 15 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -15 }}
                    transition={{ duration: 0.3 }}
                  >
                    <h3 className="text-xl md:text-2xl font-bold mb-6 tracking-tight group-hover:text-[#D9BD6A] transition-colors duration-300">
                      {caseStudies[activeIndex].title}
                    </h3>
                    <p className="text-gray-300 text-sm md:text-base leading-relaxed mb-8 group-hover:text-gray-100 transition-colors duration-300">
                      {caseStudies[activeIndex].description}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="mt-auto flex justify-end relative z-10">
                <button onClick={() => navigate('/news?tab=Case Studies')} className="px-10 py-2.5 border border-white group-hover:border-[#D9BD6A] text-white group-hover:text-[#D9BD6A] rounded-full text-xs font-bold uppercase tracking-widest hover:!bg-[#D9BD6A] hover:!text-black transition-all">
                  Case Study
                </button>
              </div>
            </motion.div>
          </div>

          {/* Dots */}
          <div className="flex items-center gap-3 mt-10 justify-center">
            {caseStudies.map((_, idx) => (
              <button
                key={idx}
                onClick={() => handleDotClick(idx)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  activeIndex === idx ? "bg-[#D9BD6A] scale-125" : "bg-gray-600 border border-gray-700 hover:bg-gray-400"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};