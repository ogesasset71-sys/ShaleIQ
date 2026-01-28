import React, { useState } from "react";
import { ServePageTemplate } from "./ServePageTemplate";
import { ChevronRight, Layers, Activity, ShieldCheck, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";

const services = [
  {
    id: "automation",
    tabTitle: "Process Automation",
    displayTitle: "Process Automation & Operational Enhancement",
    image: "/images/energy_section.png", 
    description: "We support targeted automation and enhancements that reduce manual effort and operational friction.",
    useCases: ["Workflow Digitization", "Automated Reporting", "Resource Optimization"]
  },
  {
    id: "modernization",
    tabTitle: "Modernization",
    displayTitle: "Application Modernization",
    image: "/images/de.png",
    description: "Systematically transitioning legacy monoliths into scalable, cloud-native architectures.",
    useCases: ["Cloud Migration", "Microservices Refactoring", "Legacy UI/UX Refresh"]
  },
  {
    id: "data-centric",
    tabTitle: "Data-Centric Appilications",
    displayTitle: "Data-Centric Applications",
    image: "/images/energy_section.png",
    description: "Building interfaces for complex energy data sets for subsurface and production teams.",
    useCases: ["OSDU Integration", "Real-time Dashboards", "Data Visualization"]
  },
  {
    id: "mobility",
    tabTitle: "Enterprise Mobility",
    displayTitle: "Enterprise Mobility Solutions",
    image: "/images/de.png",
    description: "Connecting field workers to the back office through ruggedized, offline-capable mobile solutions.",
    useCases: ["Offline Syncing", "Rugged Device Optimization", "Field Data Entry"]
  },

  {
    id: "integrations",
    tabTitle: "Integration & API",
    displayTitle: "Integration & API Development",
    image: "/images/de.png",
    description: "Seamlessly connecting disparate systems through robust APIs and middleware solutions.",
    useCases: ["API Development", "Middleware Solutions", "Third-Party Integrations"]
  }, 

  {
    id: "run-eng",
    tabTitle: "Run Engineering",
    displayTitle: "Run Engineering",
    image: "/images/de.png",
    description: "Full-lifecycle management ensuring that business-critical applications remain stable 24/7.",
    useCases: ["24/7 Support", "Patch Management", "Performance Tuning"]
  },
  {
    id: "ai-enabled",
    tabTitle: "AI-Enabled Applications",
    displayTitle: "AI-Enabled Applications",
    image: "/images/energy_section.png",
    description: "Embedding machine learning into daily applications to drive predictive insights.",
    useCases: ["Predictive Maintenance", "NLP Document Parsing", "Anomalous Detection"]
  }

  
];

const ServiceTabs = () => {
  const [activeId, setActiveId] = useState(services[0].id);
  const activeService = services.find((s) => s.id === activeId);

  return (
    <section className="max-w-7xl mx-auto px-6 lg:px-12 mb-32">
      {/* Added items-center to vertically align the sidebar to the content box */}
      <div className="flex flex-col lg:flex-row gap-10 items-center">
        
        {/* SIDEBAR TABS */}
        <div className="w-full lg:w-[350px] flex flex-col gap-3 shrink-0">
          {services.map((service) => (
            <button
              key={service.id}
              onClick={() => setActiveId(service.id)}
              className={`px-6 py-5 text-left rounded-2xl transition-all duration-500 border border-white/7 ${
                    activeId === service.id
                    ? "bg-[#D9BD6A] text-black shadow-xl" 
                    : "bg-white/5 text-white/50 hover:bg-white/10 hover:text-white"
                  }`}
            >
              <span className="text-[14px] font-black font-semibold uppercase tracking-[0.2em] block whitespace-nowrap"> {service.tabTitle}</span>
              
              
            </button>
          ))}
        </div>

        {/* CONTENT CARD */}
        <div className="flex-1 bg-[#0A0A0A] border border-white/10 rounded-[32px] p-10 lg:p-20 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#D9BD6A]/5 blur-[100px] -z-10" />

          <AnimatePresence mode="wait">
            <motion.div
              key={activeId}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4 }}
              className="w-full"
            >
              <div className="flex flex-col xl:flex-row gap-16 items-start">
                <div className="w-full xl:w-72 h-80 shrink-0 border border-white/10 rounded-2xl overflow-hidden shadow-2xl">
                  <img src={activeService.image} alt="" className="w-full h-full object-cover" />
                </div>
                
                <div className="flex-1">
                  <h3 className="text-4xl font-bold  mb-6 leading-tight">
                    {activeService.displayTitle}
                  </h3>
                  <p className="text-xl text-gray-400 mb-10 leading-relaxed font-light">
                    {activeService.description}
                  </p>
                  
                  <div className="border-t border-white/10 pt-10">
                    <h4 className="text-scaleiq-gold text-sm font-bold uppercase tracking-widest mb-6">Key Focus Areas</h4>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-8">
                      {activeService.useCases?.map((use, i) => (
                        <li key={i} className="flex items-center gap-3 text-gray-300">
                          <div className="w-1.5 h-1.5 bg-[#D9BD6A] rounded-full" />
                          <span className="text-base">{use}</span>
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
    </section>
  );
};

export const DigitalAppDev = () => {
  const navigate = useNavigate();

  const highlights = [
    { title: "Domain-Driven Modernization", text: "We evolve business-critical applications constrained by legacy architecture.", icon: <Layers className="w-8 h-8" /> },
    { title: "Zero-Disruption Management", text: "We manage live, high-stakes environments where downtime isn't an option.", icon: <Activity className="w-8 h-8" /> },
    { title: "Sustainable Lifecycle Scale", text: "Reducing overhead and technical debt through full accountability.", icon: <ShieldCheck className="w-8 h-8" /> },
  ];

  const helpPoints = [
    "Business-critical applications constrained by legacy architecture",
    "Custom applications supporting complex domain workflows",
    "Growing maintenance overhead limiting innovation",
    "Difficulty balancing modernization with operational continuity",
  ];

  
  const caseStudy = {
    title: "AI Hackathon with Real Upstream Use Case Implementation",
    image: "/images/MOC.png",
    text: "Udbhav is an AI-driven innovation program designed to identify real operational challenges and transform employee ideas into working AI prototypes. It addressed the lack of a structured way for employees to refine ideas, resulting in 591 submissions and 20 working prototypes.",
    button: (
      <button 
        onClick={() => navigate('/news')}
        className="mt-8 group inline-flex items-center gap-3 px-8 py-4 bg-scaleiq-gold text-black font-bold rounded-full hover:bg-white transition-all duration-300"
      >
        View Case Study
        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
      </button>
    )
  };

  return (
    <div className="bg-black min-h-screen">
      <ServePageTemplate
        subtitle="Services > Enterprise Engineering "
        title={<>When Digital Needs to Perform in <span className="text-[#D9BD6A]">Real-World Conditions</span></>}
        description="Energy companies operate in complex, live environments where
applications are central to daily operations and cannot afford
disruption. We focus on developing, modernizing, and managing
applications that must integrate with legacy systems, support
domain-specific workflows, and evolve over time without
compromising stability."
        highlights={highlights}
        helpPoints={helpPoints}
        ServiceTabsComponent={ServiceTabs}
        caseStudy={caseStudy}
      />
    </div>
  );
};