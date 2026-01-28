import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ChevronDown, Menu, X, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export const NewHeader = () => {
  const [openDropdown, setOpenDropdown] = useState(null);
  const [activeSubMenu, setActiveSubMenu] = useState(null); // Track desktop sub-items
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState({});
  const navigate = useNavigate();

  const navigation = [
    {
      name: "About",
      items: [
        { name: "Overview", path: "/about/overview" },
        { name: "The ScaleIQ Model", path: "/about/model" },
        { name: "Leadership", path: "/about/leadership" },
        //{ name: "Investors", path: "/about/investors" },
        //{ name: "Partners & Growth", path: "/about/partners" },
      ],
    },
    {
      name: "Whom We Serve",
      items: [
        { name: "Oil & Gas Companies", path: "/serve/oil-gas" },
        { name: "GCC in India", path: "/gcc-solutions"},
        { name: "Renewables", path: "/serve/renewables" },
        { name: "Utilities", path: "/serve/isvs" },
        { name: "Oil Service Companies", path: "/serve/oil-service" },
      ],
    },
    {
      name: "Services",
      items: [
        { 
          name: "Enterprise Engineering",path: "/digital/app-dev" ,
          
        },
        { name: "Product Engineering", path: "/product-eng" },
        { name: "Professional Services", path: "/prof-services" },
        { name: "Technical Consulting", path: "/digital/app-dev" },
      ],
    },
    {
      name: "Products",
      items: [
        { name: "OgesOne", path: "/products/ogesone" },
       // { name: "Product 2", path: "/products/p2" },
       // { name: "Product 3", path: "/products/p3" },
      ],
    },
    
    { name: "News & Insights", path: "/news" },
    { name: "Join Us", path: "/join" },
    { name: "Contact", path: "/contact" },
  ];

  const handleNavClick = (item) => {
    if (item.path) {
      navigate(item.path);
      setOpenDropdown(null);
      setMobileMenuOpen(false);
    }
  };

  const toggleMobileGroup = (name) => {
    setMobileExpanded((prev) => ({
      ...prev,
      [name]: !prev[name],
    }));
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/90 backdrop-blur-md border-b border-white/10">
      <nav className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3 z-50">
            <div className="text-2xl font-bold text-[#C5A059]">
              Scale<span className="text-[#C5A059]">IQ</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1">
            {navigation.map((item) => (
              <div
                key={item.name}
                className="relative"
                onMouseEnter={() => item.items && setOpenDropdown(item.name)}
                onMouseLeave={() => {
                  setOpenDropdown(null);
                  setActiveSubMenu(null);
                }}
              >
                {item.items ? (
                  <>
                    <button className="px-4 py-2 text-sm font-medium text-white hover:text-[#C5A059] transition-colors flex items-center gap-1">
                      {item.name}
                      <ChevronDown className={`w-4 h-4 transition-transform ${openDropdown === item.name ? 'rotate-180' : ''}`} />
                    </button>

                    {/* DESKTOP DROPDOWN */}
                    <AnimatePresence>
                      {openDropdown === item.name && (
                        <motion.div 
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="absolute top-full left-0 w-64 bg-[#111] border border-white/10 rounded-md py-2 shadow-xl"
                        >
                          {item.items.map((subItem) => (
                            <div 
                              key={subItem.name}
                              className="relative"
                              onMouseEnter={() => subItem.subItems && setActiveSubMenu(subItem.name)}
                            >
                              <button
                                onClick={() => !subItem.subItems && handleNavClick(subItem)}
                                className="flex items-center justify-between w-full px-4 py-2.5 text-sm text-white hover:bg-white/10 hover:text-[#C5A059] transition-colors"
                              >
                                {subItem.name}
                                {subItem.subItems && <ChevronRight className="w-4 h-4" />}
                              </button>

                              {/* SECONDARY FLYOUT (Digital Engineering Sub-items) */}
                              {subItem.subItems && activeSubMenu === subItem.name && (
                                <div className="absolute left-full top-0 ml-[1px] w-72 bg-[#161616] border border-white/10 rounded-md py-2 shadow-2xl">
                                  {subItem.subItems.map((deepItem) => (
                                    <button
                                      key={deepItem.name}
                                      onClick={() => handleNavClick(deepItem)}
                                      className="block w-full text-left px-5 py-2 text-[13px] text-white-400 hover:text-white hover:bg-white/5 transition-colors"
                                    >
                                      {deepItem.name}
                                    </button>
                                  ))}
                                </div>
                              )}
                            </div>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </>
                ) : (
                  <button
                    onClick={() => handleNavClick(item)}
                    className="px-4 py-2 text-sm font-medium text-white hover:text-[#C5A059] transition-colors"
                  >
                    {item.name}
                  </button>
                )}
              </div>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden z-[110]">
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-white p-2">
              {mobileMenuOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {/* Mobile Menu Overlay */}
<AnimatePresence>
  {mobileMenuOpen && (
    <motion.div
      initial={{ opacity: 0, x: "100%" }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: "100%" }}
      transition={{ type: "spring", damping: 25, stiffness: 200 }}
      className="fixed inset-0 bg-black z-[100] flex flex-col"
    >
      {/* Scrollable Container */}
      <div className="flex-1 overflow-y-auto pt-24 px-8 pb-10">
        <div className="flex flex-col space-y-2">
          {navigation.map((item) => (
            <div key={item.name} className="border-b border-white/10 py-2">
              {item.items ? (
                <div>
                  <button
                    onClick={() => toggleMobileGroup(item.name)}
                    className="flex items-center justify-between w-full text-xl font-semibold text-white py-4"
                  >
                    <span className={mobileExpanded[item.name] ? "text-[#C5A059]" : ""}>
                      {item.name}
                    </span>
                    <ChevronDown 
                      className={`w-5 h-5 transition-transform duration-300 ${
                        mobileExpanded[item.name] ? "rotate-180 text-[#C5A059]" : "text-white/50"
                      }`} 
                    />
                  </button>
                  
                  <AnimatePresence>
                    {mobileExpanded[item.name] && (
                      <motion.div 
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden pl-4 flex flex-col space-y-1 mb-4 border-l-2 border-[#C5A059]/30"
                      >
                        {item.items.map((subItem) => (
                          <div key={subItem.name}>
                            {subItem.subItems ? (
                              <div className="py-2">
                                <div className="text-[#C5A059] text-[11px] font-bold uppercase tracking-[0.2em] mb-3 mt-2">
                                  {subItem.name}
                                </div>
                                <div className="pl-3 flex flex-col space-y-3">
                                  {subItem.subItems.map((deepItem) => (
                                    <button
                                      key={deepItem.name}
                                      onClick={() => handleNavClick(deepItem)}
                                      className="text-left text-gray-300 hover:text-white py-1 text-sm transition-colors"
                                    >
                                      {deepItem.name}
                                    </button>
                                  ))}
                                </div>
                              </div>
                            ) : (
                              <button
                                onClick={() => handleNavClick(subItem)}
                                className="text-left text-gray-300 hover:text-[#C5A059] py-3 text-base transition-colors block w-full"
                              >
                                {subItem.name}
                              </button>
                            )}
                          </div>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <button
                  onClick={() => handleNavClick(item)}
                  className="block w-full text-left text-xl font-semibold text-white py-4 hover:text-[#C5A059] transition-colors"
                >
                  {item.name}
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  )}
</AnimatePresence>
    </header>
  );
};