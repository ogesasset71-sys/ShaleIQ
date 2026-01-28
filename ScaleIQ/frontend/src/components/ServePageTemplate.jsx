import React from "react";
import { motion } from "framer-motion";
import { NewHeader } from "./NewHeader";
import { NewFooter } from "./NewFooter";
import { CTASection } from "./CTASection";
import { GoToTop } from "./GoToTop";
import { CheckCircle2, ArrowRight } from "lucide-react";

export const ServePageTemplate = ({
  subtitle,
  title,
  description,
  highlights = [],
  helpPoints = [],
  ServiceTabsComponent,
  caseStudy,
}) => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-black to-[#95691F] text-white">
      <NewHeader />

      <div className="pt-32 pb-20">
        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-6 lg:px-12 mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 border border-scaleiq-gold/30 rounded-full bg-black/40 backdrop-blur-md text-scaleiq-gold text-sm font-medium mb-8">
              <span className="w-2 h-2 rounded-full bg-scaleiq-gold animate-pulse text-scaleiq-gold" />
              {subtitle}
            </div>

            <h1 className="text-5xl lg:text-7xl font-bold mb-8 leading-tight max-w-4xl font-outfit">
              {title}
            </h1>

            <p className="text-xl text-gray-400 leading-relaxed max-w-3xl">
              {description}
            </p>
          </motion.div>
        </section>

        {/* Highlights Grid */}
        {highlights.length > 0 && (
          <section className="max-w-7xl mx-auto px-6 lg:px-12 mb-24">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {highlights.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="group p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-scaleiq-gold/50 transition-all duration-300 backdrop-blur-sm"
                >
                  <div className="w-14 h-14 rounded-xl bg-scaleiq-gold/10 flex items-center justify-center border border-scaleiq-gold/20 mb-6 group-hover:scale-110 transition-transform text-scaleiq-gold">
                    {item.icon}
                  </div>
                  <h3 className="text-2xl font-bold mb-4 group-hover:text-scaleiq-gold transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-gray-400 leading-relaxed">{item.text}</p>
                </motion.div>
              ))}
            </div>
          </section>
        )}

        {/* Where We Help - Bento Style */}
        <section className="py-24 bg-black/40 backdrop-blur-xl border-y border-white/10 mb-24">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="mb-12"
            >
              <h2 className="text-3xl lg:text-5xl font-bold mb-4">
                Where We <span className="text-scaleiq-gold">Help</span>
              </h2>
              <div className="h-1 w-20 bg-scaleiq-gold rounded-full" />
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {helpPoints.map((point, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  className="flex items-center gap-4 p-6 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all"
                >
                  <CheckCircle2 className="w-6 h-6 text-scaleiq-gold flex-shrink-0" />
                  <span className="text-lg text-gray-300">{point}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {ServiceTabsComponent && <ServiceTabsComponent />}

        {/* 1. Featured Case Study: Image Left / Text Right */}
        {caseStudy && (
  <section className="max-w-7xl mx-auto px-6 lg:px-12 py-32">
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="flex flex-col lg:flex-row border border-white/10 bg-[#0A0A0A]"
    >
      {/* Box 1: Image Left */}
      <div className="lg:w-1/2 min-h-[500px] relative overflow-hidden group">
        <img
          src={caseStudy.image}
          alt={caseStudy.title}
          className="absolute inset-0 w-full h-full object-cover transition-all duration-700 group-hover:grayscale-0 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-700" />
      </div>

      {/* Box 2: Text Right */}
      <div className="lg:w-1/2 p-12 lg:p-20 flex flex-col justify-center border-l border-white/10">
        <div className="max-w-lg">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-8 h-px bg-[#D9BD6A]" />
            <p className="text-[#D9BD6A] text-xs font-bold tracking-[0.4em] uppercase">
              Featured Case Study
            </p>
          </div>
          <h3 className="text-4xl lg:text-5xl font-bold mb-8 leading-tight text-scaleiq-gold uppercase tracking-tighter italic">
            {caseStudy.title}
          </h3>
          
          {/* FIXED SECTION: Removed hardcoded double quotes and added button support */}
          <div className="text-xl text-gray-400 leading-relaxed italic">
            {typeof caseStudy.text === 'string' ? (
              <p>"{caseStudy.text}"</p>
            ) : (
              caseStudy.text
            )}
          </div>

          
          {caseStudy.button && (
            <div className="mt-4">
              {caseStudy.button}
            </div>
          )}
        </div>
      </div>
    </motion.div>
  </section>
        )}

        {/* 2. How We Approach Energy ADM: Text Left / Image Right */}
        <section className="max-w-7xl mx-auto px-6 lg:px-12 py-32 border-t border-white/5">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col lg:flex-row border border-white/10 bg-[#0A0A0A]"
          >
            {/* Box 1: Text Left */}
            <div className="lg:w-1/2 p-12 lg:p-20 flex flex-col justify-center order-2 lg:order-1">
              <div className="max-w-lg">
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-8 h-px bg-[#D9BD6A]" />
                  
                </div>

                <h2 className="text-4xl lg:text-5xl font-bold mb-12 font-outfit uppercase tracking-tight">
                  How We Approach <span className="text-[#D9BD6A]">Energy ADM</span>
                </h2>

                <div className="space-y-10">
                  <div className="group border-l-2 border-white/5 pl-6 hover:border-[#D9BD6A] transition-colors">
                    <h4 className="text-[#D9BD6A] font-bold text-lg mb-2 uppercase tracking-wider">Domain-Aware Design</h4>
                    <p className="text-gray-400 leading-relaxed">We design and enhance applications with a deep understanding of the workflows they support—ensuring functionality reflects real operational needs.</p>
                  </div>

                  <div className="group border-l-2 border-white/5 pl-6 hover:border-[#D9BD6A] transition-colors">
                    <h4 className="text-[#D9BD6A] font-bold text-lg mb-2 uppercase tracking-wider">Lifecycle Ownership</h4>
                    <p className="text-gray-400 leading-relaxed">From development to optimization, we retain accountability across the application lifecycle, reducing fragmentation between build and run teams.</p>
                  </div>

                  <div className="group border-l-2 border-white/5 pl-6 hover:border-[#D9BD6A] transition-colors">
                    <h4 className="text-[#D9BD6A] font-bold text-lg mb-2 uppercase tracking-wider">Integration-First</h4>
                    <p className="text-gray-400 leading-relaxed">Applications are designed to coexist with existing systems and data platforms, minimizing disruption while improving interoperability.</p>
                  </div>

                  <div className="group border-l-2 border-white/5 pl-6 hover:border-[#D9BD6A] transition-colors">
                    <h4 className="text-[#D9BD6A] font-bold text-lg mb-2 uppercase tracking-wider">Operational Stability</h4>
                    <p className="text-gray-400 leading-relaxed">We manage applications in live environments, enabling upgrades and fixes without impacting critical operations.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Box 2: Image Right */}
            <div className="lg:w-1/2 min-h-[600px] relative overflow-hidden border-l border-white/10 order-1 lg:order-2">
              <img
                src="/images/AEA.png"
                alt="Energy ADM Approach"
                className="absolute inset-0 w-full h-full object-cover grayscale brightness-50 transition-all duration-700 hover:grayscale-0 hover:brightness-100"
              />
            </div>
          </motion.div>
        </section>
      </div>

      <CTASection />
      <NewFooter />
      <GoToTop />
    </div>
  );
};