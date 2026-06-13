
import { motion } from "motion/react"


export default function VaultHeroLayout() {
  // Mock artwork data for the interactive display stack
  const mockArtworks = [
    { id: 1, url: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=600&auto=format&fit=crop", rotation: "-rotate-6", hoverX: -40 },
    { id: 2, url: "https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?q=80&w=600&auto=format&fit=crop", rotation: "rotate-3", hoverX: 40 },
    { id: 3, url: "https://images.unsplash.com/photo-1617791160505-6f006e121980?q=80&w=600&auto=format&fit=crop", rotation: "rotate-0", hoverX: 0 },
  ];

  // Smooth, deliberate cinematic transition config
  const heavyTransition = { duration: 1, ease: [0.4, 0, 0.2, 1] };

  return (
    <section className="hero min-h-screen bg-[#0B0C10] relative overflow-hidden select-none px-4 md:px-12 lg:px-24">
      
      {/* 1. Ambient Lighting Layers */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(102,252,241,0.08)_0%,transparent_50%)] pointer-events-none" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#1F2833] to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#1F2833] to-transparent" />

      {/* 2. Layout Structure using DaisyUI hero-content */}
      <div className="hero-content w-full max-w-7xl flex-col lg:flex-row gap-12 lg:gap-8 justify-between items-center z-10 py-20 lg:py-0">
        
        {/* --- LEFT SIDE: Core Brand Messaging (60% Width on large screens) --- */}
        <div className="w-full lg:max-w-[55%] text-left space-y-8 flex flex-col items-start">
          
          {/* Status Badge */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#1F2833]/40 border border-[#66FCF1]/20 backdrop-blur-sm"
          >
            <span className="w-2 h-2 rounded-full bg-[#66FCF1] animate-pulse" />
            <span className="text-[10px] uppercase tracking-[0.3em] text-[#C5C6C7] font-medium">
              System Live // Secure Encryption
            </span>
          </motion.div>

          {/* Main Cinematic Heading */}
          <div className="space-y-3">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...heavyTransition, delay: 0.1 }}
              className="text-4xl sm:text-6xl md:text-7xl font-black text-white tracking-tight uppercase leading-none font-sans"
            >
              Unlock the <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-[#C5C6C7] to-[#1F2833]">
                Artistic Crypt
              </span>
            </motion.h1>
          </div>

          {/* Platform Subtitle */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2, delay: 0.4 }}
            className="max-w-xl text-sm md:text-base text-[#C5C6C7]/70 font-light tracking-wide leading-relaxed"
          >
            Welcome to VAULT. A highly curated, uncompromising sanctuary designed for digital creators to preserve their legacy, and connoisseurs to acquire greatness.
          </motion.p>

          {/* CTA Group with DaisyUI Base Classes */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...heavyTransition, delay: 0.6 }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto pt-2"
          >
            <button className="btn rounded-none bg-[#66FCF1] hover:bg-[#52ded4] text-[#0B0C10] border-none px-10 font-bold tracking-widest text-xs uppercase transition-transform duration-300 active:scale-95">
              Enter The Vault
            </button>
            <button className="btn btn-outline rounded-none border-[#1F2833] hover:border-[#C5C6C7] hover:bg-transparent text-white px-10 font-semibold tracking-widest text-xs uppercase transition-colors duration-300">
              Explore Exhibits
            </button>
          </motion.div>
        </div>

        {/* --- RIGHT SIDE: Interactive Interactive Curation (40% Width) --- */}
        <div className="w-full lg:max-w-[40%] flex justify-center items-center relative h-[450px]">
          {/* Using DaisyUI Stack Component to layer art profiles dynamically */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ ...heavyTransition, delay: 0.3 }}
            className="stack w-72 sm:w-80 h-[400px] relative group cursor-pointer"
          >
            {mockArtworks.map((art, idx) => (
              <motion.div
                key={art.id}
                className={`w-full h-full bg-[#1F2833] p-3 border border-[#C5C6C7]/10 shadow-2xl overflow-hidden flex flex-col justify-between ${art.rotation}`}
                whileHover={{ 
                  x: art.hoverX, 
                  y: -20, 
                  rotate: idx === 0 ? -12 : idx === 1 ? 12 : -2,
                  scale: 1.05
                }}
                transition={{ type: "spring", stiffness: 100, damping: 20 }}
              >
                {/* Image Frame Container */}
                <div className="w-full h-[85%] bg-[#0B0C10] relative overflow-hidden">
                  <img 
                    src={art.url} 
                    alt="Vault Curated Artwork" 
                    className="w-full h-full object-cover grayscale-[30%] group-hover:grayscale-0 transition-all duration-500" 
                  />
                  <div className="absolute top-3 right-3 px-2 py-0.5 bg-[#0B0C10]/80 border border-[#66FCF1]/30 backdrop-blur-md text-[8px] tracking-widest text-[#66FCF1]">
                    SECURE ID #{1024 + art.id}
                  </div>
                </div>
                {/* Meta Minimal Signoff */}
                <div className="flex justify-between items-center pt-2 text-[10px] tracking-wider text-[#C5C6C7]/60 font-mono">
                  <span>EXHIBIT_00{art.id}</span>
                  <span className="text-[#66FCF1]/80">● VERIFIED</span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* --- 3. BOTTOM FOOTER: Live Platform Stats Architecture --- */}
      <div className="absolute bottom-0 inset-x-0 w-full border-t border-[#1F2833]/40 bg-[#0B0C10]/80 backdrop-blur-md hidden md:block">
        <div className="max-w-7xl mx-auto px-4 py-2 flex justify-between items-center">
          {/* DaisyUI Stats Layout Container made completely minimal */}
          <div className="stats bg-transparent border-none rounded-none w-full grid-cols-3 gap-8">
            <div className="stat p-2 place-items-center border-none">
              <div className="stat-title text-[9px] uppercase tracking-[0.2em] text-[#C5C6C7]/50">Vaulted Archives</div>
              <div className="stat-value text-base font-bold text-white tracking-wider font-mono">24,891 <span className="text-xs text-[#66FCF1]">PCS</span></div>
            </div>
            <div className="stat p-2 place-items-center border-x border-[#1F2833]/40">
              <div className="stat-title text-[9px] uppercase tracking-[0.2em] text-[#C5C6C7]/50">Active Safehouses</div>
              <div className="stat-value text-base font-bold text-white tracking-wider font-mono">1,402 <span className="text-xs text-[#66FCF1]">ARTISTS</span></div>
            </div>
            <div className="stat p-2 place-items-center border-none">
              <div className="stat-title text-[9px] uppercase tracking-[0.2em] text-[#C5C6C7]/50">Locked Curation Vol</div>
              <div className="stat-value text-base font-bold text-white tracking-wider font-mono">948.42 <span className="text-xs text-neutral">ETH</span></div>
            </div>
          </div>
        </div>
      </div>

      {/* Ambient Scroll Hint (Mobile Indicator) */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 block md:hidden">
        <div className="w-[1px] h-6 bg-[#66FCF1]/40 animate-bounce mx-auto" />
      </div>

    </section>
  );
}