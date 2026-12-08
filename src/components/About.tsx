import { useEffects } from './EffectsContext';

export default function About() {
  const { effectsEnabled } = useEffects();

  return (
    <div className="w-full min-h-screen bg-[#050505] text-white font-mono crt-text relative">
      <div className="max-w-3xl mx-auto px-[10%] md:px-0 pt-[100px] pb-32 space-y-20">
        
        {/* Header */}
        <header className="border-b-2 border-red-600 pb-2 mb-12 relative">
          <h1 className={`text-4xl md:text-5xl font-bold tracking-tighter uppercase text-red-600`}>
            About_Me
          </h1>
        </header>

        {/* 1. Overview */}
        <section id="overview" className="relative group">
          <div className="flex items-center gap-4 mb-6">
            <h2 className="text-xl md:text-2xl font-bold text-white bg-red-600 px-3 py-1">
              01 // OVERVIEW
            </h2>
            <div className="flex-1 h-[1px] bg-white/20" />
          </div>

          <div className="p-6 border-2 border-white/20 bg-black/40 backdrop-blur-md relative overflow-hidden group-hover:border-red-500/50 transition-colors">
            <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-red-500" />
            <div className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-red-500" />
            <div className="absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2 border-red-500" />
            <div className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-red-500" />

            <div className="text-base md:text-lg text-white/80 font-light leading-relaxed whitespace-pre-wrap">
              {"Hiii! My name is Emil and love to build stuff, especially robots! I've had a passion for robotics for as long as I can remember, I've partaken in many competitions through the years, from MakeX to FTC to VEX to FRC! I find robots so fascinating and frankly awesome cause they take aspects of electrical, mechanical, and software engineering, and mishmash them together to create an abomination called a robot. I currently am the programming lead for FRC team 7902, Team Captain for Vortex Combat Robotics, and create a ton of personal projects when I'm bored (this is where all my free time goes...). When I'm not making something, I like to play the electric guitar and play video games"}
            </div>
          </div>
        </section>

        {/* 2. Small Gallery */}
        <section id="gallery" className="relative pt-4">
          <div className="flex items-center gap-4 mb-8">
            <h2 className="text-lg md:text-xl font-bold text-white/60 uppercase tracking-widest">
              02 // GALLERY
            </h2>
            <div className="flex-1 h-[1px] bg-white/10" />
          </div>

          <div className="overflow-hidden relative w-full group/gallery">
            <div className="animate-scroll-x flex gap-4 w-max hover:[animation-play-state:paused]">
              {[
                "IMG_0132.JPEG",
                "IMG_0152.JPEG",
                "IMG_0328.JPEG",
                "IMG_0676.JPEG",
                "IMG_0683.JPEG",
                "IMG_0695.JPEG",
                "IMG_0814.JPEG",
                "IMG_0987.JPEG",
                "IMG_0132.JPEG",
                "IMG_0152.JPEG",
                "IMG_0328.JPEG",
                "IMG_0676.JPEG",
                "IMG_0683.JPEG",
                "IMG_0695.JPEG",
                "IMG_0814.JPEG",
                "IMG_0987.JPEG"
              ].map((imgSrc, idx) => (
                <div key={idx} className="w-32 h-32 md:w-48 md:h-48 shrink-0 border-2 border-white/10 bg-white/5 relative group hover:border-red-500 transition-colors flex items-center justify-center overflow-hidden">
                  <div className="absolute top-0 left-0 w-1 h-1 border-t border-l border-white/20 group-hover:border-red-500 z-10" />
                  <div className="absolute bottom-0 right-0 w-1 h-1 border-b border-r border-white/20 group-hover:border-red-500 z-10" />
                  
                  <img 
                    src={`/coolpics/${imgSrc}`} 
                    alt="Gallery"
                    className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity"
                  />

                  {/* Scanline overlay for gallery boxes */}
                  {effectsEnabled && (
                    <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.05)_50%)] bg-[length:100%_2px] opacity-20 z-10" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Accolades */}
        <section id="accolades" className="relative pt-4">
          <div className="flex items-center gap-3 mb-6">
            <h2 className="text-sm font-bold text-white/80 uppercase tracking-widest">
              Accolades
            </h2>
            <div className="flex-1 h-[1px] bg-white/20" />
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              "Hack the Ridge 2025 3rd Place Overall",
              "Hack Club Haven 2026 Game Jam 2nd Place",
              "Carleton Capital Circuit Engineering Innovation Award",
              "Hack the North 2025 attendee",
              "Skills Ontario Electronics 3rd Place",
              "Fryer Math Contest distinction",
              "Wreckage at the Rex 1st Place",
              "FRC Rebuilt McMaster Regional 2nd Place",
              "FRC Worlds Attendee",
              "Attendance to Open Sauce by Hack Club",
              "Hack Club Stasis Certificate of Achievement"
            ].map((accolade, i) => (
              <div key={i} className="p-3 border border-white/20 bg-black/40 text-xs text-white/80 hover:text-white hover:border-white/50 transition-all text-center uppercase tracking-tighter flex items-center justify-center min-h-[60px]">
                {accolade}
              </div>
            ))}
          </div>
        </section>

      </div>

      {effectsEnabled && (
        <div className="fixed inset-0 pointer-events-none bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.02)_50%)] bg-[length:100%_4px] z-[-1]" />
      )}
    </div>
  );
}
