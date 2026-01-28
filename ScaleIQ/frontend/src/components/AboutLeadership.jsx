import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { NewHeader } from "./NewHeader";
import { NewFooter } from "./NewFooter";
import { CTASection } from "./CTASection";
import { GoToTop } from "./GoToTop";
import { Users, Shield, Briefcase, Award, Phone } from "lucide-react";

export const AboutLeadership = () => {
  const [showAasthaPhone, setShowAasthaPhone] = useState(false);
  const [boardIndex, setBoardIndex] = useState(0);

  const leadership = [
    { name: "Rajeev Sonthalia", title: "Founder and CEO", image: "/rajeev.png?v=1", profileUrl: "https://www.linkedin.com/in/rajeev-sonthalia-aa030a/" },
    { name: "Saurabh Srivastav", title: "COO, CEO-Oges", image: "/Saurabh.png?v=1", profileUrl: "https://www.linkedin.com/in/saurabh-s-26b33720/" },
    { name: "Ria Lakhlan", title: "Chief Talent Officer", image: "/RiyaM.png?v=1", profileUrl: "https://teams.live.com/..." },
    { name: "Manava Prem", title: "Chief Financial Officer", image: "/Manava.png?v=1", profileUrl: "https://teams.live.com/..." },
  ];

  const advisoryBoard = [
    { name: "Satya Prakash Gupta", title: "Head – Technical Architecture & Engineering" },
    { name: "Sanskar Jain", title: "Technical Operations & Delivery Manager" },
    { name: "Amit Bansal", title: "Senior Software Engineer" },
    { name: "Anjani Kumar", title: "Quality Assurance Engineer" },
    { name: "Bhaswati Deka", title: "Talent & HR Manager" },
    { 
      name: "Aastha Jain", 
      title: "Associate - Partnerships & Collaborations",
      isSpecial: true, 
      phone: "+91 98211 06466 "

    },
  ];

  const boardOfDirectors = [
    { name: "Rajeev Sonthalia", title: "Founder and CEO, Managing Director" },
    
    { name: "Saurabh Srivastav", title: "COO, CEO-Oges" },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setBoardIndex((prev) => (prev === boardOfDirectors.length - 1 ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(timer);
  }, [boardOfDirectors.length]);

  return (
    <div className="min-h-screen bg-black text-white selection:bg-scaleiq-gold/30">
      <NewHeader />

      <main className="pt-32 lg:pt-44">
        {/* Breadcrumb */}
        <div className="max-w-7xl mx-auto px-6 lg:px-8 mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 border border-[#D9BD6A]/30 rounded-full bg-black/40 backdrop-blur-md text-[#D9BD6A] text-sm font-medium">
            <span className="w-2 h-2 rounded-full bg-[#D9BD6A] animate-pulse" />
            About &gt; Leadership
          </div>
        </div>

        {/* Hero */}
        <section className="text-center mb-24">
          <h1 className="text-6xl md:text-8xl font-bold tracking-tighter">
            The <span className="text-scaleiq-gold">Leadership</span>
          </h1>

          <p className="text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed mt-12">

              Guided by industry veterans and digital pioneers, ScaleIQ is

              committed to building the future of energy through innovation,

              transparency, and operational excellence.

            </p>  
        
        </section>

        {/* Leadership Grid */}
        <section className="pb-32">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {leadership.map((leader, index) => (
                <motion.div 
                  key={index} 
                  whileHover={{ y: -12 }} 
                  className="group"
                >
                  <div className="relative aspect-square mb-6 overflow-hidden rounded-2xl bg-white/5 border border-white/10 group-hover:border-scaleiq-gold/50 transition-all duration-500">
                    <img src={leader.image} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" alt="" />
                    <div className="absolute bottom-6 left-6 right-6 z-20 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                      <button
                        onClick={() => window.open(leader.profileUrl, "_blank", "noopener,noreferrer")}
                        className="w-full py-2.5 bg-scaleiq-gold text-black font-bold rounded-lg text-xs uppercase tracking-wider hover:bg-white transition-colors"
                      >
                        View Profile
                      </button>
                    </div>
                  </div>
                  <h3 className="text-xl font-bold group-hover:text-scaleiq-gold transition-colors">{leader.name}</h3>
                  <p className="text-gray-500 text-sm">{leader.title}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Advisory Board */}
        <section className="py-32 bg-white/5 border-y border-white/5">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <h2 className="text-4xl font-bold mb-16">Our Core Team </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {advisoryBoard.map((advisor, index) => (
                <motion.div 
                  key={index}
                  whileHover={{ y: -8 }}
                  onClick={() => advisor.isSpecial && setShowAasthaPhone(!showAasthaPhone)}
                  className={`p-10 rounded-3xl bg-black/40 border border-white/10 transition-all cursor-pointer ${advisor.isSpecial ? 'hover:border-scaleiq-gold' : 'hover:border-white/20'}`}
                >
                  <Briefcase className="w-8 h-8 text-scaleiq-gold/40 mb-6" />
                  <h3 className="text-2xl font-bold mb-2">{advisor.name}</h3>
                  <p className="text-gray-400 leading-relaxed">{advisor.title}</p>
                  
                  <AnimatePresence>
                    {advisor.isSpecial && showAasthaPhone && (
                      <motion.div 
                        initial={{ opacity: 0, height: 0 }} 
                        animate={{ opacity: 1, height: "auto" }} 
                        exit={{ opacity: 0, height: 0 }}
                        className="mt-6 pt-6 border-t border-white/10 flex items-center gap-3 text-scaleiq-gold font-bold text-lg"
                      >
                        <Phone className="w-5 h-5" /> {advisor.phone}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Board of Directors - Restructured Alignment */}
        <section className="py-32 overflow-hidden">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="grid lg:grid-cols-12 gap-16 items-center">
              
              {/* Left Side: Governance Text (Always Visible) */}
              <div className="lg:col-span-5 space-y-8">
                <div className="inline-flex items-center gap-2 text-scaleiq-gold text-xs font-bold uppercase tracking-[0.2em]">
                  <Shield className="w-4 h-4" /> Governance Excellence
                </div>
                <h2 className="text-5xl lg:text-6xl font-bold leading-tight">
                  Board of <br />
                  <span className="text-scaleiq-gold ">Directors</span>
                </h2>
                <p className="text-gray-400 text-lg leading-relaxed max-w-md">
                  Ensuring sustainable growth and strict adherence to global governance standards, our board members bring decades of experience from leading energy and technology firms.
                </p>

                <a 
  href="/public/Governance Chrter ScaleIQ Global.pdf" // 1. Path to your PDF in the public folder
  download="ScaleIQ_Governance_Charter.pdf" // 2. The name the file will have when saved
  className="block p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-[#D9BD6A]/50 hover:bg-white/10 transition-all group cursor-pointer"
>
  <div className="flex justify-between items-start">
    <div>
      <h4 className="font-bold mb-2 group-hover:text-[#D9BD6A] transition-colors">
        Governance Charter
      </h4>
      <p className="text-sm text-gray-500">
        Download our latest governance and ethics report 
      </p>
    </div>
    {/* Optional: Add a download icon for better UX */}
    <svg 
      className="w-5 h-5 text-gray-500 group-hover:text-[#D9BD6A] transition-colors" 
      fill="none" 
      stroke="currentColor" 
      viewBox="0 0 24 24"
    >
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="get_app" />
      <path d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
    </svg>
  </div>
</a>
              </div>

              {/* Right Side: Single Auto-Moving Card */}
              <div className="lg:col-span-7 relative">
                <div className="relative h-[300px] flex items-center">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={boardIndex}
                      initial={{ opacity: 0, x: 100 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -100 }}
                      transition={{ duration: 0.6, ease: "easeOut" }}
                      className="w-full p-12 rounded-[3rem] bg-gradient-to-br from-white/10 via-white/5 to-transparent border border-white/10 backdrop-blur-xl shadow-2xl"
                    >
                      <h3 className="text-4xl font-bold text-white mb-4">
                        {boardOfDirectors[boardIndex].name}
                      </h3>
                      <div className="w-12 h-1 bg-scaleiq-gold mb-6" />
                      <p className="text-2xl text-gray-400 font-light leading-snug">
                        {boardOfDirectors[boardIndex].title}
                      </p>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>

            </div>
          </div>
        </section>
      </main>

      <CTASection />
      <NewFooter />
      <GoToTop />
    </div>
  );
};