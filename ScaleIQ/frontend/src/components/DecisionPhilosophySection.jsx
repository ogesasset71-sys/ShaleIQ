import React from "react";
import { motion } from "framer-motion";

// Import your 5 images
import img1 from "/images/domain-bg.png"; 
import img2 from "/images/dp1.png";   
import img3 from "/images/ai-bg.png";      
import img4 from "/images/solutions-bg.png";     
import img5 from "/images/dp2.png";  

export const DecisionPhilosophySection = () => {
  return (
    <section className="py-24 bg-black overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-center">
          
          {/* LEFT CONTENT */}
          <div className="lg:w-[32%]">
            <div className="space-y-8">
              <p className="text-[20px] text-white leading-relaxed font-normal">
                In the energy sector, technology decisions are rarely isolated — 
                they directly impact safety, uptime, and asset performance 
                over decades.
              </p>
              <p className="text-[20px] text-white leading-relaxed font-normal">
                Making the right choices requires a combination of factors, 
                not just technical capability.
              </p>
            </div>
          </div>

          {/* RIGHT CONTENT: Corrected Grid for Image Visibility */}
          <div className="lg:w-[68%] w-full">
            <div className="grid grid-cols-12 gap-3">
              
              {/* ROW 1: 4-4-4 Split (Equal widths so Image 3 is not cut off) */}
              
              <motion.div 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="col-span-4 h-[240px]"
              >
                <img src={img1} alt="Domain" className="w-full h-full object-contain bg-[#F5821F] rounded-none" />
              </motion.div>

              <motion.div 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="col-span-4 h-[240px]"
              >
                <img src={img2} alt="Network" className="w-full h-full object-cover rounded-none" />
              </motion.div>

              <motion.div 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="col-span-4 h-[240px]"
              >
                {/* Changed to object-contain to ensure "Pragmatic Leverage" text isn't cropped */}
                <img src={img3} alt="AI Leverage" className="w-full h-full object-contain bg-black rounded-none" />
              </motion.div>

              {/* ROW 2: 7-5 Split */}

              <motion.div 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="col-span-7 h-[220px]"
              >
                <img src={img4} alt="Solutions" className="w-full h-full object-cover rounded-none" />
              </motion.div>

              <motion.div 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                className="col-span-5 h-[220px]"
              >
                <img src={img5} alt="Abstract" className="w-full h-full object-cover rounded-none" />
              </motion.div>

            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
};