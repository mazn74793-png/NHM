import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Sparkles, 
  Activity, 
  Plus, 
  ChevronRight, 
  RotateCcw, 
  Award, 
  Printer, 
  Database,
  Radio,
  Sliders,
  CheckCircle,
  HelpCircle,
  X
} from "lucide-react";
import { TranslationDict } from "../data/translations";

// SAFE WEB AUDIO SYNTHESIZER FOR PROFESSIONAL INTERACTIVE BLEEPS
function playChime(type: "success" | "click" | "fail") {
  try {
    const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContext) return;
    const ctx = new AudioContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    
    osc.connect(gain);
    gain.connect(ctx.destination);
    
    if (type === "click") {
      osc.type = "sine";
      osc.frequency.setValueAtTime(600, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(1200, ctx.currentTime + 0.1);
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.1);
      osc.start();
      osc.stop(ctx.currentTime + 0.1);
    } else if (type === "success") {
      osc.type = "triangle";
      osc.frequency.setValueAtTime(523.25, ctx.currentTime); // C5
      osc.frequency.setValueAtTime(659.25, ctx.currentTime + 0.1); // E5
      osc.frequency.setValueAtTime(783.99, ctx.currentTime + 0.2); // G5
      osc.frequency.exponentialRampToValueAtTime(1046.5, ctx.currentTime + 0.3); // C6
      gain.gain.setValueAtTime(0.12, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.45);
      osc.start();
      osc.stop(ctx.currentTime + 0.5);
    } else if (type === "fail") {
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(220, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(110, ctx.currentTime + 0.25);
      gain.gain.setValueAtTime(0.1, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.25);
      osc.start();
      osc.stop(ctx.currentTime + 0.25);
    }
  } catch (e) {
    // Graceful fallback if audio is blocked or unsupported
  }
}

interface DiscoveryLabProps {
  t: TranslationDict["lab"];
  lang: "en" | "ar";
}

export default function DiscoveryLab({ t, lang }: DiscoveryLabProps) {
  // Specimen selection states
  const [selectedKey, setSelectedKey] = useState<"trex" | "trilobite" | "mammoth">("trex");
  const [xRayLevel, setXRayLevel] = useState<number>(30); // 0 - 100 slider
  const [frequency, setFrequency] = useState<number>(440); // 100 - 1000 slider
  const [activeHotspot, setActiveHotspot] = useState<number | null>(null);

  // Quiz States
  const [candidateName, setCandidateName] = useState("");
  const [quizStarted, setQuizStarted] = useState(false);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);
  const [showExplanation, setShowExplanation] = useState(false);

  const specimenData = {
    trex: {
      image: "https://res.cloudinary.com/dsdxaxkiz/image/upload/v1779624247/01_udnber.png",
      color: "from-amber-500/20 to-orange-600/30",
      accent: "#f59e0b",
      hotspotCoords: [
        { top: "30%", left: "45%" },
        { top: "60%", left: "62%" },
        { top: "25%", left: "30%" }
      ]
    },
    trilobite: {
      image: "https://res.cloudinary.com/dsdxaxkiz/image/upload/v1779624374/02_pmvxxl.png",
      color: "from-cyan-500/20 to-emerald-600/30",
      accent: "#06b6d4",
      hotspotCoords: [
        { top: "42%", left: "38%" },
        { top: "68%", left: "54%" },
        { top: "28%", left: "48%" }
      ]
    },
    mammoth: {
      image: "https://res.cloudinary.com/dsdxaxkiz/image/upload/v1779624251/05_kz1tyu.png",
      color: "from-teal-500/20 to-blue-600/30",
      accent: "#0d9488",
      hotspotCoords: [
        { top: "55%", left: "35%" },
        { top: "35%", left: "68%" },
        { top: "45%", left: "50%" }
      ]
    }
  };

  const activeSpecimen = specimenData[selectedKey];
  const activeSpecimenMeta = t.specimens[selectedKey];

  const handleOptionClick = (idx: number) => {
    if (showExplanation) return;
    playChime("click");
    setSelectedOption(idx);
  };

  const handleAnswerSubmit = () => {
    if (selectedOption === null) return;
    const isCorrect = selectedOption === t.questions[currentQuestionIndex].answer;
    
    if (isCorrect) {
      setScore((prev) => prev + 1);
      playChime("success");
    } else {
      playChime("fail");
    }
    setShowExplanation(true);
  };

  const handleNextQuestion = () => {
    setSelectedOption(null);
    setShowExplanation(false);
    playChime("click");
    if (currentQuestionIndex + 1 < t.questions.length) {
      setCurrentQuestionIndex((prev) => prev + 1);
    } else {
      setQuizFinished(true);
    }
  };

  const resetQuiz = () => {
    playChime("click");
    setQuizStarted(false);
    setCurrentQuestionIndex(0);
    setSelectedOption(null);
    setScore(0);
    setQuizFinished(false);
    setShowExplanation(false);
    setCandidateName("");
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-6 md:px-16 py-12 md:py-24 border-t border-gray-200 bg-white relative z-20">
      
      {/* SECTION HEADER */}
      <div className="text-center mb-16 max-w-2xl mx-auto">
        <div id="lab-section-badge" className="inline-flex items-center gap-2 px-3 py-1 bg-gray-100 rounded-full text-[10px] md:text-[11px] font-mono tracking-widest text-[#111] uppercase mb-4 shadow-xs select-none">
          <Activity size={12} className="text-gray-800 animate-pulse" />
          <span>[ 03 ] VIRTUAL DISCOVERY BENCH</span>
        </div>
        <h2 className="text-3xl md:text-5xl font-normal tracking-tight text-gray-900 mb-4 font-sans leading-tight">
          {t.title}
        </h2>
        <p className="text-sm md:text-[15px] text-gray-600 leading-relaxed font-normal">
          {t.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 items-start">
        
        {/* LEFT COLUMN: INTERACTIVE IMAGING DEVICE (7 cols) */}
        <div className="lg:col-span-7 flex flex-col space-y-6">
          <div className="border border-gray-200 rounded-2xl bg-gray-50/50 p-4 md:p-8 relative overflow-hidden shadow-xs flex flex-col justify-between min-h-[420px] md:min-h-[580px] select-none">
            
            {/* Specimen selection tabs */}
            <div className={`flex flex-wrap gap-2 mb-6 z-10 ${lang === 'ar' ? 'flex-row-reverse' : 'flex-row'}`}>
              {(["trex", "trilobite", "mammoth"] as const).map((key) => (
                <button
                  key={key}
                  disabled={quizStarted && !quizFinished}
                  onClick={() => {
                    playChime("click");
                    setSelectedKey(key);
                    setActiveHotspot(null);
                  }}
                  className={`px-4 py-2.5 rounded-lg text-xs font-mono font-bold uppercase tracking-wider transition-all duration-300 flex items-center gap-1.5 cursor-pointer border ${
                    selectedKey === key 
                      ? "bg-black text-white border-black shadow" 
                      : "bg-white text-gray-600 border-gray-200 hover:border-gray-900 hover:text-black"
                  } ${(quizStarted && !quizFinished) && "opacity-50 cursor-not-allowed"}`}
                >
                  <Database size={12} />
                  <span>{t.specimens[key].name.split(" ")[0]}</span>
                </button>
              ))}
            </div>

            {/* Specimen Description */}
            <div className={`mb-4 border-b border-gray-200/60 pb-3.5 z-10 ${lang === 'ar' ? 'text-right' : 'text-left'}`}>
              <h3 className="text-lg font-semibold text-gray-900 leading-tight">
                {activeSpecimenMeta.name}
              </h3>
              <p className="text-xs text-gray-500 mt-1.5 leading-relaxed font-normal">
                {activeSpecimenMeta.desc}
              </p>
            </div>

            {/* Scanner Area with Custom Radiography Filters */}
            <div className="flex-1 flex items-center justify-center relative bg-black rounded-xl p-6 min-h-[250px] shadow-inner mb-6 overflow-hidden group">
              {/* Animated grid background */}
              <div className="absolute inset-0 bg-[radial-gradient(#111827_1.5px,transparent_1.5px)] [background-size:24px_24px] opacity-35" />
              
              {/* Radar scanner line sweep animation */}
              <div className="absolute top-0 left-0 w-full h-[1.5px] bg-[#22c55e] opacity-40 shadow-[0_0_15px_#22c55e] animate-[bounce_8s_infinite_linear] pointer-events-none" />

              {/* Holographic glowing metadata tag inside analyzer */}
              <div className={`absolute top-3 ${lang === 'ar' ? 'right-4' : 'left-4'} flex items-center gap-1 text-[8px] font-mono tracking-widest text-[#22c55e] uppercase z-10 bg-black/40 backdrop-blur-xs px-2 py-0.5 rounded border border-emerald-500/30`}>
                <Radio size={8} className="animate-pulse" />
                <span>FREQ: {frequency} kHz | DEP: {xRayLevel}%</span>
              </div>

              {/* Dynamic Image with Computed X-Ray Radiography shaders */}
              <motion.div
                key={selectedKey}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6 }}
                className="relative w-[75%] h-auto max-h-[280px] md:max-h-[380px] flex items-center justify-center"
              >
                {/* Underlay glow based on controls */}
                <div 
                  className="absolute inset-0 bg-radial from-emerald-500/15 via-transparent to-transparent rounded-full filter blur-xl transition-all duration-300"
                  style={{ 
                    transform: `scale(${1 + xRayLevel / 180})`,
                    opacity: xRayLevel / 100 
                  }}
                />

                <img
                  src={activeSpecimen.image}
                  alt={activeSpecimenMeta.name}
                  crossOrigin="anonymous"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto object-contain transition-all duration-300 filter drop-shadow-[0_15px_30px_rgba(0,0,0,0.4)]"
                  style={{
                    filter: `
                      brightness(${1 + (xRayLevel - 30) / 100}) 
                      contrast(${1 + xRayLevel / 120}) 
                      hue-rotate(${frequency / 2.5}deg)
                      saturate(${frequency > 500 ? 1.5 : 0.6})
                    `
                  }}
                />

                {/* Hotspot triggers floating on the scanning matrix */}
                {activeSpecimen.hotspotCoords.map((coord, hIdx) => {
                  const isHotspotActive = activeHotspot === hIdx;
                  return (
                    <button
                      key={hIdx}
                      style={{ top: coord.top, left: coord.left }}
                      onClick={() => {
                        playChime("click");
                        setActiveHotspot(isHotspotActive ? null : hIdx);
                      }}
                      className="absolute w-5 h-5 md:w-6.5 md:h-6.5 rounded-full flex items-center justify-center transition-all duration-300 z-20 cursor-pointer group shadow"
                    >
                      {/* Interactive radiating ripples */}
                      <span className="absolute inset-0 rounded-full bg-emerald-500/40 animate-ping" />
                      <span className={`absolute inset-0 rounded-full transition-colors duration-300 ${
                        isHotspotActive ? "bg-emerald-500" : "bg-black/60 border border-emerald-400/80 group-hover:bg-emerald-600"
                      }`} />
                      <span className="relative text-[9px] md:text-[10px] font-bold text-white font-mono">
                        {hIdx + 1}
                      </span>
                    </button>
                  );
                })}
              </motion.div>
            </div>

            {/* Slider controls block */}
            <div className="space-y-4 border-t border-gray-200/60 pt-5">
              <div className="flex items-center gap-2 text-xs font-mono text-gray-500 font-semibold uppercase tracking-wider mb-2">
                <Sliders size={13} />
                <span>{t.analyzerControls}</span>
              </div>
              
              {/* Density slider */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-gray-500">{t.scanDepth}</span>
                  <span className="font-bold text-gray-900">{xRayLevel}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={xRayLevel}
                  onChange={(e) => setXRayLevel(Number(e.target.value))}
                  className="w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-black transition-all hover:bg-gray-300"
                />
              </div>

              {/* Frequency slider */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-gray-500">{t.scanFrequency}</span>
                  <span className="font-bold text-gray-900">{frequency} kHz</span>
                </div>
                <input
                  type="range"
                  min="100"
                  max="1000"
                  value={frequency}
                  onChange={(e) => setFrequency(Number(e.target.value))}
                  className="w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-black transition-all hover:bg-gray-300"
                />
              </div>
            </div>

          </div>

          {/* ACTIVE HOTSPOT DETAILS CONTAINER */}
          <AnimatePresence mode="wait">
            {activeHotspot !== null ? (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="p-5 rounded-xl border border-emerald-500/20 bg-emerald-50/20 text-emerald-950 flex gap-4 items-start relative overflow-hidden"
              >
                {/* Cybernetic side accent */}
                <div className="absolute top-0 bottom-0 left-0 w-1 bg-emerald-500" />
                
                <div className="w-7 h-7 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-xs font-mono font-bold text-emerald-700 shrink-0 select-none">
                  {activeHotspot + 1}
                </div>
                <div className="space-y-1">
                  <h4 className="text-[11px] font-mono font-bold uppercase tracking-widest text-emerald-800">
                    {t.hotspotsTitle}
                  </h4>
                  <p className="text-[13px] leading-relaxed font-normal text-emerald-900">
                    {activeSpecimenMeta.hotspots[activeHotspot]}
                  </p>
                </div>

                <button
                  onClick={() => setActiveHotspot(null)}
                  className="absolute top-3 right-3 text-emerald-600 hover:text-emerald-900 hover:bg-emerald-100/30 transition-colors rounded p-1 cursor-pointer"
                >
                  <X size={14} />
                </button>
              </motion.div>
            ) : (
              <div className="p-5 rounded-xl border border-dashed border-gray-200 text-center text-xs text-gray-400 select-none font-mono">
                [ CLICK ANY RADIAL BEACON NODE ON THE SCANNER TO DECODE MORPHOLOGY ]
              </div>
            )}
          </AnimatePresence>

        </div>

        {/* RIGHT COLUMN: CURATOR CERTIFICATION QUIZ (5 cols) */}
        <div className="lg:col-span-5 flex flex-col">
          <div className="border border-gray-200 rounded-2xl bg-white p-6 md:p-8 shadow-md flex flex-col justify-between min-h-[420px] md:min-h-[580px] relative overflow-hidden">
            
            {/* Header backdrop gradient ribbon */}
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-teal-500 via-gray-900 to-amber-500" />
            
            <div className={`mt-2 ${lang === 'ar' ? 'text-right' : 'text-left'}`}>
              <div className="flex items-center gap-2 mb-2 select-none">
                <Award className="text-amber-500 shrink-0" size={20} />
                <h3 className="text-sm font-mono uppercase tracking-widest text-amber-600 font-bold">
                  {t.quizTitle}
                </h3>
              </div>
              <p className="text-[12px] text-gray-500 leading-relaxed font-normal mb-6">
                {t.quizIntro}
              </p>
            </div>

            {/* MAIN INTERACTIVE STEPS BLOCK */}
            <div className="flex-1 flex flex-col justify-center">
              <AnimatePresence mode="wait">
                
                {/* STEP 1: Candidate Sign-In */}
                {!quizStarted && (
                  <motion.div
                    key="step-signin"
                    initial={{ opacity: 0, x: -15 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 15 }}
                    className="space-y-5"
                  >
                    <div className="space-y-2">
                      <label className="block text-xs font-mono text-gray-600 uppercase tracking-widest font-bold">
                        {t.enterName}
                      </label>
                      <input
                        type="text"
                        value={candidateName}
                        onChange={(e) => setCandidateName(e.target.value)}
                        placeholder={t.namePlaceholder}
                        dir={lang === 'ar' ? 'rtl' : 'ltr'}
                        className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-black font-sans shadow-inner transition-all bg-gray-50/50"
                      />
                    </div>

                    <button
                      disabled={!candidateName.trim()}
                      onClick={() => {
                        playChime("click");
                        setQuizStarted(true);
                      }}
                      className={`w-full py-3.5 px-6 rounded-lg font-medium text-xs font-mono uppercase tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer ${
                        candidateName.trim()
                          ? "bg-black text-white hover:bg-gray-800 hover:shadow"
                          : "bg-gray-100 text-gray-400 cursor-not-allowed border-gray-200"
                      }`}
                    >
                      <span>{t.startQuiz}</span>
                      <ChevronRight size={14} className={lang === 'ar' ? "rotate-180" : ""} />
                    </button>
                  </motion.div>
                )}

                {/* STEP 2: Active Question Sequence */}
                {quizStarted && !quizFinished && (
                  <motion.div
                    key="step-active-q"
                    initial={{ opacity: 0, x: -15 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 15 }}
                    className="space-y-5"
                  >
                    {/* Header: Progress indicator */}
                    <div className="flex justify-between items-center text-xs font-mono text-gray-400 select-none pb-2 border-b border-gray-100">
                      <span>
                        {t.question} {currentQuestionIndex + 1} / {t.questions.length}
                      </span>
                      <span>Score: {score}</span>
                    </div>

                    {/* Question Headline */}
                    <h4 className={`text-[13px] md:text-[14px] font-semibold text-gray-900 leading-relaxed ${lang === 'ar' ? 'text-right' : 'text-left'}`}>
                      {t.questions[currentQuestionIndex].q}
                    </h4>

                    {/* Options Grid */}
                    <div className="space-y-2.5">
                      {t.questions[currentQuestionIndex].options.map((opt, oIdx) => {
                        const isSelected = selectedOption === oIdx;
                        const isCorrectAnswer = oIdx === t.questions[currentQuestionIndex].answer;
                        let optStyle = "border-gray-200 bg-gray-50/40 hover:border-gray-500 hover:bg-gray-50";
                        
                        if (isSelected) {
                          optStyle = "bg-black text-white border-black";
                        }
                        
                        if (showExplanation) {
                          if (isCorrectAnswer) {
                            optStyle = "bg-emerald-500 text-white border-emerald-600";
                          } else if (isSelected) {
                            optStyle = "bg-rose-500 text-white border-rose-600";
                          } else {
                            optStyle = "opacity-40 border-gray-100";
                          }
                        }

                        return (
                          <button
                            key={oIdx}
                            disabled={showExplanation}
                            onClick={() => handleOptionClick(oIdx)}
                            dir={lang === 'ar' ? 'rtl' : 'ltr'}
                            className={`w-full p-3 text-left rounded-lg text-xs md:text-sm font-sans transition-all flex items-center justify-between border cursor-pointer ${optStyle}`}
                          >
                            <span className="font-medium">{opt}</span>
                            {showExplanation && isCorrectAnswer && (
                              <CheckCircle size={15} className="shrink-0 text-white" />
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {/* Explanation Reveal */}
                    <AnimatePresence>
                      {showExplanation && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          className={`p-3.5 rounded-lg text-[11px] md:text-[12px] leading-relaxed bg-amber-50/50 border border-amber-200/50 text-amber-900 font-sans ${lang === 'ar' ? 'text-right' : 'text-left'}`}
                        >
                          <HelpCircle size={12} className="inline-block mx-1 shrink-0 -translate-y-[1px]" />
                          <span className="font-normal">{t.questions[currentQuestionIndex].explanation}</span>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Submit / Action sequence button */}
                    {!showExplanation ? (
                      <button
                        disabled={selectedOption === null}
                        onClick={handleAnswerSubmit}
                        className={`w-full py-3 px-6 rounded-lg font-medium text-xs font-mono uppercase tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer ${
                          selectedOption !== null
                            ? "bg-black text-white hover:bg-gray-800"
                            : "bg-gray-100 text-gray-400 cursor-not-allowed border-gray-200"
                        }`}
                      >
                        {t.next.split(" & ")[0]}
                      </button>
                    ) : (
                      <button
                        onClick={handleNextQuestion}
                        className="w-full py-3 px-6 rounded-lg bg-black text-white hover:bg-gray-800 font-medium text-xs font-mono uppercase tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer"
                      >
                        {t.next}
                      </button>
                    )}

                  </motion.div>
                )}

                {/* STEP 3: Quiz Complete / Generated Graduation Certificate! */}
                {quizFinished && (
                  <motion.div
                    key="step-complete"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-6"
                  >
                    
                    {/* Classic Parchment Certificate Frame */}
                    <div 
                      id="museum-certificate-card"
                      className="border-4 double border-double border-amber-800 rounded-xl bg-[#fffef9] p-5 relative overflow-hidden shadow-md text-center max-w-sm mx-auto"
                    >
                      {/* Filigree decorative corners */}
                      <div className="absolute top-2 left-2 text-[10px] text-amber-800/40 font-serif">✥</div>
                      <div className="absolute top-2 right-2 text-[10px] text-amber-800/40 font-serif">✥</div>
                      <div className="absolute bottom-2 left-2 text-[10px] text-amber-800/40 font-serif">✥</div>
                      <div className="absolute bottom-2 right-2 text-[10px] text-amber-800/40 font-serif">✥</div>

                      {/* Header signature seal */}
                      <div className="text-[9px] font-serif uppercase tracking-widest text-amber-800 mb-1 select-none font-bold">
                        NATIONAL HISTORY MUSEUM
                      </div>
                      <div className="w-16 h-[1.5px] bg-amber-800/30 mx-auto mb-4" />

                      <Award className="text-amber-600 mx-auto mb-3" size={32} strokeWidth={1} />

                      <h4 className="text-[12px] font-mono tracking-widest text-[#555] uppercase select-none mb-1.5">
                        {t.congrats}
                      </h4>

                      {/* Candidate Name Custom Rendering */}
                      <div className="text-lg font-serif italic text-gray-900 border-b border-gray-200 pb-1.5 max-w-[200px] mx-auto mb-3 font-semibold leading-tight">
                        {candidateName}
                      </div>

                      <p className="text-[10px] text-gray-600 leading-relaxed font-serif max-w-[280px] mx-auto mb-4">
                        {t.certText}
                      </p>

                      {/* Stamp Seal Layout */}
                      <div className="flex justify-between items-center text-[8px] font-mono text-[#888] px-2 select-none border-t border-gray-100 pt-3">
                        <div className="text-left font-serif">
                          <div>Dr. Richard Owen</div>
                          <div className="text-[7px]">CHIEF CURATOR</div>
                        </div>
                        <div className="w-10 h-10 rounded-full border-2 border-[#16a34a] text-[#16a34a] uppercase font-bold text-[6px] flex items-center justify-center -rotate-[15deg] select-none scale-90">
                          {t.certBadge.split(" ").join("\n")}
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <button
                        onClick={() => {
                          playChime("click");
                          window.print();
                        }}
                        className="flex-1 py-3 px-4 rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 text-xs font-mono font-bold uppercase tracking-wider transition-colors cursor-pointer flex items-center justify-center gap-1.5"
                      >
                        <Printer size={13} />
                        <span>{t.printSimulation}</span>
                      </button>

                      <button
                        onClick={resetQuiz}
                        className="py-3 px-4 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-mono font-bold uppercase tracking-wider transition-colors cursor-pointer flex items-center justify-center"
                      >
                        <RotateCcw size={13} />
                      </button>
                    </div>

                  </motion.div>
                )}

              </AnimatePresence>
            </div>

          </div>
        </div>

      </div>

    </div>
  );
}
