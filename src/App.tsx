/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Menu, X, Instagram, Facebook, ArrowRight, MapPin, Phone, Mail, 
  Clock, Star, ChevronRight, Building2, Ruler, Layout, Box, 
  HardHat, FileText, Trees, Quote, ExternalLink
} from 'lucide-react';

// --- Data ---

const BRAND_IMAGES = [
  "https://places.googleapis.com/v1/places/ChIJIaKTrcd_DA0RvDpR8yWPack/photos/AU_ZVEFyQQNwcQJ10g2PfQ5dLByUIW2APkSYCvgz6h7jRaDzWM-0tu_WVgugCAScp7xkOsSpM55VMNeaT36v7nxMsM89VL8G1F888M7SFVvPq5fBiOiBc1Jvna7UT4QTC3pSF17PIj689YXV22RK-zD-S1fmbhgzHGVapL27cyB0wjzKrpXV5rS71fwqxLeawZV4gXpiuYrQGHP6VBoAw7fe7mLM3hwiJaw_pchPq0iO4OUZb9QuuY_N34xOTY64jE_XN-3644gylNNe7FnSJD-P2i9-THJWYf6GGu0Ad_7VZQyRrg/media?maxHeightPx=800&maxWidthPx=800&key=AIzaSyA0XH2iy5HwKuPkyiJIXytC7IiD8KlKHis",
  "https://places.googleapis.com/v1/places/ChIJIaKTrcd_DA0RvDpR8yWPack/photos/AU_ZVEGnnGrn4sKTj1NTHvNz0AaAS8h4kTmucYCqQBhXSsBOpOwGYiwo03WnldHPAZkLIB7TMJn5GvyfpGO_riA_tVkmaNFq_PjS3YUzPnBRZGeDFn7w4cW2jFOv-Z7F0t9ZGLaTvFbs-1xDcFnkKa9xzp_cOYE34Y0tBMlB_Yi9dtmXMbOj9SSI9KHpGgo0Ou74oW1Cr7WGvQg4a0DhYPnBckNlVdrMrllSdCGjZEiQOgUAVrv_CgWCy6bzj-vIafjuYrQN0vxWfgrNp3B1kA9vE6XXWCNMIFuo0PrcHUxaSfGByg/media?maxHeightPx=800&maxWidthPx=800&key=AIzaSyA0XH2iy5HwKuPkyiJIXytC7IiD8KlKHis",
  "https://places.googleapis.com/v1/places/ChIJIaKTrcd_DA0RvDpR8yWPack/photos/AU_ZVEFf1wj1e7jfizapiqvEx0V_MSZ2-wUPtbecQ8lnUz4C2NsUVTQ0bHnGHqBBvoa9dE0v9u-mbWhdlPvcIjqnOZUAMtRp25TFJLeBR25FLNdAS-39D0bVnCjl615e2rHTGf898jldNrFol8zEUSNkXt3o3Q8BAkLwmKJ64-qJJhqeXMbGnUIifb0cEb5Qtw35YWHc9MxPalufltRs_IDpaC7pG4XNxyK0YuKrRfij-gdOdpfoc35RUQkLwNufgC-MEQZymCK9iNUBiXGNDxj97p40ScuquVzhq2EnBgCYSMWypQ/media?maxHeightPx=800&maxWidthPx=800&key=AIzaSyA0XH2iy5HwKuPkyiJIXytC7IiD8KlKHis",
  "https://places.googleapis.com/v1/places/ChIJIaKTrcd_DA0RvDpR8yWPack/photos/AU_ZVEExSBim6JGO0bATP2zEHuUBOXUI8peHhxMhzT5zpwLtZnjNkjPun6jku_GKAnxOyq8Qh1Qdovj53Hfkui888jWR5pmU6NCG0e8Hl7nKSgdxV2EO2mCOWC8mQmfK7Mo4gswx9-yPIfGeI4dPle7qQ2LKo3bEVVMdB2I5vTTVcBmjE1v2LT6pmCvDrw6zmW2AyOaLHLPEY1mEENPzHg_EeXWN4XJ8ftfnPQmZteK2r4JN1eEYkdZzXp8ALZ1-SznsiIomUsicmKEHLVa2pUuaHIj-MIEEumyKZxRf3kE1w09zLA/media?maxHeightPx=800&maxWidthPx=800&key=AIzaSyA0XH2iy5HwKuPkyiJIXytC7IiD8KlKHis",
  "https://places.googleapis.com/v1/places/ChIJIaKTrcd_DA0RvDpR8yWPack/photos/AU_ZVEHUfVDf-JrB4QQHRupTSxVm4BOGSedjHlgJ7XMoHvd4Rzmiw0lPYi4d7kkqLDRoPwrCPLimp5FBd8dJQxfFKUunIqZiUsSiH52LVbTlQlKZ91RfMO_pW57bAKFmFnXD9JAcqwEuv3tH_MpnEyr8asislZIXBMS8P_BTMjLoYKFK9xXOCYOmtyeRqNjRZE6nXRY2CL4pqTOxuntDRzeJewg9iL1h-7YuZFSBXS6ETPcJcYJKO_9wYigPuGKFxXbXsZWttf-v_TU1KEsiZvDt-1OLRJHGRigcVCZbJzi_FyjtpA/media?maxHeightPx=800&maxWidthPx=800&key=AIzaSyA0XH2iy5HwKuPkyiJIXytC7IiD8KlKHis",
  "https://places.googleapis.com/v1/places/ChIJIaKTrcd_DA0RvDpR8yWPack/photos/AU_ZVEFwpcedXZtTVa1x5SWChMHEItXxWUkBST8nKYf6td8Iz0B2OHdDVjKj271RrgfxdDb5lkPNIcbGLdgOboHgpt7XXkmyGnMuUBCjGAC3MxSXHtBS5GGaNAepJd-0xOC8o2_umzccvOSjFjmH3GCKIGQWvTFf6uUewWdPSKpT-VGCcqXYUthNkUDsSaux1AD_mfL3iAaZ_86xM9BpsVxt9kCvzDcPyyVXHvRd07yw5u-iZcEGcrLn7urydKhkSpfkgnPGO7Lf5C0xYpsFM6MblUCAwe8P4QC_BEG2TMVlPKDKDQ/media?maxHeightPx=800&maxWidthPx=800&key=AIzaSyA0XH2iy5HwKuPkyiJIXytC7IiD8KlKHis",
  "https://places.googleapis.com/v1/places/ChIJIaKTrcd_DA0RvDpR8yWPack/photos/AU_ZVEHYt9cB0qDvNAoHX3DV0Lik0EdJ7M9_YesZZMGNVGearRzyMM04QGSqcDQjEwefoZrgiA3DWCGTVUdfuVkRVGP0H9yTyqovR5-VWkCoq9TvYgOQRjoOjcodlFbfs-uzpdGFpVzNeaP37BxmGyYZELp0qaexIbcn_BwSWby4Bk6BwStd_7xOnVlEM-1dWzI4rovspA-MwxzvdxOxsFnBgmk9Wb79nkmhCYa2dxGtRySHL_Qeft6nix--noBfF2GB3UrmTHPzdNuH39FHvIX5XUgMErQdeUxAa3vT6J2QEl32Vw/media?maxHeightPx=800&maxWidthPx=800&key=AIzaSyA0XH2iy5HwKuPkyiJIXytC7IiD8KlKHis",
  "https://places.googleapis.com/v1/places/ChIJIaKTrcd_DA0RvDpR8yWPack/photos/AU_ZVEHdmcXstS6-SkrvEsW6kl8oCOqEC_EV1NGyVluDHdbf04T61B-vRZheTkFkb6ak3FJqFfscFDVXwFugoOIReBFvLx3uew7nETRfJOPBSOHF7vuptEEVD9-vafrVaQK0i14PXLPEkMCbivFp4BZAk8EZtoYpepRY-y8Hj-GEwsUu6QRCN7AWz3SyqZ5cOdfo-T6ur0ZQBXVfr0esXgvlppgbuWzHQsRFElBZATk-UxzMHAwpN-yPTCJV5qVcKeHdGOhCdBNmBDzzaKUU6qcne4j4eIf9c5xo2E2_rBQAyEpJMQ/media?maxHeightPx=800&maxWidthPx=800&key=AIzaSyA0XH2iy5HwKuPkyiJIXytC7IiD8KlKHis",
  "https://places.googleapis.com/v1/places/ChIJIaKTrcd_DA0RvDpR8yWPack/photos/AU_ZVEHTRF5bj7rh0GQco1CmBQjhgOlnJHGQBanUf5Qu3AqWEtOOXxEPdmHuHZCWYM4sBXA32WjiLWXzzRDC5Uy0GpS7VWVmSyhG5s_vwy3Osd0VDofw26_dngkEc0sWukJ1j7Xe24egmp2PtO95G0KAAFEnXEu2Y6bjww8DZplUVOrksHb-Tn8q3SzZSX9I_Ag8Z0yXhq2ajwFu_CweYEsx8X8fHY5fih7ARuf1W3GHq5vcOCqx_sBA3KSzt19utOWwDKtAHrOrLb4eLIpQj2Zov7WS6bKymYx4KPXWLwDqzAsvQw/media?maxHeightPx=800&maxWidthPx=800&key=AIzaSyA0XH2iy5HwKuPkyiJIXytC7IiD8KlKHis",
  "https://places.googleapis.com/v1/places/ChIJIaKTrcd_DA0RvDpR8yWPack/photos/AU_ZVEHON40PEMpv63qaL0jYb_ZhCEbW699_BZMmd4fczx0shAg_f-QAR8iIgcXu5KMC5MAPtdn4HCaNpyDBdud-CtKwWl6I8mGm3NFjqCMl0tEJOZ-u0apHKwUXUlP3JAwuasU0l91_ojQXzwZgUFK5eZu8wliCxRGUo_NUSsIGhOfHjqUiHLKs2wJ3zPsBbDgdoPbMvrpobx8DUcwU4PRWppMcXbpIuruLXrB_Mqtbyq06Lk_y6BRBgjrZ5nuGWwGvYJb7bdNDio9dmcUCSWEv9H9xbT6HsQ0dQJAzsXREYBTU7A/media?maxHeightPx=800&maxWidthPx=800&key=AIzaSyA0XH2iy5HwKuPkyiJIXytC7IiD8KlKHis"
];

// --- Components ---

const Search = ({ className }: { className?: string }) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>;

const SERVICES = [
  {
    name: "Initial Consultation & Feasibility Study",
    price: "1500 MAD",
    description: "Comprehensive evaluation of your project needs, site analysis, zoning constraints, and an initial feasibility report to outline the project's potential.",
    icon: <Search className="w-6 h-6" />
  },
  {
    name: "Conceptual Architectural Design",
    price: "Custom Pricing",
    description: "Creation of initial design concepts, including preliminary floor plans, sketches, and 3D massing to visualize the proposed architectural form.",
    icon: <Ruler className="w-6 h-6" />
  },
  {
    name: "Comprehensive Blueprint & Schematic Design",
    price: "Custom Pricing",
    description: "Detailed architectural drawings, precise floor plans, elevations, and sections required for building permits and contractor bidding.",
    icon: <Layout className="w-6 h-6" />
  },
  {
    name: "Interior Design & Space Planning",
    price: "Custom Pricing",
    description: "Optimized layout configurations, material selection, lighting design, and custom cabinetry detailing to elevate your interior spaces.",
    icon: <Box className="w-6 h-6" />
  },
  {
    name: "3D Rendering & Virtual Walkthroughs",
    price: "4000 MAD",
    description: "Photorealistic 3D renderings and immersive virtual tours to help you experience your architectural project before construction begins.",
    icon: <Building2 className="w-6 h-6" />
  },
  {
    name: "Construction Administration & Site Supervision",
    price: "Custom Pricing",
    description: "On-site supervision during the construction phase to ensure the builder adheres to the architectural plans, quality standards, and timelines.",
    icon: <HardHat className="w-6 h-6" />
  },
  {
    name: "Building Permit Application Management",
    price: "5000 MAD",
    description: "Preparation and submission of all necessary architectural documents and administrative paperwork to secure local building permits in Fes.",
    icon: <FileText className="w-6 h-6" />
  },
  {
    name: "Landscape Architecture & Exterior Design",
    price: "Custom Pricing",
    description: "Harmonious integration of the building with its natural surroundings, featuring patio layouts, garden design, and hardscaping concepts.",
    icon: <Trees className="w-6 h-6" />
  }
];

const REVIEWS = [
  { name: "ROBINSON CHANDRA", rating: 5, text: "Very good." },
  { name: "Louis-Marie le Bourhis", rating: 5, text: "oh top !" },
  { name: "Isaure May", rating: 5, text: "Top !!" }
];

// --- Components ---

const SectionTitle = ({ children, subtitle, color = "bauhaus-red" }: { children: React.ReactNode, subtitle?: string, color?: string }) => (
  <div className="mb-12 relative">
    <motion.div 
      initial={{ width: 0 }}
      whileInView={{ width: "100px" }}
      className={`h-4 bg-${color} absolute -top-6 left-0 -z-10`}
    />
    <h2 className="text-5xl md:text-7xl font-display leading-none">
      {children}
    </h2>
    {subtitle && <p className="mt-4 text-xl font-serif italic text-gray-600">{subtitle}</p>}
  </div>
);

const BrutalistCard = ({ children, className = "", ...props }: { children: React.ReactNode, className?: string, [key: string]: any }) => (
  <div className={`brutalist-card p-6 ${className}`} {...props}>
    {children}
  </div>
);

export default function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Gallery", href: "#gallery" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <div className="relative min-h-screen cyber-grid">
      {/* --- Sidebar Navigation --- */}
      <AnimatePresence>
        {isSidebarOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsSidebarOpen(false)}
              className="fixed inset-0 bg-black/60 z-50 backdrop-blur-sm"
            />
            <motion.aside 
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 20 }}
              className="fixed top-0 left-0 h-full w-80 bg-bauhaus-white border-r-8 border-bauhaus-black z-[60] p-12 flex flex-col justify-between"
            >
              <div>
                <div className="mb-16">
                  <h1 className="text-4xl font-display font-black leading-none">
                    MK<br />ARCHI
                  </h1>
                </div>
                <nav className="space-y-8">
                  {navLinks.map((link) => (
                    <a 
                      key={link.name}
                      href={link.href}
                      onClick={() => setIsSidebarOpen(false)}
                      className="block text-3xl font-display hover:text-bauhaus-red transition-colors relative group"
                    >
                      <span className="relative z-10">{link.name}</span>
                      <motion.span 
                        className="absolute bottom-0 left-0 w-0 h-4 bg-bauhaus-yellow -z-10 group-hover:w-full transition-all"
                      />
                    </a>
                  ))}
                </nav>
              </div>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <a href="https://www.instagram.com/karim.marrakchi.96/" target="_blank" rel="noopener noreferrer" className="p-3 bg-bauhaus-blue text-white border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                    <Instagram className="w-6 h-6" />
                  </a>
                  <a href="https://www.facebook.com/karim.marrakchi.96" target="_blank" rel="noopener noreferrer" className="p-3 bg-bauhaus-red text-white border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                    <Facebook className="w-6 h-6" />
                  </a>
                </div>
                <p className="text-sm font-mono uppercase tracking-widest text-gray-500">
                  EST. 1994 / TANGER
                </p>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* --- Top Bar --- */}
      <header className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${scrolled ? 'bg-white/80 backdrop-blur-md py-4 shadow-sm' : 'bg-transparent py-8'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <button 
            onClick={() => setIsSidebarOpen(true)}
            className="p-2 hover:bg-black/5 rounded-full transition-colors"
          >
            <Menu className="w-8 h-8" />
          </button>
          
          <div className="hidden md:flex items-center gap-12">
            <a href="tel:0669087945" className="font-display font-bold hover:text-bauhaus-blue transition-colors flex items-center gap-2">
              <Phone className="w-4 h-4" /> 06 69 08 79 45
            </a>
            <button className="brutalist-button brutalist-button-primary text-sm">
              Get Quote
            </button>
          </div>
        </div>
      </header>

      <main>
        {/* --- Hero Section --- */}
        <section id="home" className="min-h-screen pt-32 pb-20 px-6 flex items-center">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="inline-block bg-bauhaus-yellow border-2 border-black px-4 py-1 font-display font-bold uppercase tracking-widest shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
              >
                30 Years of Excellence
              </motion.div>
              <motion.h1 
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="text-7xl md:text-9xl font-display font-black leading-[0.85] uppercase"
              >
                Visionary<br />
                <span className="text-bauhaus-blue">Space</span><br />
                Design
              </motion.h1>
              <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="text-xl md:text-2xl font-serif text-gray-700 max-w-xl leading-relaxed"
              >
                Crafting bespoke architectural solutions in Tanger since 1994. We blend urban functionality with aesthetic soul.
              </motion.p>
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="flex flex-wrap gap-6"
              >
                <button className="brutalist-button brutalist-button-primary text-lg flex items-center gap-3 group">
                  Start Project <ArrowRight className="group-hover:translate-x-2 transition-transform" />
                </button>
                <button className="brutalist-button brutalist-button-secondary text-lg">
                  View Portfolio
                </button>
              </motion.div>
            </div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="lg:col-span-5 relative"
            >
              <div className="relative z-10 border-8 border-black shadow-[20px_20px_0px_0px_rgba(0,85,255,1)] overflow-hidden aspect-[4/5]">
                <img 
                  src={BRAND_IMAGES[0]} 
                  alt="Architectural Masterpiece" 
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-bauhaus-red -z-10 border-4 border-black" />
              <div className="absolute -top-10 -right-10 w-60 h-60 bg-bauhaus-yellow -z-10 rounded-full border-4 border-black" />
            </motion.div>
          </div>
        </section>

        {/* --- About Section --- */}
        <section id="about" className="py-32 bg-bauhaus-black text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-1/2 h-full bg-bauhaus-blue/10 pointer-events-none" />
          <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4 pt-12">
                  <img src={BRAND_IMAGES[1]} alt="Project 1" className="w-full aspect-square object-cover border-4 border-white" referrerPolicy="no-referrer" />
                  <img src={BRAND_IMAGES[2]} alt="Project 2" className="w-full aspect-[3/4] object-cover border-4 border-white" referrerPolicy="no-referrer" />
                </div>
                <div className="space-y-4">
                  <img src={BRAND_IMAGES[3]} alt="Project 3" className="w-full aspect-[3/4] object-cover border-4 border-white" referrerPolicy="no-referrer" />
                  <img src={BRAND_IMAGES[4]} alt="Project 4" className="w-full aspect-square object-cover border-4 border-white" referrerPolicy="no-referrer" />
                </div>
              </div>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-bauhaus-red p-8 border-4 border-white shadow-2xl">
                <p className="text-6xl font-display font-black">30+</p>
                <p className="text-sm uppercase tracking-widest font-bold">Years Experience</p>
              </div>
            </div>
            
            <div className="space-y-8">
              <h2 className="text-6xl md:text-8xl font-display leading-none">
                Legacy of <span className="text-bauhaus-yellow italic">Innovation</span>
              </h2>
              <p className="text-xl font-serif text-gray-300 leading-relaxed">
                With 30 years of experience, we provide our know-how and expertise in architecture and urbanism to design tailor-made projects that meet your needs and aspirations. 
              </p>
              <p className="text-xl font-serif text-gray-300 leading-relaxed">
                We take into account every detail to create unique and functional living spaces, in harmony with their environment and context. Our team of experienced professionals works in close collaboration with you to realize your dream project.
              </p>
              <div className="grid grid-cols-2 gap-8 pt-8">
                <div>
                  <h4 className="text-bauhaus-red text-2xl font-display mb-2">Tanger</h4>
                  <p className="text-gray-400 font-serif">Deeply rooted in the urban fabric of Northern Morocco.</p>
                </div>
                <div>
                  <h4 className="text-bauhaus-blue text-2xl font-display mb-2">Bespoke</h4>
                  <p className="text-gray-400 font-serif">Every line drawn is a reflection of your unique vision.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* --- Services Section --- */}
        <section id="services" className="py-32 px-6">
          <div className="max-w-7xl mx-auto">
            <SectionTitle subtitle="Our Architectural Expertise">Services</SectionTitle>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {SERVICES.map((service, index) => (
                <motion.div
                  key={service.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <BrutalistCard className="h-full flex flex-col group">
                    <div className="mb-6 p-4 bg-bauhaus-yellow inline-block border-2 border-black group-hover:bg-bauhaus-red group-hover:text-white transition-colors">
                      {service.icon}
                    </div>
                    <h3 className="text-2xl font-display mb-4 leading-tight">{service.name}</h3>
                    <p className="text-gray-600 font-serif mb-8 flex-grow">{service.description}</p>
                    <div className="pt-6 border-t-2 border-black flex justify-between items-center">
                      <span className="font-display font-black text-bauhaus-blue">{service.price}</span>
                      <ChevronRight className="w-5 h-5" />
                    </div>
                  </BrutalistCard>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* --- Why Choose Us (Bento Style) --- */}
        <section className="py-32 px-6 bg-bauhaus-blue text-white">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-4 brutalist-card bg-bauhaus-red p-12 flex flex-col justify-center">
                <h2 className="text-5xl font-display mb-6">Why MK Archi?</h2>
                <p className="text-xl font-serif">Three decades of transforming landscapes and defining skylines.</p>
              </div>
              
              <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="brutalist-card bg-white text-black p-8">
                  <h3 className="text-2xl font-display mb-4">Expert Team</h3>
                  <p className="font-serif">Our architects are seasoned professionals with deep local knowledge.</p>
                </div>
                <div className="brutalist-card bg-bauhaus-yellow text-black p-8">
                  <h3 className="text-2xl font-display mb-4">Sustainable</h3>
                  <p className="font-serif">Eco-conscious designs that respect the Moroccan environment.</p>
                </div>
                <div className="brutalist-card bg-white text-black p-8">
                  <h3 className="text-2xl font-display mb-4">Tech-Driven</h3>
                  <p className="font-serif">Using 3D rendering and VR to bring your vision to life before building.</p>
                </div>
                <div className="brutalist-card bg-bauhaus-red text-white p-8">
                  <h3 className="text-2xl font-display mb-4">Local Insight</h3>
                  <p className="font-serif">Navigating Tanger's urban regulations with 30 years of experience.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* --- Gallery Section --- */}
        <section id="gallery" className="py-32 px-6 overflow-hidden">
          <div className="max-w-7xl mx-auto">
            <SectionTitle color="bauhaus-blue" subtitle="Our Recent Masterpieces">Gallery</SectionTitle>
            
            <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
              {BRAND_IMAGES.slice(5).map((img, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  className="break-inside-avoid"
                >
                  <div className="brutalist-card overflow-hidden group">
                    <img 
                      src={img} 
                      alt={`Gallery ${idx}`} 
                      className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="p-4 bg-white border-t-2 border-black flex justify-between items-center">
                      <span className="font-display text-sm uppercase font-bold">Project 0{idx + 1}</span>
                      <ExternalLink className="w-4 h-4" />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* --- Testimonials --- */}
        <section className="py-32 px-6 bg-[#E5E5E5]">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
              <SectionTitle subtitle="What our clients say">Reviews</SectionTitle>
              <div className="flex gap-2 mb-12">
                {[1, 2, 3, 4, 5].map(i => <Star key={i} className="w-8 h-8 fill-bauhaus-yellow text-black" />)}
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              {REVIEWS.map((review, idx) => (
                <BrutalistCard key={idx} className="relative pt-16">
                  <Quote className="absolute top-6 left-6 w-12 h-12 text-bauhaus-blue/20" />
                  <p className="text-2xl font-serif italic mb-8 relative z-10">"{review.text}"</p>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-bauhaus-red border-2 border-black rounded-full flex items-center justify-center font-display font-bold text-white">
                      {review.name.charAt(0)}
                    </div>
                    <div>
                      <h4 className="font-display font-bold uppercase">{review.name}</h4>
                      <div className="flex gap-1">
                        {[...Array(review.rating)].map((_, i) => <Star key={i} className="w-3 h-3 fill-bauhaus-yellow" />)}
                      </div>
                    </div>
                  </div>
                </BrutalistCard>
              ))}
            </div>
          </div>
        </section>

        {/* --- Contact & Location --- */}
        <section id="contact" className="py-32 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
              <div className="space-y-12">
                <SectionTitle subtitle="Let's build your dream">Contact</SectionTitle>
                
                <div className="space-y-8">
                  <div className="flex items-start gap-6 group">
                    <div className="p-4 bg-bauhaus-red text-white border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] group-hover:translate-x-1 group-hover:translate-y-1 group-hover:shadow-none transition-all">
                      <MapPin className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="text-xl font-display font-bold mb-2">Our Studio</h4>
                      <a 
                        href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('Q5HW+CFM résidence providencia 4B, 7 Rue Mohammadia, Tanger 90000, Morocco')}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-lg font-serif text-gray-600 hover:text-bauhaus-blue transition-colors underline decoration-bauhaus-yellow decoration-4 underline-offset-4"
                      >
                        Q5HW+CFM résidence providencia 4B, 7 Rue Mohammadia, Tanger 90000, Morocco
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-6 group">
                    <div className="p-4 bg-bauhaus-blue text-white border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] group-hover:translate-x-1 group-hover:translate-y-1 group-hover:shadow-none transition-all">
                      <Phone className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="text-xl font-display font-bold mb-2">Call Us</h4>
                      <a href="tel:0669087945" className="text-lg font-serif text-gray-600 hover:text-bauhaus-red transition-colors">
                        06 69 08 79 45
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-6 group">
                    <div className="p-4 bg-bauhaus-yellow text-black border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] group-hover:translate-x-1 group-hover:translate-y-1 group-hover:shadow-none transition-all">
                      <Mail className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="text-xl font-display font-bold mb-2">Email</h4>
                      <a href="mailto:MKArchitects@gmail.com" className="text-lg font-serif text-gray-600 hover:text-bauhaus-blue transition-colors">
                        MKArchitects@gmail.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-6 group">
                    <div className="p-4 bg-bauhaus-black text-white border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] group-hover:translate-x-1 group-hover:translate-y-1 group-hover:shadow-none transition-all">
                      <Clock className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="text-xl font-display font-bold mb-2">Working Hours</h4>
                      <p className="text-lg font-serif text-gray-600">Mon - Fri: 8:00 am – 7:00 pm</p>
                      <p className="text-lg font-serif text-gray-600">Sat: 8:00 am – 3:00 pm</p>
                      <p className="text-lg font-serif text-gray-600">Sun: Closed</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="brutalist-card overflow-hidden h-[500px]">
                <iframe 
                  src={`https://maps.google.com/maps?q=${encodeURIComponent('Q5HW+CFM résidence providencia 4B, 7 Rue Mohammadia, Tanger 90000, Morocco')}&t=&z=13&ie=UTF8&iwloc=&output=embed`}
                  width="100%" 
                  height="100%" 
                  frameBorder="0" 
                  style={{ border: 0 }} 
                  allowFullScreen 
                  title="MK Architects Location"
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* --- Footer --- */}
      <footer className="bg-bauhaus-black text-white py-20 px-6 border-t-8 border-bauhaus-red">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-16">
          <div className="md:col-span-2 space-y-8">
            <h2 className="text-5xl font-display font-black leading-none">
              MK<br />ARCHITECTS
            </h2>
            <p className="text-xl font-serif text-gray-400 max-w-md">
              Designing the future of Tanger through 30 years of architectural mastery and urban innovation.
            </p>
            <div className="flex gap-6">
              <a href="https://www.instagram.com/karim.marrakchi.96/" target="_blank" rel="noopener noreferrer" className="hover:text-bauhaus-red transition-colors">
                <Instagram className="w-8 h-8" />
              </a>
              <a href="https://www.facebook.com/karim.marrakchi.96" target="_blank" rel="noopener noreferrer" className="hover:text-bauhaus-blue transition-colors">
                <Facebook className="w-8 h-8" />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="text-xl font-display font-bold mb-8 text-bauhaus-yellow">Navigation</h4>
            <ul className="space-y-4 font-serif text-gray-400">
              {navLinks.map(link => (
                <li key={link.name}>
                  <a href={link.href} className="hover:text-white transition-colors">{link.name}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xl font-display font-bold mb-8 text-bauhaus-red">Legal</h4>
            <ul className="space-y-4 font-serif text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Cookie Policy</a></li>
            </ul>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-white/10 flex flex-col md:row justify-between items-center gap-4 text-gray-500 font-mono text-xs">
          <p>© {new Date().getFullYear()} MK ARCHITECTS. ALL RIGHTS RESERVED.</p>
          <p>DESIGNED IN TANGER / MOROCCO</p>
        </div>
      </footer>
    </div>
  );
}
