import React, { useEffect, useRef } from "react";
import { motion, useInView, useMotionValue, useSpring } from "framer-motion";

// Asset imports
import FeatureImg from "/images/mc.png";
import img1 from "/images/mc1.png";
import img2 from "/images/mc2.png";
import img3 from "/images/mc3.png";
import img4 from "/images/mc4.png";

const AnimatedCounter = ({ value, suffix = "" }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, { duration: 3000, bounce: 0 });

  useEffect(() => {
    if (inView) motionValue.set(value);
  }, [inView, value, motionValue]);

  useEffect(() => {
    return springValue.on("change", (latest) => {
      if (ref.current) {
        ref.current.textContent = Math.floor(latest) + suffix;
      }
    });
  }, [springValue, suffix]);

  return <span ref={ref} />;
};

export const MergedCredibilitySection = () => {
  const metrics = [
    { 
      value: 715, 
      suffix: "+", 
      label: "Global Energy Experts", 
      icon: img1 
    },
    { 
      value: 250, 
      suffix: "+", 
      label: "Years of cumulative energy tech and leadership experience", 
      icon: img2 
    },
    { 
      value: 378, 
      suffix: "+", 
      label: "Projects delivered in the energy space", 
      icon: img3 
    },
    { 
      value: 171, 
      suffix: "+", 
      label: "Customers in the Fortune 500 energy companies", 
      icon: img4 
    },
  ];

  return (
    <section className="py-24 bg-black overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          
          {/* LEFT CONTENT: Feature Image */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/2"
          >
            <div className="relative aspect-[4/5] w-full max-w-[480px] mx-auto overflow-hidden rounded-[48px] bg-neutral-900">
              <img 
                src={FeatureImg} 
                alt="Industrial Facility" 
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>

          {/* RIGHT CONTENT: Stats Grid (Centered to match your reference) */}
          <div className="w-full lg:w-1/2">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-16">
              {metrics.map((metric, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  className="flex flex-col items-center text-center"
                >
                  {/* Icon Area - Height increased for prominence */}
                  <div className="mb-4 h-20 w-20 flex items-center justify-center">
                    <img 
                      src={metric.icon} 
                      alt="" 
                      className="h-full w-auto object-contain opacity-100" 
                    />
                  </div>

                  {/* Gold Numbers - Weight reduced from bold to medium */}
                  <div className="text-4xl lg:text-5xl font-medium text-[#C5A059] tracking-tight mb-2">
                    <AnimatedCounter value={metric.value} suffix={metric.suffix} />
                  </div>

                  {/* White Label - Centered */}
                  <p className="text-white text-[14px] leading-snug max-w-[200px] font-light opacity-90">
                    {metric.label}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};