import React from 'react';
import { ArrowDown } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex flex-col justify-center px-6 lg:px-24 relative overflow-hidden bg-grid-white">
      {/* Decorative Blur Orbs */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-500/10 rounded-full blur-[120px] -z-10 animate-pulse" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-500/10 rounded-full blur-[120px] -z-10" />
      
      <div className="max-w-6xl relative z-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold uppercase tracking-widest mb-8 animate-slow-fade">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
          </span>
          Available for new opportunities
        </div>

        <h2 className="text-xl lg:text-3xl font-semibold mb-6 text-zinc-500 tracking-tight">
          Hello, I'm
        </h2>
        
        <h1 className="text-6xl md:text-8xl lg:text-[140px] font-extrabold leading-[0.9] mb-10 text-white tracking-tighter">
          Thisara <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 via-blue-400 to-purple-500">Rajapaksa.</span>
        </h1>
        
        <p className="text-xl md:text-2xl text-zinc-400 font-medium tracking-tight max-w-2xl leading-relaxed mb-12">
          I craft <span className="text-white italic">high-performance</span> digital experiences at the 
          <span className="text-white"> University of Moratuwa</span>.
        </p>
        
        <div className="flex flex-wrap gap-6 items-center">
          <a href="#projects" className="group relative px-10 py-5 bg-white text-black rounded-2xl font-bold transition-all duration-300 hover:scale-105 active:scale-95 shadow-[0_20px_50px_rgba(255,255,255,0.15)] overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-100 to-white opacity-0 group-hover:opacity-100 transition-opacity" />
            <span className="relative">View My Projects</span>
          </a>
          <a href="#contact" className="px-10 py-5 bg-transparent border border-zinc-800 text-white rounded-2xl font-bold hover:bg-white/5 transition-all duration-300 hover:border-zinc-600">
            Get in touch
          </a>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="p-2 rounded-full border border-zinc-800 text-zinc-500">
          <ArrowDown size={20} />
        </div>
      </div>
    </section>
  );
};

export default Hero;
