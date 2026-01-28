import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Layers,
  ShieldCheck,
  Droplets,
  Cpu,
  ArrowRight
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { CTASection } from "@/components/CTASection";

// --- DATA ---
const domains = [
  {
    id: "Upstream",
    title: "Upstream: Exploration & Production",
    image: "/images/oilgas/upstream.png",
    description: "Upstream operations combine subsurface uncertainty, complex engineering workflows, and safety-critical execution. ScaleIQ helps companies bridge the gap between legacy reservoir management and modern AI-driven drilling. Digital initiatives here operate alongside domain expertise to ensure operational safety.",
    helpItems: [
      "Subsurface data integration", 
      "Drilling optimization AI", 
      "Reservoir decision support", 
      "Human-in-the-loop controls",
      "Real-time edge analytics",
      "Digital twins for rigs"
    ],
  },
  {
    id: "Midstream",
    title: "Midstream: Transport & Logistics",
    image: "/images/oilgas/midstream.png",
    description: "Efficiency depends on real-time monitoring across thousands of miles of infrastructure. We specialize in predictive maintenance for pipeline integrity and terminal automation. By integrating IoT sensors with AI models, we enable a proactive approach to leak detection and asset utilization.",
    helpItems: [
      "Pipeline integrity monitoring", 
      "Logistics & fleet optimization", 
      "Terminal management systems", 
      "Supply chain visibility",
      "Leak detection algorithms",
      "Predictive asset maintenance"
    ],
  },
  {
    id: "Downstream",
    title: "Downstream: Refining & Processing",
    image: "/images/oilgas/hero.png",
    description: "Downstream complexity lies in maximizing yield while minimizing energy intensity. AI and digital engineering transform process control and refining margins. We help refineries transition to 'Smart Plants' where every chemical process is optimized for maximum output and sustainability.",
    helpItems: [
      "Refinery yield optimization", 
      "Predictive maintenance", 
      "Emissions & ESG monitoring", 
      "Energy consumption analytics",
      "Digital worker safety",
      "Process simulation modeling"
    ],
  },
  {
    id: "Distribution & Retain",
    title: "Distribution & Retain",
    image: "/images/oilgas/r.png",
    description: "Retail operations connect energy products to the end-consumer. Success requires real-time pricing and seamless inventory management across forecourts. We build the digital backbone that allows energy retailers to offer personalized customer experiences and optimize last-mile delivery.",
    helpItems: [
      "Dynamic pricing analysis", 
      "Customer loyalty integration", 
      "Inventory transparency", 
      "Digital forecourt & EV",
      "Last-mile delivery automation",
      "Retail site analytics"
    ],
  },
];

const capabilities = [
  { title: "System-Level Digital Engineering", description: "Designing digital and AI capabilities that operate as part of the core operational ecosystem.", icon: <Layers className="w-6 h-6" /> },
  { title: "Data Integration & Governance", description: "Connecting siloed legacy systems and aligning governance with industry standards like OSDU.", icon: <Droplets className="w-6 h-6" /> },
  { title: "Domain-Driven AI Workflows", description: "Embedding AI into complex workflows across the value chain with human judgment built in.", icon: <Cpu className="w-6 h-6" /> },
  { title: "Pragmatic Execution", description: "Implementing solutions in phases that respect operational continuity and long asset lifecycles.", icon: <ShieldCheck className="w-6 h-6" /> },
];

const energyTechSlides = [
  { title: "AI Hackathon: Real Upstream Use Cases", description: "An AI-driven innovation program that transformed employee ideas into 20 working AI prototypes, driving a stronger innovation culture and smoother collaboration across drilling roles." },
  { title: "Operational Excellence in Logistics", description: "A leading energy services company achieved a 30% reduction in operating costs and a 35% increase in efficiency by implementing an intelligent fleet management platform." },
  { title: "AI Based Reservoir Modelling", description: "Automating history matching with machine learning reduced field modeling time from several weeks to just 3 days while achieving 95% forecasting accuracy." },
];

const caseStudies = [
  { title: "Reservoir Optimization", category: "Upstream", description: "Leveraging AI to identify bypassed pay zones, increasing recovery by 14%.", image: "/images/oilgas/upstream.png" },
  { title: "Pipeline Network Twin", category: "Midstream", description: "Digital twin for 2,000-mile network, reducing field visits by 30%.", image: "/images/oilgas/midstream.png" },
];

// --- SUB-COMPONENT: EnergyTechSection ---
const EnergyTechSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const navigate = useNavigate();
  
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev === energyTechSlides.length - 1 ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-24 bg-black border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="relative">
          <div className="rounded-[2.5rem] overflow-hidden border border-white/10 bg-[#0A0A0A] mb-12 shadow-2xl">
            <div className="flex flex-col lg:flex-row items-stretch">
              <div className="lg:w-1/2 relative h-[400px] lg:h-auto">
                <img src="/images/energy_section.png" className="w-full h-full object-cover opacity-80" alt="Energy Technology" />
              </div>
              <div className="lg:w-1/2 p-12 lg:p-16 flex flex-col justify-center min-h-[500px]">
                <AnimatePresence mode="wait">
                  <motion.div key={activeIndex} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.4 }}>
                    <div className="flex items-center gap-2 mb-6">
                      <div className="w-1 h-4 bg-[#D9BD6A]" />
                      <span className="text-[#D9BD6A] text-[10px] font-black uppercase tracking-[0.2em]">Innovation Spotlight</span>
                    </div>
                    <h3 className="text-3xl lg:text-4xl font-bold mb-6 text-white">{energyTechSlides[activeIndex].title}</h3>
                    <p className="text-xl text-gray-400 leading-relaxed mb-10">{energyTechSlides[activeIndex].description}</p>
                    <button onClick={() => navigate('/news?tab=Case Studies')} className="w-fit px-10 py-4 bg-[#D9BD6A] text-black font-bold rounded-full text-sm uppercase tracking-widest hover:bg-white transition-all">Read Case Study</button>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
          <div className="flex justify-center gap-4">
            {energyTechSlides.map((_, idx) => (
              <button key={idx} onClick={() => setActiveIndex(idx)} className={`w-3 h-3 rounded-full transition-all duration-500 ${activeIndex === idx ? "bg-[#D9BD6A] ring-4 ring-[#D9BD6A]/20 scale-125" : "bg-gray-700"}`} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

// --- MAIN PAGE ---
function OilgasSection() {
  const [activeDomain, setActiveDomain] = useState(domains[0]);
  const [width, setWidth] = useState(0);
  const carousel = useRef();

  useEffect(() => {
    if (carousel.current) {
      setWidth(carousel.current.scrollWidth - carousel.current.offsetWidth);
    }
  }, []);

  return (
    <div className="bg-black min-h-screen text-white font-sans selection:bg-[#D9BD6A]/30">
      
      {/* HERO SECTION */}
      <section className="relative h-[80vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src="/images/oilgas/hero.png" alt="Offshore Rig" className="w-full h-full object-cover opacity-50 scale-105" />
          <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 w-full">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="max-w-4xl pt-12 lg:pt-20">
            <div className="inline-flex items-center gap-2 px-4 py-2  border border-[#D9BD6A]/30 rounded-full bg-black/40 backdrop-blur-md text-[#D9BD6A] text-sm font-medium mb-8">
              
              <span className="w-2 h-2 rounded-full bg-[#D9BD6A] animate-pulse" />
              Whom We Serve &gt; Oil &amp; Gas Companies
            </div>
            <h1 className="text-5xl lg:text-8xl font-bold mb-8 tracking-tighter leading-[1.05]">
              Specialized Solutions for the  <br />
              <span className="text-[#D9BD6A]  "> Full Oil & Gas Value Chain</span> 
            </h1>
          </motion.div>
        </div>
      </section>

      {/* DOMAIN SECTION */}
      <section className="py-32 bg-black">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-16">
            
            {/* Sidebar Tabs */}
            <div className="w-full lg:w-[260px] flex flex-col gap-3 shrink-0 self-center">
              {domains.map((domain) => (
                <button
                  key={domain.id}
                  onClick={() => setActiveDomain(domain)}
                  className={`px-6 py-5 text-left rounded-2xl transition-all duration-500 border border-white/7 ${
                    activeDomain.id === domain.id 
                    ? "bg-[#D9BD6A] text-black shadow-xl" 
                    : "bg-white/5 text-white/50 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <span className="text-[14px] font-black font-semibold uppercase tracking-[0.2em] block whitespace-nowrap">
                    {domain.id}
                  </span>
                </button>
              ))}
            </div>

            {/* Content Box */}
            <div className="flex-1 w-full">
  <div className="bg-[#0A0A0A] border border-white/10 rounded-[2.5rem] overflow-hidden shadow-2xl backdrop-blur-md min-h-[650px] flex items-center">
    <AnimatePresence mode="wait">
      <motion.div
        key={activeDomain.id}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="w-full p-8 lg:p-12"
      >
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-center">
          
          {/* IMAGE SIDE - Left aligned for better reading flow */}
          <div className="w-full lg:w-1/2 relative group">
            <div className="absolute -inset-4 bg-[#D9BD6A]/5 rounded-[2rem] blur-2xl group-hover:bg-[#D9BD6A]/10 transition-all duration-700" />
            <div className="relative rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl">
              <img 
                src={activeDomain.image} 
                className="w-full aspect-[4/5] object-cover scale-100 group-hover:scale-105 transition-transform duration-1000" 
                alt={activeDomain.title} 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
            </div>
          </div>

          {/* TEXT SIDE */}
          <div className="w-full lg:w-1/2 space-y-8">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                
                
              </div>
              
              <h2 className="text-4xl lg:text-5xl font-bold text-white leading-[1.1] tracking-tight">
                {activeDomain.title.split(':').map((part, i) => (
                  <span key={i} className={i === 1 ? "block text-[#D9BD6A] text-3xl mt-2" : ""}>
                    {part}
                    {i === 0 && domains.find(d => d.id === activeDomain.id).title.includes(':') ? "" : ""}
                  </span>
                ))}
              </h2>
              
              <p className="text-lg text-gray-400 leading-relaxed font-light">
                {activeDomain.description}
              </p>
            </div>

            {/* OPERATIONAL FOCUS GRID */}
            <div className="pt-8 border-t border-white/10">
              <h4 className="text-scaleiq-gold text-[10px]  font-semibold uppercase tracking-[0.2em] mb-6 flex items-center gap-2">
                <span className="w-1.5 h-1.5  rounded-full bg-[#D9BD6A]" />
                Key Focus Areas
              </h4>
              
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
                {activeDomain.helpItems.map((item, i) => (
                  <li key={i} className="flex items-start gap-3 group/item">
                    <ArrowRight className="w-4 h-4 text-[#D9BD6A] mt-1 shrink-0 opacity-50 group-hover/item:opacity-100 group-hover/item:translate-x-1 transition-all" />
                    <span className="text-[15px] text-gray-300 font-medium leading-snug group-hover/item:text-white transition-colors">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

         </div>
       </motion.div>
         </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SUPPORT FRAMEWORK */}
      <section className="py-32 bg-black border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-24">
            <div className="w-full lg:w-1/2 space-y-12">
              <h2 className="text-5xl lg:text-6xl font-bold leading-tight">
                How We Support <br />
                <span className="text-[#D9BD6A] ">Energy Leaders</span>
              </h2>
              <div className="space-y-10">
                {capabilities.map((cap, i) => (
                  <div key={i} className="group flex gap-8">
                    <div className="shrink-0 w-14 h-14 rounded-2xl bg-[#D9BD6A]/10 flex items-center justify-center border border-[#D9BD6A]/20 group-hover:bg-[#D9BD6A] group-hover:text-black transition-all duration-500">
                      {cap.icon}
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-white group-hover:text-[#D9BD6A] transition-colors">{cap.title}</h4>
                      <p className="text-gray-400 mt-2 text-base leading-relaxed max-w-sm">{cap.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="w-full lg:w-1/2 relative">
              <div className="rounded-[3.5rem] overflow-hidden border border-white/10 shadow-2xl">
                <img src="/images/og.png" className="w-full aspect-[4/5] object-cover" alt="Oil & Gas Infrastructure" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <EnergyTechSection />

      {/* MARKET IMPACT CAROUSEL */}
      <section className="py-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 mb-16 flex items-end justify-between">
          <h2 className="text-5xl font-bold ">Market Impact</h2>
          <div className="text-[#D9BD6A] text-sm font-bold tracking-widest animate-pulse">DRAG TO EXPLORE →</div>
        </div>
        <motion.div ref={carousel} className="px-6 lg:px-8 cursor-grab active:cursor-grabbing">
          <motion.div drag="x" dragConstraints={{ right: 0, left: -width }} className="flex gap-8">
            {[...caseStudies, ...caseStudies].map((study, i) => (
              <div key={i} className="min-w-[320px] md:min-w-[480px] h-[550px] relative rounded-[3rem] overflow-hidden border border-white/10 p-10 flex flex-col justify-end group">
                <img src={study.image} className="absolute inset-0 w-full h-full object-cover opacity-40 grayscale group-hover:grayscale-0 transition-all duration-700" alt="" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                <div className="relative z-10">
                  <div className="inline-block px-3 py-1 border border-[#D9BD6A]/50 text-[#D9BD6A] text-[9px] font-bold uppercase mb-4 tracking-tighter">
                    {study.category}
                  </div>
                  <h4 className="text-3xl font-bold mb-4">{study.title}</h4>
                  <p className="text-gray-400 mb-8">{study.description}</p>
                  <button className="flex items-center gap-2 text-sm font-bold hover:text-[#D9BD6A] transition-colors">View Case Study <ArrowRight className="w-4 h-4" /></button>
                </div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* FINAL CTA */}
      <section className="py-32 bg-black">
        <div className="max-w-7xl mx-auto px-6">
          <div className="bg-gradient-to-b from-white/10 p-24 rounded-[4rem] border border-white/10 text-center">
            <h2 className="text-5xl lg:text-7xl font-bold  mb-8">Ready to <span className="text-[#D9BD6A]">Scale</span>?</h2>
            <button className="px-14 py-6 bg-[#D9BD6A] text-black font-bold rounded-full hover:bg-white hover:scale-105 transition-all">Start Your Transformation</button>
          </div>
        </div>
      </section>
      < CTASection/>;
    </div>
  ); 
   
}

export default OilgasSection;