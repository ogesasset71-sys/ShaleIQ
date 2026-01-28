import React, { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { NewHeader } from "./NewHeader";
import { NewFooter } from "./NewFooter";
import { GoToTop } from "./GoToTop";
import { ArrowLeft, User, Mail, Phone } from "lucide-react";

import { CTASection } from "./CTASection";

const caseStudyData = {
  "AI-hackathon-with-real-upstream-use-case-implementation": {
    title: "AI Hackathon with Real Upstream Use Case Implementation",
    breadcrumb: "AI Enablement",
    subtitle: "ScaleIQ Oges",
    heroImage: "/images/wwd1.png",
    description: "The organization lacked a structured mechanism for employees to refine AI-related ideas, leading to missed opportunities for operational improvement and technical growth.",
    secondaryText: "ScaleIQ designed and executed 'Udbhav,' a comprehensive AI hackathon and innovation framework that bridged the gap between raw ideas and functional AI prototypes.",
    coreProblem: "Employees across various roles had innovative ideas but no clear path to validation or technical execution. The primary challenges were:",
    problemBullets: [
      "Lack of a formal platform for crowd-sourcing and refining innovation",
      "Gap between domain experts (business) and technical execution (AI developers)",
      "Absence of structured mentoring to turn concepts into viable prototypes",
      "Need for a culture shift toward rapid AI experimentation and collaboration"
    ],
    problemFootnote: "Without a structured funnel, valuable internal domain insights remained untapped, delaying the organization's AI transformation journey.",
    solutionIntro: "ScaleIQ implemented an end-to-end hackathon lifecycle, moving from theme identification and employee coaching to rapid prototyping and jury evaluation.",
    solutionGroups: [
      {
        head: "Ideation & Refinement",
        points: [
          "Curated specific themes around operational challenges to guide employee thinking",
          "Conducted ideation workshops to help participants define problem statements",
          "Implemented a digital portal for submission and collaborative team building"
        ]
      },
      {
        head: "Execution & Prototyping",
        points: [
          "Provided technical mentorship and tools to transform selected ideas into POCs",
          "Established a cross-functional jury panel for objective value assessment",
          
        ]
      }
    ],
    businessImpact: [
      "590+ innovative ideas submitted by employees across the organization",
      "20 working AI prototypes developed for real-world operational use-cases",
      "Significant increase in cross-departmental collaboration and role-blurring",
      "Strengthened innovation culture, empowering employees to drive technical change"
    ],
    sidebarQuote: "Udbhav successfully turned internal expertise into tangible AI value, proving that the best innovations often come from the people closest to the problems."
  },
  "hvms-heavy-vehicle-management": {
    title: "Operational Excellence in Upstream Logistics Management",
    breadcrumb: "Fleet Management",
    subtitle: "ScaleIQ Oges",
    heroImage: "/images/HVMS.png",
    description: "A leading energy services company struggled with complex logistics operations, high operational costs, and inefficient heavy vehicle fleet utilization.",
    secondaryText: "ScaleIQ implemented HVMS (Heavy Vehicle Management System), an intelligent platform designed to transform manual processes into automated, data-driven workflows.",
    coreProblem: "The client faced significant challenges in managing their expansive fleet across multiple service locations. Key issues included:",
    problemBullets: [
      "High dependency on expensive external rental vehicles",
      "Inefficient truck allocation leading to low asset utilization",
      "High operating costs per kilometer",
      "Lack of real-time visibility and predictive analytics for fleet maintenance"
    ],
    problemFootnote: "The lack of centralized control meant logistics costs were scaling faster than operational output.",
    solutionIntro: "HVMS provided a comprehensive fleet control suite, focusing on AI-driven cost estimation, real-time tracking, and automated resource allocation.",
    solutionGroups: [
      {
        head: "Intelligent Operations",
        points: [
          "Automated trip requests with intelligent routing and resource allocation",
          "Real-time vehicle positioning with live route monitoring and alerts",
          "Machine learning algorithms for accurate and predictive cost recommendations"
        ]
      },
      {
        head: "Compliance & Scalability",
        points: [
          "Standardized pre-trip and maintenance digital checklists to ensure safety",
          "Advanced dashboards providing actionable insights for operational excellence",
          "Cloud-based architecture capable of supporting operations from 10 to 10,000+ vehicles"
        ]
      }
    ],
    businessImpact: [
      "30% reduction in operating cost per kilometer ",
      "35% increase in average kilometers driven through improved utilization",
      "Millions saved in rental expenses by maximizing internal asset use",
      "Enhanced track availability and reduced vehicle downtime across the fleet"
    ],
    sidebarQuote: "This comprehensive solution transformed how they manage, allocate, and optimize their fleet, reaching tangible business value within just months of implementation."
},
  "ai-reservoir-modelling": {
    title: "AI Based Reservoir Modelling Implementation",
    breadcrumb: "Reservoir Engineering",
    subtitle: "ScaleIQ Oges",
    heroImage: "/images/wwd2.png",
    description: "Traditional reservoir modeling processes were slow and rigid, hindering the ability of engineers to make rapid, data-driven development decisions.",
    secondaryText: "We developed an AI-powered platform using machine learning to automate complex workflows and enable real-time scenario analysis.",
    coreProblem: "The existing modeling workflow was unable to keep pace with operational needs. Challenges included:",
    problemBullets: [
      "Traditional modeling taking 6-8 weeks per field",
      "Limited ability to incorporate real-time data into existing models",
      "Difficulty in running multiple scenarios quickly for development planning",
      "High manual effort required for history matching and production forecasting"
    ],
    problemFootnote: "The slow turnaround time meant development strategies were often based on outdated or limited scenario data.",
    solutionIntro: "The solution leveraged machine learning to create a high-speed, automated reservoir modeling environment focused on predictive accuracy.",
    solutionGroups: [
      {
        head: "Automation & Machine Learning",
        points: [
          "Automated history matching processes to align models with historical data faster",
          "Utilized ML algorithms to predict production profiles with high precision",
          "Developed a platform capable of a 90% faster turnaround on modeling tasks"
        ]
      },
      {
        head: "Real-Time Optimization",
        points: [
          "Enabled engineers to run and analyze multiple development scenarios in real-time",
          "Integrated live data feeds for continuous model refinement",
          "Optimized development strategies through rapid iterative analysis"
        ]
      }
    ],
    businessImpact: [
      "Reduced modeling time from 6 weeks down to only 3 days",
      "Achieved 95% accuracy in production forecasting",
      "Enabled true real-time scenario analysis for agile decision making",
      "Significantly improved field development strategy optimization"
    ],
    sidebarQuote: "By cutting turnaround time by 90%, we've moved from static planning to a dynamic, AI-driven reservoir management approach."
},
  "upstream-command-control-center": {
    title: "Command and Control Centre for Upstream Top Management",
    breadcrumb: "Digital Operations",
    subtitle: "ScaleIQ Oges",
    heroImage: "/images/wwd3.png",
    description: "The executive team faced a critical lack of real-time visibility into operations across more than 50 upstream fields, leading to reactive management and delayed decisions.",
    secondaryText: "We built an integrated command center dashboard that provides real-time KPIs, production analytics, and predictive alerts accessible via mobile for executives.",
    coreProblem: "Operating in silos across multiple locations made it impossible for leadership to respond quickly to field events. Challenges included:",
    problemBullets: [
      "Lack of real-time visibility into production and HSE metrics across 50+ fields",
      "Delayed decision-making cycles due to manual reporting and data silos",
      "Reactive management style rather than proactive operational planning",
      "Difficulty in monitoring predictive alerts and critical health indicators on the move"
    ],
    problemFootnote: "Without a centralized view, top management struggled to synchronize global upstream operations with strategic business goals.",
    solutionIntro: "The solution focused on data integration and mobile-first accessibility to ensure leadership had high-level and granular field data at their fingertips.",
    solutionGroups: [
      {
        head: "Integrated Digital Hub",
        points: [
          "Developed a unified dashboard integrating production, HSE, and financial KPIs",
          "Built-in predictive alerts to notify executives of potential operational risks before they escalate",
          "Aggregated data from over 50 disparate field locations into a single source of truth"
        ]
      },
      {
        head: "Executive Enablement",
        points: [
          "Enabled mobile access for top management to monitor operations from any location",
          "Automated the reporting cycle, replacing manual data collection with real-time streams",
          "Simplified complex field analytics into actionable executive-level insights"
        ]
      }
    ],
    businessImpact: [
      "Achieved 100% real-time visibility across 50+ diverse upstream fields",
      "Accelerated the executive decision-making cycle by 40%",
      "Reduced unplanned downtime by 25% through proactive predictive alerting",
      "Enhanced safety and compliance monitoring through real-time HSE metric tracking"
    ],
    sidebarQuote: "By centralizing our field data, we've moved from reactive management to a proactive command-and-control model that saves time and prevents downtime."
},
  "drilling-optimization-predictive-analytics": {
    title: "Drilling Optimization with Predictive Analytics",
    breadcrumb: "Drilling Optimization",
    subtitle: "ScaleIQ Oges",
    heroImage: "/images/wwd2.png",
    description: "High non-productive time (NPT) during drilling operations was caused by unexpected equipment failures and sub-optimal drilling parameters.",
    secondaryText: "We implemented an ML-based predictive analytics platform that analyzes real-time drilling data to recommend preventive actions and optimize performance.",
    coreProblem: "The client faced high operational costs due to drilling inefficiencies. Key challenges included:",
    problemBullets: [
      "Significant non-productive time (NPT) due to sudden equipment failures ",
      "Inability to optimize drilling parameters in real-time ",
      "Lack of foresight into potential downhole issues before they escalated ",
      "Sub-optimal rate of penetration leading to extended drilling cycles "
    ],
    problemFootnote: "Unexpected downtime in drilling operations was a major contributor to project cost overruns.",
    solutionIntro: "The solution leveraged machine learning to transform raw drilling data into actionable insights for engineers and rig crews.",
    solutionGroups: [
      {
        head: "Predictive Intelligence",
        points: [
          "Implemented ML models to predict potential equipment failures before they occur ",
          "Developed algorithms to recommend preventive actions based on live data ",
          "Analyzed real-time drilling parameters to maximize mechanical efficiency "
        ]
      },
      {
        head: "Performance Optimization",
        points: [
          "Optimized rate of penetration (ROP) through data-driven parameter adjustment ",
          "Provided real-time performance tracking and benchmarking against historical data ",
          "Standardized decision-making protocols for rig-side drilling operations "
        ]
      }
    ],
    businessImpact: [
      "35% reduction in overall non-productive time (NPT) ",
      "20% improvement in the rate of penetration (ROP) ",
      "$5M in annual savings on drilling costs ",
      "Enhanced safety and equipment longevity through proactive maintenance "
    ],
    sidebarQuote: "By predicting failures before they happen, we turned drilling from a reactive process into a precision-engineered science."
},

};

export const NewCaseStudy = () => {
  const { slug } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  const data = caseStudyData[slug] || caseStudyData["greenfield-energy-gcc"];

  return (
    <div className="min-h-screen bg-black text-white selection:bg-scaleiq-gold/30 font-['Inter',sans-serif]">
      <NewHeader />

      {/* Top Gradient Breadcrumb Bar */}
      <div className="pt-20">
        <div className="bg-gradient-to-r from-black via-[#4d3a1e] to-[#95691F] py-2.5 px-6 lg:px-12 border-b border-white/5">
           <div className="max-w-7xl mx-auto flex items-center gap-2 text-[10px] font-semibold text-white tracking-widest uppercase">
             <span className="opacity-90">News & Insights</span>
             <span className="text-white/40">&gt;</span>
             <span className="opacity-90">Case Studies</span>
             <span className="text-white/40">&gt;</span>
             <span className="truncate">{data.title}</span>
           </div>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-6 lg:px-12 pt-14 pb-20">
        {/* Navigation */}
        <button 
          onClick={() => navigate('/news')} 
          className="flex items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-scaleiq-gold/60 mb-12 hover:text-scaleiq-gold transition-colors font-bold"
        >
          <ArrowLeft className="w-3 h-3" /> Back to Case Studies
        </button>

        {/* HERO SECTION */}
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 items-start mb-32">
          <div className="lg:w-[62%]">
            <h2 className="text-scaleiq-gold font-['Playfair_Display',serif] text-[2.2rem] font-black mb-8 tracking-tight italic">
              Case Study
            </h2>
            <h1 className="text-[2.8rem] lg:text-[4.2rem] font-[900] leading-[1.08] mb-8 text-white tracking-[-0.03em]">
              {data.title}
            </h1>
            <h3 className="text-scaleiq-gold text-xl font-bold mb-12 tracking-tight">
              {data.subtitle}
            </h3>
            <div className="space-y-8 max-w-2xl">
              <p className="text-[#e5e5e5] text-[1.15rem] leading-[1.7] font-light">
                {data.description}
              </p>
              <p className="text-[#e5e5e5] text-[1.15rem] leading-[1.7] font-light">
                {data.secondaryText}
              </p>
            </div>
          </div>

          <div className="lg:w-[38%] w-full flex flex-col">
            <div className="relative rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl mb-12">
              <img src={data.heroImage} alt="Visual" className="w-full h-auto object-cover" />
            </div>
            <div className="flex justify-end">
              <button className="px-12 py-4 border border-scaleiq-gold text-scaleiq-gold rounded-full font-bold hover:bg-scaleiq-gold hover:text-black transition-all text-[12px] tracking-widest uppercase">
                Email Case Study
              </button>
            </div>
          </div>
        </div>

        {/* DETAILED CONTENT SECTION */}
        <div className="flex flex-col lg:flex-row gap-11 lg:gap-24 ">
          <div className="lg:w-2/3 space-y-20">
            <section className="!mt-1">
              <h4 className="text-scaleiq-gold text-2xl font-bold mb-6">The Core Business Problem</h4>
              <p className="text-white-300 mb-6 leading-relaxed">{data.coreProblem}</p>
              <ul className="space-y-4 mb-8">
                {data.problemBullets.map((bullet, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-white-400">
                    <span className="text-scaleiq-gold mt-1.5 h-1.5 w-1.5 rounded-full bg-scaleiq-gold shrink-0" />
                    {bullet}
                  </li>
                ))}
              </ul>
              <p className="text-white-400 italic text-sm">{data.problemFootnote}</p>
            </section>
            
            <section className="bg-[#111] p-10 rounded-3xl border border-white/5">
              <h4 className="text-scaleiq-gold text-2xl font-bold mb-8 tracking-tight">The Business Impact</h4>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {data.businessImpact.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-4 text-white-300 leading-snug">
                    <div className="h-6 w-6 rounded-full bg-scaleiq-gold/20 flex items-center justify-center shrink-0">
                      <div className="h-2 w-2 rounded-full bg-scaleiq-gold" />
                    </div>
                    {item}
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h4 className="text-scaleiq-gold text-2xl font-bold mb-6">The Solution</h4>
              <p className="text-white-350 mb-10 leading-relaxed">{data.solutionIntro}</p>
              <div className="space-y-12">
                {data.solutionGroups.map((group, idx) => (
                  <div key={idx}>
                    <h5 className="text-white font-bold mb-4 uppercase tracking-wider text-normal">{group.head}</h5>
                    <ul className="space-y-4">
                      {group.points.map((p, i) => (
                        <li key={i} className="flex items-start gap-3 text-white-400">
                          <span className="text-scaleiq-gold mt-1.5 h-1.5 w-1.5 rounded-full bg-scaleiq-gold shrink-0" />
                          {p}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            
          </div>

          <div className="lg:w-1/3 space-y-12">
            <div className="p-8 rounded-3xl border border-[#95691F]/30 bg-gradient-to-br from-[#1a140a] to-black">
              <p className="text-scaleiq-gold text-xl font-bold leading-relaxed italic">
                "{data.sidebarQuote}"
              </p>
            </div>

            <div className="sticky top-32 p-8 rounded-3xl bg-white text-black">
              <h4 className="text-xl font-black mb-2 leading-tight">Explore Similar Solutions for Your Organization</h4>
              <h5 className="text-sm text-gray-600 mb-6">Connect with us and get a detailed analysis of your digital transformation needs.</h5>
              <form className="space-y-4 mt-8">
                <div className="relative">
                  <User className="absolute left-3 top-3.5 w-4 h-4 text-gray-400" />
                  <input type="text" placeholder="Name" className="w-full bg-gray-100 border-none rounded-xl py-3 pl-10 text-sm focus:ring-2 focus:ring-[#95691F]" />
                </div>
                <div className="relative">
                  <Mail className="absolute left-3 top-3.5 w-4 h-4 text-gray-400" />
                  <input type="email" placeholder="Email" className="w-full bg-gray-100 border-none rounded-xl py-3 pl-10 text-sm focus:ring-2 focus:ring-[#95691F]" />
                </div>
                <div className="relative">
                  <Phone className="absolute left-3 top-3.5 w-4 h-4 text-gray-400" />
                  <input type="tel" placeholder="Phone" className="w-full bg-gray-100 border-none rounded-xl py-3 pl-10 text-sm focus:ring-2 focus:ring-[#95691F]" />
                </div>
                <button className="w-full py-4 bg-scaleiq-gold text-white font-bold rounded-xl hover:bg-black transition-colors uppercase tracking-widest text-xs mt-4">
                  Send Request
                </button>
              </form>
            </div>
          </div>
        </div>
      </main>
      <CTASection />
      <NewFooter />
      <GoToTop />
      
    </div>
  );
};