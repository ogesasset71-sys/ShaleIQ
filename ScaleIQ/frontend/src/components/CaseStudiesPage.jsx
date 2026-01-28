import React from 'react';
import { useNavigate } from 'react-router-dom';
import { NewHeader } from './NewHeader';
import { NewFooter } from './NewFooter';
import { CTASection } from './CTASection';
import { GoToTop } from './GoToTop';

export const CaseStudiesPage = () => {
  const navigate = useNavigate();

  const caseStudies = [
    {
      title: 'Greenfield Energy GCC Setup',
      description: 'A global energy company planned a GCC in India to support digital engineering programs.',
      slug: 'greenfield-energy-gcc',
    },
    {
      title: 'Application Modernization for Live Operations',
      description: 'Production and planning systems evolved into tightly coupled legacy systems.',
      slug: 'application-modernization-for-live-operations',
    },
    {
      title: 'Data Integration Across Asset Operations',
      description: 'Integrating operational and engineering data from historians and enterprise systems.',
      slug: 'data-integration-across-asset-operations',
    },
    {
      title: 'Staffing for High-Value Digital Programs',
      description: 'Scaling digital teams with domain-aligned technologists.',
      slug: 'staffing-for-high-value-digital-programs'
    },
    {
      title: 'Domain-Driven AI in Operations',
      description: 'Moving beyond AI pilots by integrating domain context and physics-informed models.',
      slug: 'domain-driven-ai-in-operations'
    }
  ];

  const handleNavigation = (slug) => {
    // Force the scroll to top before navigating
    window.scrollTo(0, 0);
    navigate(`/case-studies/${slug}`);
  };

  return (
    <div className="min-h-screen bg-white">
      <NewHeader />
      
      <div className="pt-32 pb-20">
        <section className="max-w-5xl mx-auto px-6 lg:px-8 mb-20">
          <h1 className="text-5xl font-bold text-black mb-8">Case Studies</h1>
        </section>

        <section className="max-w-6xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
            {caseStudies.map((study, index) => (
              <div 
                key={index} 
                className="p-8 border border-gray-200 rounded-lg transition-all flex flex-col justify-between bg-white shadow-sm hover:shadow-md h-full"
              >
                <div>
                  <h3 className="text-2xl font-bold text-black mb-4 uppercase tracking-tight">
                    {study.title}
                  </h3>
                  <p className="text-gray-700 mb-8 leading-relaxed">
                    {study.description}
                  </p>
                </div>
                
                {/* THE READ BUTTON */}
                <button 
                  onClick={() => handleNavigation(study.slug)}
                  className="w-fit text-black border-b-2 border-black pb-1 hover:text-[#95691F] hover:border-[#95691F] font-bold transition-all uppercase text-sm tracking-widest cursor-pointer"
                >
                  Read Full Case Study
                </button>
              </div>
            ))}
          </div>
        </section>
      </div>

      <CTASection />
      <NewFooter />
      <GoToTop />
    </div>
  );
};