import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { NewHeader } from "./NewHeader";
import { NewFooter } from "./NewFooter";
import { CTASection } from "./CTASection";
import { GoToTop } from "./GoToTop";
import { useLocation, useNavigate } from "react-router-dom";

export const NewsPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const tabs = ["Case Studies", "ScaleIQ Insights", "News", "Events"];

  const [activeTab, setActiveTab] = useState("News");
 
  // This effect runs whenever the URL changes
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const tabParam = params.get("tab");
    if (tabParam && tabs.includes(tabParam)) {
      setActiveTab(tabParam);
    }
  }, [location]);
  

  
  const newsData = {
    News: [
      {
        title: "ScaleIQ Recognized for Excellence in Energy Digital Engineering",
        date: "March 2026",
        image: "/images/wwd1.png",
        description:
          "ScaleIQ was recognized by an industry forum for its work in delivering digital and engineering solutions across complex, asset-intensive energy environments.",
      },
      {
        title:
          "ScaleIQ Partners with a Global Energy Major to Support Digital Programs",
        date: "January 2026",
        image: "/images/wwd2.png",
        description:
          "ScaleIQ announced a new engagement with a global energy company to support long-term digital and engineering initiatives across multiple business units.",
      },
      {
        title:
          "ScaleIQ Wins Strategic Mandate for Energy GCC Enablement in India",
        date: "November 2025",
        image: "/images/wwd3.png",
        description:
          "ScaleIQ was selected to support the setup and operationalization of an India-based Global Capability Center for a multinational energy organization.",
      },
      {
        title: "ScaleIQ Expands Partnerships with Leading Technology Providers",
        date: "September 2026",
        image: "/images/wwd2.png",
        description:
          "ScaleIQ strengthened its partner ecosystem to support the delivery of integrated digital, data, and AI solutions for energy and infrastructure clients.",
      },
      {
        title:
          "ScaleIQ Recognized as a Trusted Partner for Domain-Led Digital Transformation",
        date: "June 2025",
            image: "/images/wwd3.png",
        description:
          "ScaleIQ received recognition from clients for its domain-driven approach to digital engineering and its focus on delivering practical, production-ready outcomes.",
      },
    ],
    "ScaleIQ Insights": [],
    "Case Studies": [
      { 
        title: "AI Hackathon with Real Upstream Use Case Implementation",
        image: "/images/wwd1.png",
        slug: "AI-hackathon-with-real-upstream-use-case-implementation",
        description:"Udbhav is an AI-driven innovation program designed to identify real operational challenges and transform employee ideas into working AI prototypes. It addressed the lack of a structured way for employees to refine ideas, resulting in 591 submissions and 20 working prototypes that drive a stronger innovation culture and smoother collaboration across roles.",
      },
      
      {
        title: "Operational Excellence in Upstream Logistics Management",
        image: "/images/HVMS.png",
        slug: "hvms-heavy-vehicle-management",
        description: "A leading energy services company achieved significant cost savings and operational excellence by implementing HVMS. This intelligent fleet management platform revolutionized their heavy vehicle operations, resulting in a 30% reduction in operating costs per kilometer and a 35% increase in average kilometers driven through optimized truck allocation and automated workflows.",
      },
      {
        title: "AI Based Reservoir Modelling Implementation ",
        image: "/images/wwd2.png",
        slug: "ai-reservoir-modelling",
        description:"An energy provider transformed their reservoir engineering workflow by implementing an AI-powered platform. By automating history matching and production profile predictions with machine learning, they reduced field modeling time from several weeks to just 3 days while achieving 95% forecasting accuracy.",
      },
      {
        title: "Command and Control Centre for Upstream Management",
        image: "/images/wwd3.png",
        slug: "upstream-command-control-center",
        description:
          "ScaleIQ built an integrated command center for executive management, providing real-time visibility across 50+ fields. This digital operations hub transformed reactive management into proactive, data-driven decision-making, resulting in a 40% faster decision cycle and a 25% reduction in unplanned downtime.",
      },
      {
        title: "Drilling Optimization with Predictive Analytics ",
        image: "/images/wwd2.png",
        slug: "drilling-optimization-predictive-analytics",
        description:
         "An upstream operator significantly reduced non-productive time (NPT) by implementing an ML-based predictive analytics platform[cite: 7]. [cite_start]By optimizing drilling parameters and predicting equipment failures in real-time, they achieved $5M in annual savings and a 20% improvement in the rate of penetration[cite: 7].",
      },
    ],
    Events: [],
  };

  const handleItemClick = (itemData) => {
    if (activeTab === "Case Studies" && itemData.slug) {
      window.scrollTo(0, 0);
      navigate(`/case-studies/${itemData.slug}`);
    } else {
    // This helps you verify the click is working even on non-case-study tabs
    console.log(`Clicked on ${activeTab}:`, itemData.title);
  };}
  const currentData = newsData[activeTab];

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };
  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-black to-[#95691F] text-white">
      <NewHeader />

      <div className="pt-32 pb-20">
        {/* Header Section */}
        <section className="max-w-7xl mx-auto px-6 lg:px-12 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-scaleiq-gold text-lg mb-8 font-light tracking-wide">
              Perspectives, updates, and thinking from ScaleIQ across energy,
              oil & gas, digital engineering, GCCs and AI.
            </p>
          </motion.div>

          {/* Tabs Navigation */}
          <div className="flex flex-wrap gap-0 bg-black border-b-2 border-white/10">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => navigate(`/news?tab=${tab}`)} // Update URL on click
                className={`px-8 py-4 font-bold text-base transition-all ${
                  activeTab === tab
                    ? "bg-scaleiq-gold text-black"
                    : "bg-transparent text-white hover:bg-white/5"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </section>

        {/* Content Section */}
        <section className="max-w-7xl mx-auto px-6 lg:px-12">
          {currentData.length === 0 ? (
            <div className="text-center py-20">
              {/* <p className="text-gray-400 text-xl">
                Content coming soon for this section.
              </p> */}
            </div>
          ) : (
            <motion.div
              variants={container}
              initial="hidden"
              animate="show"
              key={activeTab}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {currentData.map((itemData, index) => (
                <motion.div
                  key={index}
                  variants={item}
                  onClick={() => handleItemClick(itemData)}
                  className="group relative h-full flex flex-col rounded-lg bg-white/5 border border-white/10 hover:border-scaleiq-gold/50 transition-all duration-300 overflow-hidden cursor-pointer"
                >
                  {/* Image */}
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={itemData.image}
                      alt={itemData.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                  </div>

                  {/* Content */}
                  <div className="p-6 flex flex-col flex-grow">
                    <h3 className="text-xl font-bold mb-3 group-hover:text-scaleiq-gold transition-colors leading-tight">
                      {itemData.title}
                    </h3>

                    {itemData.date && (
                      <p className="text-scaleiq-gold text-sm mb-4 italic">
                        {itemData.date}
                      </p>
                    )}

                    <p className="text-gray-400 text-sm mb-6 flex-grow leading-relaxed">
                      {itemData.description}
                    </p>

                    <button className="flex items-center gap-2 text-white font-bold text-sm group-hover:text-scaleiq-gold transition-all mt-auto">
                      Read
                      <span className="flex gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-current" />
                        <span className="w-1.5 h-1.5 rounded-full bg-current" />
                        <span className="w-1.5 h-1.5 rounded-full bg-current" />
                      </span>
                    </button>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}
        </section>
      </div>

      <CTASection />
      <NewFooter />
      <GoToTop />
    </div>
  );
};