/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence, usePresence } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { 
  ArrowRight, 
  ArrowUpRight, 
  Bone, 
  Dna, 
  Gem, 
  Leaf, 
  BookOpen, 
  Plus,
  X,
  Clock,
  MapPin,
  Sparkles,
  TrendingUp,
  Compass,
  Calendar,
  Languages
} from "lucide-react";
import DiscoveryLab from "./components/DiscoveryLab";
import { translations } from "./data/translations";

// CHAPTERS DATA
const chaptersData = [
  { name: "Age of Dinosaurs", image: "https://res.cloudinary.com/dsdxaxkiz/image/upload/v1779624247/01_udnber.png" },
  { name: "Fossils of Ancient Life", image: "https://res.cloudinary.com/dsdxaxkiz/image/upload/v1779624374/02_pmvxxl.png" },
  { name: "Reptiles of the Mesozoic", image: "https://res.cloudinary.com/dsdxaxkiz/image/upload/v1779624236/03_hcp3jc.png" },
  { name: "Marine Fossil Gallery", image: "https://res.cloudinary.com/dsdxaxkiz/image/upload/v1779624256/04_get63z.png" },
  { name: "Prehistoric Giants", image: "https://res.cloudinary.com/dsdxaxkiz/image/upload/v1779624251/05_kz1tyu.png" }
];

// INTERFACE FOR SAND TRANSITION COMPONENT
interface SandTransitionProps {
  key?: string | number;
  src: string;
  alt: string;
  className?: string;
}

// CUSTOM SAND TRANSITION IMAGE COMPONENT
function SandTransitionImage({ src, alt, className }: SandTransitionProps) {
  const [isPresent, safeToRemove] = usePresence();
  const filterIdRef = useRef(`sand-filter-${Math.random().toString(36).substring(2, 11)}`);
  const [phaseProgress, setPhaseProgress] = useState(0); 

  const isPresentRef = useRef(isPresent);
  isPresentRef.current = isPresent;

  const safeToRemoveRef = useRef(safeToRemove);
  safeToRemoveRef.current = safeToRemove;

  useEffect(() => {
    let start: number | null = null;
    const duration = 900; 
    let animationFrameId: number;

    setPhaseProgress(0);

    const animate = (timestamp: number) => {
      if (!start) start = timestamp;
      const elapsed = timestamp - start;
      const progress = Math.min(elapsed / duration, 1);

      setPhaseProgress(progress);

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(animate);
      } else {
        if (!isPresentRef.current && safeToRemoveRef.current) {
          safeToRemoveRef.current();
        }
      }
    };

    animationFrameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrameId);
  }, [isPresent]); 

  const t = phaseProgress; 

  let scale = 0;
  let dy = 0;
  let dx = 0;
  let blur = 0;
  let opacity = 1;

  if (isPresent) {
    // ENTERING: quartic ease-out -> coeff = 1 - (1-t)^4
    const ease = 1 - Math.pow(1 - t, 4);
    scale = 150 * (1 - ease);
    dy = -80 * (1 - ease);
    dx = -20 * (1 - ease);
    blur = 6 * (1 - ease);
    opacity = Math.min(1, ease * 1.25); 
  } else {
    // EXITING: cubic ease-in -> coeff = t^3
    const ease = Math.pow(t, 3);
    scale = 150 * ease;
    dy = 120 * ease;
    dx = 25 * ease;
    blur = 6 * ease;
    opacity = Math.max(0, 1 - ease * 1.25);
  }

  const filterId = filterIdRef.current;

  return (
    <>
      <svg className="absolute w-0 h-0 pointer-events-none" aria-hidden="true">
        <defs>
          <filter id={filterId}>
            <feTurbulence
              type="fractalNoise"
              baseFrequency="1.8"
              numOctaves="4"
              result="noise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale={scale}
              xChannelSelector="R"
              yChannelSelector="G"
              result="displaced"
            />
            <feOffset
              in="displaced"
              dx={dx}
              dy={dy}
              result="offset"
            />
            <feGaussianBlur
              in="offset"
              stdDeviation={blur}
              result="blur"
            />
            <feColorMatrix
              type="matrix"
              values={`
                1 0 0 0 0
                0 1 0 0 0
                0 0 1 0 0
                0 0 0 ${opacity} 0
              `}
            />
          </filter>
        </defs>
      </svg>
      <img
        src={src}
        alt={alt}
        className={className}
        crossOrigin="anonymous"
        referrerPolicy="no-referrer"
        style={{ filter: `url(#${filterId})` }}
      />
    </>
  );
}

export default function App() {
  const [lang, setLang] = useState<"en" | "ar">("en");
  const t = translations[lang];
  const [showVideo, setShowVideo] = useState(false);
  const [activeChapter, setActiveChapter] = useState(2); 
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeOverlay, setActiveOverlay] = useState<"detail" | "visit" | "exhibitions" | "learn" | "minerals" | null>(null);

  // Auto-cycle video and chapters using dynamic timers
  useEffect(() => {
    const videoTimer = setTimeout(() => {
      setShowVideo(true);
    }, 2800);
    return () => clearTimeout(videoTimer);
  }, []);

  useEffect(() => {
    const chapterTimer = setInterval(() => {
      setActiveChapter((prev) => (prev + 1) % 5);
    }, 3500);
    return () => clearInterval(chapterTimer);
  }, [activeChapter]); 

  // ANIMATION VARIANTS
  const fadeUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
  };

  const letterBlock = {
    initial: { y: 120, opacity: 0 },
    animate: { 
      y: 0, 
      opacity: 1, 
      transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1] } 
    }
  };

  const h1Variants = {
    initial: { scale: 1.03 },
    animate: {
      scale: 1,
      transition: {
        duration: 1.2,
        ease: [0.16, 1, 0.3, 1],
        staggerChildren: 0.06,
        delayChildren: 0.1
      }
    }
  };

  const sidebarContainer = {
    initial: {},
    animate: {
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.6,
      }
    }
  };

  const rightSidebarContainer = {
    initial: {},
    animate: {
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.9,
      }
    }
  };

  const pillsContainer = {
    initial: {},
    animate: {
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      }
    }
  };

  const pillItem = {
    initial: { opacity: 0, y: 15 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <div className="relative font-sans bg-[#fcfcfc] text-[#111] overflow-x-hidden min-h-screen" dir={lang === "ar" ? "rtl" : "ltr"}>
      
      {/* SECTION 1: HERO */}
      <section 
        id="hero-section" 
        className="relative w-full min-h-screen flex flex-col overflow-hidden"
      >
        
        {/* HEADER (NHM Logo) */}
        <motion.header 
          id="nhm-header"
          variants={{ animate: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } } }}
          initial="initial"
          animate="animate"
          className="pt-6 px-6 md:px-16 z-20 relative w-full"
        >
          {/* Logo Heading Wrapping SVG */}
          <motion.h1 
            id="nhm-logo-heading"
            variants={h1Variants}
            className="w-full flex justify-center items-center"
          >
            <svg viewBox="0 0 840 100" fill="#111" className="w-full h-auto">
              {/* Letter N */}
              <g id="letter-n" transform="translate(0, 0)">
                <motion.polygon id="poly-n-1" points="0,0 14,0 14,100 0,100" variants={letterBlock} />
                <motion.polygon id="poly-n-2" points="200,0 214,0 214,100 200,100" variants={letterBlock} />
                <motion.polygon id="poly-n-3" points="0,0 33,0 214,100 181,100" variants={letterBlock} />
              </g>
              
              {/* Letter H */}
              <g id="letter-h" transform="translate(280, 0)">
                <motion.polygon id="poly-h-1" points="0,0 14,0 14,100 0,100" variants={letterBlock} />
                <motion.polygon id="poly-h-2" points="200,0 214,0 214,100 200,100" variants={letterBlock} />
                <motion.polygon id="poly-h-3" points="14,43 200,43 200,57 14,57" variants={letterBlock} />
              </g>
              
              {/* Letter M */}
              <g id="letter-m" transform="translate(560, 0)">
                <motion.polygon id="poly-m-1" points="0,0 14,0 14,100 0,100" variants={letterBlock} />
                <motion.polygon id="poly-m-2" points="266,0 280,0 280,100 266,100" variants={letterBlock} />
                <motion.polygon id="poly-m-3" points="0,0 26,0 153,100 127,100" variants={letterBlock} />
                <motion.polygon id="poly-m-4" points="254,0 280,0 153,100 127,100" variants={letterBlock} />
              </g>
            </svg>
          </motion.h1>

          {/* SUB-NAV BAR */}
          <motion.div 
            id="sub-nav-bar"
            variants={fadeUp}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="grid grid-cols-2 md:grid-cols-12 gap-4 items-start mt-8 text-[10px] md:text-[11px] font-mono tracking-[0.2em] uppercase relative"
          >
            {/* Left column */}
            <div id="sub-nav-left" className="col-span-1 md:col-span-2 leading-relaxed">
              <div>{t.navigation.natura}</div>
              <div>{t.navigation.history}</div>
              <div>{t.navigation.museum}</div>
            </div>

            {/* Arrow separator (hidden on mobile) */}
            <div className="hidden md:flex md:col-span-1 justify-center pt-1 text-gray-400">
              <ArrowRight size={14} strokeWidth={1} className={lang === "ar" ? "rotate-180" : ""} />
            </div>

            {/* Center column */}
            <div id="sub-nav-center" className="col-span-1 md:col-span-4 text-gray-800 leading-relaxed font-mono">
              <div className="hidden md:block">
                {t.navigation.desc}
              </div>
              <div className="block md:hidden text-right md:text-left">
                {t.navigation.desc}
              </div>
            </div>

            {/* Arrow separator (hidden on mobile) */}
            <div className="hidden md:flex md:col-span-1 justify-center pt-1 text-gray-400">
              <ArrowRight size={14} strokeWidth={1} className={lang === "ar" ? "rotate-180" : ""} />
            </div>

            {/* Right column (hidden on mobile) */}
            <div id="sub-nav-right" className="hidden md:flex md:col-span-2 flex-col space-y-1.5 text-gray-800">
              {["Visit", "Exhibitions", "Discover", "Learn", "About"].map((link) => {
                const label = t.navigation[link.toLowerCase() as keyof typeof t.navigation];
                if (link === "Discover") {
                  return (
                    <button 
                      key={link} 
                      onClick={() => {
                        const target = document.getElementById("explore-section");
                        if (target) target.scrollIntoView({ behavior: "smooth" });
                      }}
                      className="hover:text-black hover:underline text-left transition-colors cursor-pointer text-[10px] md:text-[11px] font-mono tracking-[0.2em] uppercase origin-left hover:translate-x-1 duration-300"
                    >
                      {label}
                    </button>
                  );
                }
                const overlayMap: Record<string, "detail" | "visit" | "exhibitions" | "learn" | "minerals"> = {
                  "Visit": "visit",
                  "Exhibitions": "exhibitions",
                  "Learn": "learn",
                  "About": "visit"
                };
                return (
                  <button 
                    key={link} 
                    onClick={() => setActiveOverlay(overlayMap[link] || null)}
                    className="hover:text-black hover:underline text-left transition-colors cursor-pointer text-[10px] md:text-[11px] font-mono tracking-[0.2em] uppercase origin-left hover:translate-x-1 duration-300"
                  >
                    {label}
                  </button>
                );
              })}
            </div>

            {/* Language Selector and Hamburger Actions (Desktop/Mobile unified) */}
            <div className="col-span-2 justify-self-end flex items-center gap-3 mt-1 md:mt-0 z-60">
              {/* Floating Language pill */}
              <button 
                onClick={() => {
                  setLang(lang === "en" ? "ar" : "en");
                }}
                className="flex items-center gap-1 rounded-full border border-gray-300 bg-white/40 backdrop-blur-xs px-2.5 py-1 text-[9px] font-mono font-bold tracking-wider hover:border-black hover:bg-black hover:text-white transition-all cursor-pointer select-none"
              >
                <Languages size={10} />
                <span>{lang === "en" ? "العربية" : "EN"}</span>
              </button>

              {/* Hamburger button (far right, z-60) */}
              <button 
                id="hamburger-btn"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="flex flex-col justify-center items-end h-10 w-10 cursor-pointer md:hidden group"
                aria-label="Toggle Menu"
              >
                <div className="flex flex-col gap-[6px] items-end">
                  <div className={`h-[1.5px] bg-black transition-all duration-300 origin-center ${
                    isMobileMenuOpen 
                      ? "w-8 rotate-45 translate-y-[3.75px]" 
                      : "w-8 group-hover:w-6"
                  }`} />
                  <div className={`h-[1.5px] bg-black transition-all duration-300 origin-center ${
                    isMobileMenuOpen 
                      ? "w-8 -rotate-45 -translate-y-[3.75px]" 
                      : "w-8 group-hover:w-10"
                  }`} />
                </div>
              </button>
            </div>
          </motion.div>

          {/* MOBILE MENU OVERLAY */}
          <AnimatePresence>
            {isMobileMenuOpen && (
              <motion.div
                id="mobile-menu"
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -20, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="absolute top-[180px] left-0 w-full bg-[#fcfcfc] border-b border-gray-200 shadow-xl z-50 md:hidden px-8 py-10 flex flex-col space-y-6 text-left"
              >
                {["Visit", "Exhibitions", "Discover", "Learn", "About"].map((link) => {
                  const label = t.navigation[link.toLowerCase() as keyof typeof t.navigation];
                  if (link === "Discover") {
                    return (
                      <button 
                        key={link}
                        onClick={() => {
                          setIsMobileMenuOpen(false);
                          const target = document.getElementById("explore-section");
                          if (target) target.scrollIntoView({ behavior: "smooth" });
                        }}
                        className="text-sm font-mono tracking-[0.2em] uppercase text-gray-800 hover:text-black hover:underline cursor-pointer text-left"
                      >
                        {label}
                      </button>
                    );
                  }
                  const overlayMap: Record<string, "detail" | "visit" | "exhibitions" | "learn" | "minerals"> = {
                    "Visit": "visit",
                    "Exhibitions": "exhibitions",
                    "Learn": "learn",
                    "About": "visit"
                  };
                  return (
                    <button 
                      key={link}
                      onClick={() => {
                        setIsMobileMenuOpen(false);
                        setActiveOverlay(overlayMap[link] || null);
                      }}
                      className="text-sm font-mono tracking-[0.2em] uppercase text-gray-800 hover:text-black hover:underline cursor-pointer text-left"
                    >
                      {label}
                    </button>
                  );
                })}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.header>

        {/* BACKGROUND VIDEO */}
        <AnimatePresence>
          {showVideo && (
            <motion.div
              id="bg-video-container"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.55 }} 
              exit={{ opacity: 0 }}
              transition={{ duration: 1.5 }}
              className="absolute top-0 left-0 w-full h-full pointer-events-none z-0"
            >
              <video
                autoPlay
                loop
                muted
                playsInline
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              >
                <source 
                  src="https://res.cloudinary.com/dsdxaxkiz/video/upload/v1779624998/magnific_use-img-2-as-the-exact-ba_Piu3X0W42C_wnrc8f.mp4" 
                  type="video/mp4" 
                />
              </video>
            </motion.div>
          )}
        </AnimatePresence>

        {/* SECTION 1 INNER LAYOUT (Clean Responsive Showcase) */}
        <div id="section-1-inner" className="flex-1 flex flex-col md:flex-row justify-between items-start px-6 md:px-16 pb-12 mt-12 sm:mt-16 md:mt-20 relative z-10 w-full">
          
          {/* LEFT SIDEBAR CONTENT */}
          <motion.div
            id="hero-left-panel"
            variants={sidebarContainer}
            initial="initial"
            animate="animate"
            className="flex flex-col items-start z-10 w-full md:w-[420px]"
          >
            {/* Section Indicator */}
            <motion.div 
              variants={fadeUp} 
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="flex items-center gap-3 text-xs font-mono mb-6 select-none"
            >
              <span>01</span>
              <div className="w-16 h-[1.5px] bg-black/20" />
            </motion.div>

            {/* Headline */}
            <motion.h2 
              variants={fadeUp} 
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="text-[2.8rem] sm:text-[3.5rem] md:text-[5rem] font-normal tracking-tight leading-[1] text-[#111] mb-6"
            >
              {t.hero.title.split(" ").slice(0, 1).join("")}<br />{t.hero.title.split(" ").slice(1).join(" ")}
            </motion.h2>

            {/* Description */}
            <motion.p 
              variants={fadeUp} 
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="text-[13px] md:text-[14px] text-gray-700 w-full max-w-[280px] leading-[1.6] mb-8"
            >
              {t.hero.description}
            </motion.p>

            {/* CTA Button */}
            <motion.div variants={fadeUp} transition={{ duration: 0.8, ease: "easeOut" }}>
              <button
                id="cta-explore"
                onClick={() => {
                  const target = document.getElementById("explore-section");
                  if (target) target.scrollIntoView({ behavior: "smooth" });
                }}
                className="relative overflow-hidden cursor-pointer bg-[#1a1a1a] px-6 py-3.5 border border-[#1a1a1a] rounded-md shadow-sm transition-all duration-300 hover:-translate-y-[0.5px] hover:shadow-[3px_3px_0px_rgba(17,17,17,0.5)] active:translate-y-0 active:shadow-sm flex items-center justify-between gap-4 group w-fit select-none font-sans"
              >
                <div className="absolute inset-0 bg-[#fcfcfc] -translate-x-[101%] group-hover:translate-x-0 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] z-0" />
                <span className="text-[14px] md:text-[15px] font-medium text-white group-hover:text-[#111] transition-colors duration-300 relative z-10 font-bold">
                  {t.hero.exploreBtn}
                </span>
                <div className="flex items-center z-10">
                  <svg 
                    viewBox="0 0 24 24" 
                    fill="none" 
                    stroke="currentColor" 
                    strokeWidth="1.5"
                    className="w-5 h-5 text-white group-hover:text-[#111] transition-all duration-300 group-hover:scale-110 group-hover:-rotate-[12deg] group-hover:-translate-y-1 relative"
                  >
                    <path d="M12 2C12 2 19 7 19 13C19 17.5 15.5 21 12 21C8.5 21 5 17.5 5 13C5 7 12 2 12 2Z" />
                    <path d="M12 5V21" />
                    <path d="M12 11C10 10 8 10 7 11" />
                    <path d="M12 15C14 14 16 14 17 15" />
                  </svg>
                </div>
              </button>
            </motion.div>
          </motion.div>

          {/* RIGHT SIDEBAR */}
          <motion.div
            id="hero-right-panel"
            variants={rightSidebarContainer}
            initial="initial"
            animate="animate"
            className="flex flex-col gap-6 md:gap-8 z-10 justify-center pb-8 md:pb-0 border-t border-gray-200/40 md:border-t-0 pt-6 md:pt-0 w-full md:w-[240px] mt-8 md:mt-24"
          >
            {/* Specimen Info */}
            <motion.div variants={fadeUp} transition={{ duration: 0.8, ease: "easeOut" }} className="space-y-2">
              <h3 className="text-[10px] font-bold font-mono tracking-widest uppercase text-gray-900 flex items-center gap-2">
                <Sparkles size={11} className="text-gray-400 animate-pulse" />
                <span>{t.hero.specimenTitle}</span>
              </h3>
              <p className="text-[12px] text-gray-600 leading-[1.6]">
                {t.hero.specimenEra}
              </p>
            </motion.div>

            {/* Stats */}
            <motion.div variants={fadeUp} transition={{ duration: 0.8, ease: "easeOut" }} className="flex items-center gap-8">
              <div>
                <div className="text-[10px] font-mono tracking-widest uppercase text-gray-500 mb-1">{t.hero.length}</div>
                <div className="text-[13px] font-medium text-gray-900">12.3 m</div>
              </div>
              <div>
                <div className="text-[10px] font-mono tracking-widest uppercase text-gray-500 mb-1">{t.hero.height}</div>
                <div className="text-[13px] font-medium text-gray-900">4.0 m</div>
              </div>
            </motion.div>

            {/* View Details button */}
            <motion.div variants={fadeUp} transition={{ duration: 0.8, ease: "easeOut" }}>
              <button 
                id="view-details-btn"
                onClick={() => setActiveOverlay("detail")}
                className="flex items-center gap-4 group/btn select-none cursor-pointer"
              >
                <div className="w-10 h-10 rounded-full border border-gray-400 flex items-center justify-center transition-all duration-300 group-hover/btn:border-black group-hover/btn:bg-[#111]">
                  <Plus size={16} strokeWidth={1.5} className="text-gray-600 transition-colors duration-300 group-hover/btn:text-white" />
                </div>
                <span className="text-[10px] font-mono uppercase tracking-widest font-bold text-gray-800 transition-colors duration-300 group-hover/btn:text-black">
                  {t.hero.viewDetails}
                </span>
              </button>
            </motion.div>
          </motion.div>
        </div>

        {/* BOTTOM-LEFT "SCROLL TO EXPLORE" (hidden on mobile) */}
        <motion.div
          id="scroll-to-explore"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 1.0 }}
          className="absolute bottom-10 left-[2.5rem] md:left-[4rem] hidden md:flex items-center gap-4 z-10"
        >
          <div className="w-12 h-12 rounded-full border border-gray-300 flex items-center justify-center gap-[4px] bg-white/50 backdrop-blur-xs">
            <div className="w-[1px] h-[12px] bg-gray-600" />
            <div className="w-[1px] h-[12px] bg-gray-600" />
          </div>
          <span className="text-[10px] font-mono tracking-widest uppercase text-gray-500 font-semibold select-none">
            {t.hero.scrollToExplore}
          </span>
        </motion.div>
      </section>

      {/* SECTION 2: "EXPLORE OUR WORLD" */}
      <section 
        id="explore-section" 
        className="relative w-full min-h-[75vh] md:min-h-screen bg-[#fcfcfc] flex flex-col items-center pt-24 md:pt-32 pb-0 z-20"
      >
        {/* SECTION LABEL */}
        <div className="text-[10px] md:text-[11px] font-mono tracking-[0.2em] mb-12 select-none">
          <span className="text-gray-500">{t.explore.sectionNum} </span>
          <span className="text-gray-900 font-bold uppercase">{t.explore.title}</span>
        </div>

        {/* MAIN HEADING */}
        <motion.h2
          id="explore-heading"
          whileInView={{ y: 0, opacity: 1 }}
          initial={{ y: 40, opacity: 0 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-[2.2rem] md:text-[3.5rem] lg:text-[4.2rem] leading-[1.1] font-medium tracking-tight text-[#111] max-w-[1000px] text-center px-4"
        >
          {t.explore.heading}
        </motion.h2>

        {/* ACTION PILLS */}
        <motion.div 
          variants={pillsContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-3 md:gap-4 mt-12 mb-10 md:mb-24 px-4 max-w-[800px]"
        >
          {/* Pill 1 */}
          <motion.button 
            id="pill-dinosaurs"
            variants={pillItem}
            onClick={() => {
              setActiveChapter(0);
              const target = document.getElementById("ancient-collection-section");
              if (target) target.scrollIntoView({ behavior: "smooth" });
            }}
            className="rounded-full border border-gray-300 px-5 py-2.5 text-[11px] font-medium uppercase tracking-wider bg-white/50 backdrop-blur-sm text-gray-800 transition-all duration-300 hover:border-black hover:bg-black hover:text-white flex items-center gap-2 cursor-pointer select-none"
          >
            <Bone size={14} strokeWidth={2} />
            <span>{t.explore.pills.dinosaurs}</span>
          </motion.button>

          {/* Pill 2 */}
          <motion.button 
            id="pill-ancient-life"
            variants={pillItem}
            onClick={() => {
              setActiveChapter(1);
              const target = document.getElementById("ancient-collection-section");
              if (target) target.scrollIntoView({ behavior: "smooth" });
            }}
            className="rounded-full border border-gray-300 px-5 py-2.5 text-[11px] font-medium uppercase tracking-wider bg-white/50 backdrop-blur-sm text-gray-800 transition-all duration-300 hover:border-black hover:bg-black hover:text-white flex items-center gap-2 cursor-pointer select-none"
          >
            <Dna size={14} strokeWidth={2} />
            <span>{t.explore.pills.ancientLife}</span>
          </motion.button>

          {/* Pill 3 */}
          <motion.button 
            id="pill-minerals"
            variants={pillItem}
            onClick={() => {
              setActiveOverlay("minerals");
            }}
            className="rounded-full border border-gray-300 px-5 py-2.5 text-[11px] font-medium uppercase tracking-wider bg-white/50 backdrop-blur-sm text-gray-800 transition-all duration-300 hover:border-black hover:bg-black hover:text-white flex items-center gap-2 cursor-pointer select-none"
          >
            <Gem size={14} strokeWidth={2} />
            <span>{t.explore.pills.minerals}</span>
          </motion.button>

          {/* Pill 4 */}
          <motion.button 
            id="pill-fossils"
            variants={pillItem}
            onClick={() => {
              setActiveChapter(3);
              const target = document.getElementById("ancient-collection-section");
              if (target) target.scrollIntoView({ behavior: "smooth" });
            }}
            className="rounded-full border border-gray-300 px-5 py-2.5 text-[11px] font-medium uppercase tracking-wider bg-white/50 backdrop-blur-sm text-gray-800 transition-all duration-300 hover:border-black hover:bg-black hover:text-white flex items-center gap-2 cursor-pointer select-none"
          >
            <Leaf size={14} strokeWidth={2} />
            <span>{t.explore.pills.fossils}</span>
          </motion.button>

          {/* Pill 5 */}
          <motion.button 
            id="pill-learn-more"
            variants={pillItem}
            onClick={() => {
              setActiveOverlay("learn");
            }}
            className="rounded-full border border-gray-300 px-5 py-2.5 text-[11px] font-medium uppercase tracking-wider bg-white/50 backdrop-blur-sm text-gray-800 transition-all duration-300 hover:border-black hover:bg-black hover:text-white flex items-center gap-2 cursor-pointer select-none"
          >
            <BookOpen size={14} strokeWidth={2} />
            <span>{t.explore.pills.learnMore}</span>
          </motion.button>
        </motion.div>

        {/* OVERLAP SPACER */}
        <div className="w-full relative min-h-[220px] md:min-h-[450px]" />

        {/* BOTTOM FOOTER TEXT */}
        <div 
          id="explore-footer-text"
          className="absolute bottom-0 left-0 w-full px-8 md:px-16 pb-8 md:pb-12 pointer-events-none hidden md:flex justify-between items-center z-10"
        >
          <span className="text-[10px] font-mono tracking-widest uppercase text-gray-500 font-medium">
            {t.explore.footerTag}
          </span>
          <span className="text-[10px] font-mono tracking-widest uppercase text-gray-500 font-medium">
            {t.explore.footerYear}
          </span>
        </div>
      </section>

      {/* SECTION 3: "ANCIENT COLLECTION" (Dark Section) */}
      <section 
        id="ancient-collection-section" 
        className="relative w-full bg-[#0a0a0a] text-white flex flex-col z-30"
      >
        
        {/* PTERODACTYL IMAGE (Overlapping upward) */}
        <motion.img
          id="pterodactyl-img"
          src="https://res.cloudinary.com/dsdxaxkiz/image/upload/v1779625001/ChatGPT_Image_May_23_2026_12_24_44_PM_1_lv1dne.png"
          alt="Overlapping Pterodactyl fossil model"
          crossOrigin="anonymous"
          referrerPolicy="no-referrer"
          initial={{ y: "-65%", x: "-50%", opacity: 0 }}
          whileInView={{ y: "-78%", x: "-50%", opacity: 1 }}
          viewport={{ once: true, margin: "100px" }}
          transition={{ duration: 1.4, ease: "easeOut" }}
          className="absolute top-0 left-1/2 w-[160vw] md:w-[1100px] pointer-events-none z-0 origin-center"
        />

        {/* HEADING AREA */}
        <div className="px-8 md:px-16 pt-32 md:pt-48 mb-16 z-10 relative flex flex-col xl:flex-row justify-between items-start gap-12 xl:gap-8">
          
          {/* Left -- Main Display Heading with embedded Circle Icons */}
          <h2 id="ancient-heading-left" className="text-[1.8rem] md:text-[3rem] lg:text-[3.8rem] xl:text-[4rem] leading-[1.15] font-normal tracking-tight text-white max-w-[900px]">
            {t.collection.heading.split(" & ").slice(0, 1).join("")}{" "}
            <span className="inline-flex gap-2 md:gap-3 align-middle mx-2 md:mx-4 -translate-y-[4px]">
              {[
                { icon: Bone, id: "wonder-bone" },
                { icon: Dna, id: "wonder-dna" },
                { icon: Leaf, id: "wonder-leaf" }
              ].map(({ icon: Icon, id }) => (
                <div 
                  key={id}
                  id={id}
                  className="w-10 h-10 md:w-14 md:h-14 rounded-full border border-gray-600 bg-black text-gray-400 flex items-center justify-center transition-all duration-300 hover:bg-white hover:text-black hover:border-white select-none"
                >
                  <Icon className="w-4 h-4 md:w-5 md:h-5" />
                </div>
              ))}
            </span>{" "}
            & {t.collection.heading.split(" & ").slice(1).join("")}
          </h2>

          {/* Right -- Tagline + pills */}
          <div id="ancient-tagline-right" className="flex flex-col items-start xl:items-end">
            <h4 className="text-[9px] md:text-[10px] font-mono tracking-widest text-gray-400 uppercase mb-6 leading-relaxed xl:text-right select-none">
              {t.collection.tagline}<br />
              {t.collection.taglineSub}
            </h4>
            
            <div className="flex flex-wrap gap-2 md:gap-3 font-mono">
              {[t.collection.educational, t.collection.authentic, t.collection.inspiring].map((pill, pIdx) => (
                <span 
                  key={pill} 
                  id={`pill-${pIdx}`}
                  className="px-5 py-2 rounded-full border border-gray-600 text-[9px] font-mono tracking-widest uppercase text-gray-300 hover:bg-white hover:text-black hover:border-white transition-all duration-300 cursor-pointer select-none"
                >
                  {pill}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* TWO-COLUMN PANEL */}
        <div id="collection-two-column" className="border-t border-gray-800 flex flex-col md:flex-row relative z-10 w-full">
          
          {/* Left panel (35% width) */}
          <div className="w-full md:w-[35%] border-b md:border-b-0 md:border-r border-gray-800 min-h-[400px] md:min-h-[500px] p-8 md:p-12 flex flex-col justify-between">
            {/* Top */}
            <div className="text-gray-500 text-xl tracking-[0.3em] select-none">***</div>

            {/* Center: Image Display Container */}
            <div id="chapter-img-container" className="relative w-full h-[250px] md:h-[300px]">
              <AnimatePresence mode="wait">
                <SandTransitionImage 
                  key={activeChapter}
                  src={chaptersData[activeChapter].image} 
                  alt={t.collection.chapters[activeChapter]}
                  className="absolute inset-0 w-[80%] h-[80%] m-auto object-contain mix-blend-lighten animate-pulse"
                />
              </AnimatePresence>
            </div>

            {/* Bottom: Animated Counter */}
            <div id="chapter-active-counter" className="flex items-center gap-1.5 text-[10px] font-mono tracking-widest uppercase select-none">
              <div className="h-[12px] overflow-hidden relative w-[20px] inline-block">
                <AnimatePresence mode="popLayout">
                  <motion.div
                    key={activeChapter}
                    initial={{ y: "100%" }}
                    animate={{ y: "0%" }}
                    exit={{ y: "-100%" }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute top-0 left-0 text-[#888] font-bold"
                  >
                    0{activeChapter + 1}
                  </motion.div>
                </AnimatePresence>
              </div>
              <span className="text-[#333]">/</span>
              <span className="text-[#888]">05</span>
            </div>
          </div>

          {/* Right panel (65% width) */}
          <div className="w-full md:w-[65%] flex flex-col justify-between">
            {/* Top Bar */}
            <div className="border-b border-gray-800 p-8 text-[10px] font-mono text-gray-400 tracking-widest flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 select-none">
              <span>{t.explore.footerTag}</span>
              <div className="flex items-center gap-1.5">
                <span>{t.collection.chapter} </span>
                <div className="h-[12px] overflow-hidden relative w-[16px] inline-block">
                  <AnimatePresence mode="popLayout">
                    <motion.span
                      key={activeChapter}
                      initial={{ y: "100%" }}
                      animate={{ y: "0%" }}
                      exit={{ y: "-100%" }}
                      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute top-0 left-0 text-white font-bold"
                    >
                      0{activeChapter + 1}
                    </motion.span>
                  </AnimatePresence>
                </div>
              </div>
            </div>

            {/* Chapter List */}
            <div id="chapter-list-container" className="flex flex-col w-full">
              {t.collection.chapters.map((chapName, idx) => {
                const isActive = idx === activeChapter;
                return (
                  <div
                    key={chapName}
                    id={`chapter-item-${idx}`}
                    onClick={() => setActiveChapter(idx)}
                    className={`border-b border-gray-800/80 py-8 px-8 flex justify-between items-center cursor-pointer transition-colors duration-300 select-none ${
                      isActive ? "text-white bg-white/[0.02]" : "text-[#444] hover:text-[#999]"
                    }`}
                  >
                    <div className="flex items-center gap-6">
                      <span className="text-xs font-mono text-gray-600 sm:block">0{idx + 1}</span>
                      <span className="text-xl md:text-[2rem] font-medium tracking-tight">
                        {chapName}
                      </span>
                    </div>

                    <div className="w-8 h-8 flex items-center justify-center">
                      <AnimatePresence>
                        {isActive && (
                          <motion.div
                            initial={{ opacity: 0, x: -10, y: 10 }}
                            animate={{ opacity: 1, x: 0, y: 0 }}
                            exit={{ opacity: 0, x: 10, y: -10 }}
                            transition={{ duration: 0.3 }}
                          >
                            <ArrowUpRight size={22} strokeWidth={1} className="text-gray-400" />
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* BOTTOM FOOTER */}
        <div id="collection-footer" className="border-t border-gray-800">
          <div className="px-8 py-8 text-[10px] font-mono tracking-widest text-gray-500 uppercase bg-[#0a0a0a] select-none">
            {t.collection.digging}
          </div>
        </div>
      </section>

      {/* VIRTUAL LAB BENCH */}
      <DiscoveryLab t={t.lab} lang={lang} />

      {/* PREMIUM INTERACTIVE OVERLAY MODALS */}
      <AnimatePresence>
        {activeOverlay && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-black/85 backdrop-blur-md z-[100] flex items-center justify-center p-4 md:p-6"
            onClick={() => setActiveOverlay(null)}
          >
            <motion.div
              initial={{ scale: 0.95, y: 15, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.95, y: 15, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 350 }}
              className="bg-[#fcfcfc] text-[#111] max-w-2xl w-full rounded-2xl border border-gray-200 shadow-2xl relative overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header decorations */}
              <div className="h-1 bg-gradient-to-r from-gray-200 via-gray-800 to-gray-200" />
              
              {/* Main Close button */}
              <button
                onClick={() => setActiveOverlay(null)}
                className="absolute top-4 right-4 text-gray-400 hover:text-black transition-colors p-2 rounded-full hover:bg-gray-100 cursor-pointer z-10"
              >
                <X size={20} strokeWidth={1.5} />
              </button>

              <div className="p-6 md:p-10 select-text max-h-[85vh] overflow-y-auto">
                {/* 1. TYRANNOSAURUS REX DETAILS */}
                {activeOverlay === "detail" && (
                  <div>
                    {/* Caption */}
                    <div className="text-[10px] font-mono tracking-widest text-[#888] mb-2 uppercase flex items-center gap-1.5 select-none">
                      <Sparkles size={11} className="text-gray-400 animate-pulse" />
                      <span>NHM Paleontology SPECIMEN NHM-982</span>
                    </div>
                    {/* Title */}
                    <h2 className="text-3xl md:text-4xl font-normal tracking-tight text-gray-900 mb-6 select-none">
                      Tyrannosaurus Rex
                    </h2>
                    
                    {/* Content Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
                      {/* Left: Fossil and Site Data */}
                      <div className="space-y-6">
                        <p className="text-[14px] text-gray-700 leading-relaxed">
                          Often regarded as the ultimate terrestrial predator, <span className="font-semibold text-black">T-Rex</span> possessed powerful binocular vision, high intellect, and an incredibly dense bone structure capable of absorbing massive stresses.
                        </p>
                        
                        <div className="space-y-3.5 border-t border-gray-200 pt-4 text-[13px] select-none">
                          <div className="flex justify-between">
                            <span className="text-gray-500 font-mono text-[11px] uppercase tracking-wider">Classification</span>
                            <span className="font-medium text-gray-900">Theropoda</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-500 font-mono text-[11px] uppercase tracking-wider">Geological Era</span>
                            <span className="font-medium text-gray-900">Late Cretaceous</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-500 font-mono text-[11px] uppercase tracking-wider">Discovery Site</span>
                            <span className="font-medium text-gray-900">Montana, USA</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-500 font-mono text-[11px] uppercase tracking-wider">Completeness</span>
                            <span className="font-medium text-green-700">92% (Excellent)</span>
                          </div>
                        </div>
                      </div>

                      {/* Right: Specimen Stats (Bar visualization) */}
                      <div className="rounded-xl bg-gray-50/80 border border-gray-200/60 p-5 space-y-4 select-none">
                        <h4 className="text-[11px] font-mono tracking-widest uppercase text-gray-600 mb-2">Specimen Analysis</h4>
                        
                        {/* Bite Force */}
                        <div className="space-y-1">
                          <div className="flex justify-between text-[11px] font-mono">
                            <span className="text-gray-500 uppercase tracking-wider">Bite Force</span>
                            <span className="font-bold text-gray-900">12,000 lbs</span>
                          </div>
                          <div className="h-1.5 bg-gray-200 rounded-full overflow-hidden">
                            <motion.div initial={{ width: 0 }} animate={{ width: "95%" }} transition={{ duration: 1, delay: 0.2 }} className="h-full bg-gray-800 rounded-full" />
                          </div>
                        </div>

                        {/* Top Speed */}
                        <div className="space-y-1">
                          <div className="flex justify-between text-[11px] font-mono">
                            <span className="text-gray-500 uppercase tracking-wider">Top Velocity</span>
                            <span className="font-bold text-gray-900">40 km/h</span>
                          </div>
                          <div className="h-1.5 bg-gray-200 rounded-full overflow-hidden">
                            <motion.div initial={{ width: 0 }} animate={{ width: "65%" }} transition={{ duration: 1, delay: 0.3 }} className="h-full bg-gray-800 rounded-full" />
                          </div>
                        </div>

                        {/* Olfactory Sensation */}
                        <div className="space-y-1">
                          <div className="flex justify-between text-[11px] font-mono">
                            <span className="text-gray-500 uppercase tracking-wider">Olfactory Sense</span>
                            <span className="font-bold text-gray-900">Extremely Acute</span>
                          </div>
                          <div className="h-1.5 bg-gray-200 rounded-full overflow-hidden">
                            <motion.div initial={{ width: 0 }} animate={{ width: "100%" }} transition={{ duration: 1, delay: 0.4 }} className="h-full bg-gray-800 rounded-full" />
                          </div>
                        </div>

                        {/* Bone Density */}
                        <div className="space-y-1">
                          <div className="flex justify-between text-[11px] font-mono">
                            <span className="text-gray-500 uppercase tracking-wider">Bone Density</span>
                            <span className="font-bold text-gray-900">Premium Calcified</span>
                          </div>
                          <div className="h-1.5 bg-gray-200 rounded-full overflow-hidden">
                            <motion.div initial={{ width: 0 }} animate={{ width: "88%" }} transition={{ duration: 1, delay: 0.5 }} className="h-full bg-gray-800 rounded-full" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* 2. VISIT INFO MODAL */}
                {activeOverlay === "visit" && (
                  <div>
                    <div className="text-[10px] font-mono tracking-widest text-[#888] mb-2 uppercase flex items-center gap-1.5 select-none">
                      <Compass size={12} className="text-gray-400" />
                      <span>YOUR JOURNEY COMMENCES HERE</span>
                    </div>
                    <h2 className="text-3xl md:text-4xl font-normal tracking-tight text-gray-900 mb-6 select-none">
                      Visit the Museum
                    </h2>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      {/* Left Block */}
                      <div className="space-y-5 text-[14px] text-gray-700 leading-relaxed">
                        <p>
                          Our galleries host millions of historical marvels. General admission is <span className="font-semibold text-black">entirely free</span> to allow everyone to marvel at the earth's story.
                        </p>
                        
                        <div className="space-y-4 border-t border-gray-200 pt-4 select-none">
                          <div className="flex items-start gap-3">
                            <Clock size={16} className="text-gray-400 mt-1" />
                            <div>
                              <div className="font-semibold text-gray-900 text-[13px]">Opening Times</div>
                              <div className="text-[12px] text-gray-500">Open 10:00 - 17:50 daily. Last entry at 17:15.</div>
                            </div>
                          </div>

                          <div className="flex items-start gap-3">
                            <MapPin size={16} className="text-gray-400 mt-1" />
                            <div>
                              <div className="font-semibold text-gray-900 text-[13px]">Location</div>
                              <div className="text-[12px] text-gray-500">Cromwell Road, South Kensington, London SW7 5BD</div>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Right Block: Live Status and Ticketing */}
                      <div className="rounded-xl bg-gray-50 border border-gray-200 p-6 flex flex-col justify-between select-none">
                        <div className="space-y-4">
                          <div className="flex items-center gap-2 text-[10px] font-mono text-gray-400 tracking-wider">
                            <span className="w-2 h-2 rounded-full bg-green-500 animate-ping" />
                            <span>LIVE MUSEUM DENSITY</span>
                          </div>
                          
                          <div className="space-y-1">
                            <div className="flex justify-between text-xs font-semibold">
                              <span>Visitor Capacity Status</span>
                              <span className="text-green-700 font-mono">74% - High Discovery Energy</span>
                            </div>
                            <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                              <div className="h-full bg-green-600 rounded-full" style={{ width: "74%" }} />
                            </div>
                          </div>
                          
                          <p className="text-[11px] text-gray-500 leading-relaxed">
                            No tickets are required for general admission, but we recommend booking a precise timed entry slot online during vacations to avoid waiting lines.
                          </p>
                        </div>

                        <button 
                          onClick={() => {
                            alert("Thank you! Timed ticket booking is completely registered in this preview simulation.");
                            setActiveOverlay(null);
                          }}
                          className="mt-6 w-full cursor-pointer bg-black text-white py-3 rounded-lg text-center font-medium hover:bg-gray-800 transition-colors shadow-sm select-none"
                        >
                          Simulate Timed Ticket Book
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {/* 3. EXHIBITIONS MODAL */}
                {activeOverlay === "exhibitions" && (
                  <div>
                    <div className="text-[10px] font-mono tracking-widest text-[#888] mb-2 uppercase flex items-center gap-1.5 select-none">
                      <Calendar size={12} className="text-gray-400" />
                      <span>THE CURRENT CURATION</span>
                    </div>
                    <h2 className="text-3xl md:text-3xl font-normal tracking-tight text-gray-900 mb-6 select-none">
                      Special Exhibitions
                    </h2>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      {[
                        { 
                          title: "Monsters of the Giant Deep", 
                          desc: "A breathtaking encounter with fossilized marine giants - from Plesiosaurs to absolute giant Ichthyosaurs.", 
                          date: "Through Oct 2026", 
                          price: "Free Admission" 
                        },
                        { 
                          title: "Volcanoes & Earthquakes", 
                          desc: "Experience tectonic forces. Walk through dynamic shaking simulators and see molten rock chambers up close.", 
                          date: "Permanent Exhibition", 
                          price: "Free Admission" 
                        },
                        { 
                          title: "Rare Glimpse Gem Vault", 
                          desc: "Accessing the most exclusive vault of pure irradiated crystals, heavy gemstones, and meteorites.", 
                          date: "Through Dec 2026", 
                          price: "£15 Admission Slot" 
                        },
                        { 
                          title: "Wildlife Photographer Award", 
                          desc: "An outstanding exhibition featuring 100 high-fidelity images celebrating contemporary global biodiversity.", 
                          date: "Seasonal Showcase", 
                          price: "£10 Admission Slot" 
                        }
                      ].map((ex) => (
                        <div key={ex.title} className="p-5 rounded-xl bg-gray-50 border border-gray-200/80 flex flex-col justify-between hover:shadow-md transition-shadow">
                          <div>
                            <span className="text-[9px] font-mono tracking-widest text-gray-500 uppercase select-none">{ex.date}</span>
                            <h4 className="text-[15px] font-semibold text-gray-900 mt-1 mb-2 leading-tight">{ex.title}</h4>
                            <p className="text-[12px] text-gray-600 leading-relaxed font-normal">{ex.desc}</p>
                          </div>
                          <div className="border-t border-gray-200/60 mt-4 pt-3 flex justify-between items-center text-[10px] font-mono text-gray-500 uppercase select-none">
                            <span>Access code</span>
                            <span className="font-bold text-gray-900">{ex.price}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* 4. LEARN MODAL (Geological timeline) */}
                {activeOverlay === "learn" && (
                  <div>
                    <div className="text-[10px] font-mono tracking-widest text-[#888] mb-2 uppercase flex items-center gap-1.5 select-none">
                      <Sparkles size={11} className="text-gray-400" />
                      <span>THE CHRONOLOGICAL RECORD</span>
                    </div>
                    <h2 className="text-3xl md:text-3xl font-normal tracking-tight text-gray-900 mb-6 select-none">
                      Earth's Geological Timeline
                    </h2>
                    
                    <div className="relative pl-6 border-l border-gray-200 space-y-6">
                      {[
                        { 
                          period: "Triassic Period (252 - 201 Ma)", 
                          desc: "The recovery of biosphere in the wake of the Permian Extinction. Dawn of early dinosaurs, mammaliaforms, and diverse archosaurs." 
                        },
                        { 
                          period: "Jurassic Period (201 - 145 Ma)", 
                          desc: "Giant sauropods rule the hot, humid tropical globe. Massive expansion of gymnosperms, early true birds start taking to the skies." 
                        },
                        { 
                          period: "Cretaceous Period (145 - 66 Ma)", 
                          desc: "The golden age of tyrannosaurids, ceratopsians, and massive dromaeosaurs. Flowering angiosperms diversify alongside complex pollinator insects." 
                        },
                        { 
                          period: "Cenozoic Era (66 Ma - Present)", 
                          desc: "The KT meteor strike triggers biosphere restructuring. Fast expansion of placental mammals, culminating in modern primates and the Anthropocene." 
                        }
                      ].map((t) => (
                        <div key={t.period} className="relative">
                          {/* Indicator node dot */}
                          <div className="absolute -left-[31px] top-1.5 w-2.5 h-2.5 rounded-full bg-black border-2 border-[#fcfcfc]" />
                          
                          <h4 className="text-[13px] font-bold font-mono uppercase tracking-wider text-gray-900">{t.period}</h4>
                          <p className="text-[12px] text-gray-600 mt-1 leading-relaxed font-normal">{t.desc}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* 5. MINERALS MODAL */}
                {activeOverlay === "minerals" && (
                  <div>
                    <div className="text-[10px] font-mono tracking-widest text-[#888] mb-2 uppercase flex items-center gap-1.5 select-none">
                      <Gem size={12} className="text-gray-400" />
                      <span>CRYSTALLOGRAPHY & EARTH SCIENCE</span>
                    </div>
                    <h2 className="text-3xl md:text-3xl font-normal tracking-tight text-gray-900 mb-6 select-none">
                      The Minerals Vault
                    </h2>
                    
                    <div className="space-y-5">
                      <p className="text-[14px] text-gray-700 leading-relaxed">
                        Crystallized deep beneath tectonic plates under immense geothermal compression, these rare mineral specimens provide deep insights into planetary thermal fluid migration.
                      </p>
                      
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
                        {[
                          { 
                            name: "Siberian Amethyst", 
                            chem: "SiO₂", 
                            scale: "Mohs 7.0", 
                            details: "Crystalline silica irradiated by iron impurities, creating deep royal purple geometry." 
                          },
                          { 
                            name: "Iridescent Pyrite", 
                            chem: "FeS₂", 
                            scale: "Mohs 6.5", 
                            details: "Perfect cubic crystalline grids forming fool's gold surfaces at massive hydrothermal outlets." 
                          },
                          { 
                            name: "Banded Agate", 
                            chem: "SiO2 Chalcedony", 
                            scale: "Mohs 6.8", 
                            details: "Flawlessly concentric silica stripes tracing prehistoric thermal fluid currents." 
                          }
                        ].map((m) => (
                          <div key={m.name} className="p-4 rounded-xl bg-gray-50 border border-gray-200 flex flex-col justify-between">
                            <div>
                              <span className="text-[9px] font-mono text-gray-500 font-bold uppercase tracking-wider select-none">{m.chem}</span>
                              <h4 className="text-sm font-semibold tracking-tight text-gray-900 mt-0.5 mb-1.5">{m.name}</h4>
                              <p className="text-[11px] text-gray-600 leading-relaxed font-normal">{m.details}</p>
                            </div>
                            <div className="border-t border-gray-200/50 mt-3.5 pt-2 flex justify-between items-center text-[10px] font-mono text-gray-400 uppercase select-none">
                              <span>hardness</span>
                              <span className="font-bold text-gray-800">{m.scale}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
