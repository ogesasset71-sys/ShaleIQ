import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

// Replace with your actual boardroom image path
import BoardroomImg from "/images/new.png"; 

export const LeadershipQuoteSection = () => {
  const navigate = useNavigate();
  
  return (
    <section className="py-24 bg-black overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex flex-col lg:flex-row items-start gap-16 lg:gap-24">
          
          {/* LEFT CONTENT: 60% Width for comfortable text flow */}
          <div className="w-full lg:w-[60%] flex flex-col items-start text-left pt-4">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              /* text-4xl + tracking-tight keeps "in" on the first line */
              className="text-3xl lg:text-[44px] font-bold text-scaleiq-gold leading-[1.2] tracking-tight mb-10"
            >
              Driven By Global Leaders in <br className="hidden lg:block" />
              Energy and Infra Tech
            </motion.h2>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              /* space-y-8 creates the distinct gap between paragraphs seen in the SC */
              className="space-y-8 mb-12"
            >
              <p className="text-[18px] text-white-800 leading-relaxed font-normal">
                The hardest problems in energy are not building technology, 
                but integrating it into live, regulated, and interdependent 
                systems. It demands leadership capable of balancing innovation 
                with operational risk, regulatory constraint, and system 
                continuity at scale.
              </p>
              
              <p className="text-[18px] text-white-900 leading-relaxed font-normal">
                Founded and led by industry veterans in the energy technology 
                space, the ScaleIQ team brings a long-term view on 
                meaningfully transforming mission-critical environments - 
                where decisions made today must deliver value and resilience 
                for decades to come.
              </p>
            </motion.div>
            
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/about/leadership')}
              className="px-10 py-3.5 bg-white text-black text-[13px] font-bold rounded-full transition-all uppercase tracking-widest"
            >
              More About Us
            </motion.button>
          </div>

          {/* RIGHT CONTENT: Narrow, Tall Image (40% Width) */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-[40%] flex justify-end"
          >
            <div className="relative aspect-[3.2/4.5] w-full max-w-[400px] overflow-hidden rounded-[10px] shadow-2xl">
              <img 
                src={BoardroomImg} 
                alt="Leadership Team" 
                className="w-full h-full object-cover antialiased"
              />
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
};