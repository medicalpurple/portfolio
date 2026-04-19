import React from 'react';
import { Mail, Github, Linkedin, MapPin, ArrowRight } from 'lucide-react';

const Contact = () => {
  return (
    <footer id="contact" className="pt-40 pb-20 px-6 lg:px-24 bg-black border-t border-white/5 relative overflow-hidden">
      {/* Dramatic Background Element */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[1px] bg-gradient-to-r from-transparent via-blue-500 to-transparent opacity-50" />
      <div className="absolute top-[-20%] left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-blue-500/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-20 mb-32">
          <div>
            <h3 className="text-sm font-bold text-blue-500 uppercase tracking-[0.3em] mb-8">Get in touch</h3>
            <h2 className="text-6xl md:text-8xl font-bold text-white tracking-tighter mb-10">
              Let's create <br/>
              <span className="text-zinc-600 italic">something </span> 
              great.
            </h2>
            <p className="text-zinc-400 text-xl font-medium leading-relaxed max-w-md mb-12">
              Currently seeking new opportunities and interesting projects to collaborate on.
            </p>
            
            <a 
              href="mailto:hello@thisara.dev" 
              className="group inline-flex items-center gap-4 text-2xl md:text-3xl font-bold text-white hover:text-blue-500 transition-colors"
            >
              hello@thisara.dev
              <ArrowRight className="group-hover:translate-x-2 transition-transform" size={32} />
            </a>
          </div>
          
          <div className="flex flex-col gap-10 lg:items-end justify-center">
            <div className="grid grid-cols-2 gap-4 w-full max-w-md">
              <a 
                href="#" 
                className="p-8 bg-zinc-900/40 border border-white/5 rounded-[2rem] hover:bg-zinc-800/60 hover:border-white/10 transition-all group"
              >
                <Github className="text-zinc-500 group-hover:text-white mb-4" size={32} />
                <p className="text-white font-bold">GitHub</p>
                <p className="text-zinc-500 text-sm">@thisara</p>
              </a>
              <a 
                href="#" 
                className="p-8 bg-zinc-900/40 border border-white/5 rounded-[2rem] hover:bg-zinc-800/60 hover:border-white/10 transition-all group"
              >
                <Linkedin className="text-zinc-500 group-hover:text-[#0A66C2] mb-4" size={32} />
                <p className="text-white font-bold">LinkedIn</p>
                <p className="text-zinc-500 text-sm">thisara-r</p>
              </a>
            </div>
            
            <div className="flex items-center gap-3 px-6 py-3 bg-zinc-900/40 border border-white/5 rounded-2xl text-zinc-400">
              <MapPin size={18} className="text-blue-500" />
              <span className="text-sm font-bold uppercase tracking-widest">Colombo, Sri Lanka</span>
            </div>
          </div>
        </div>
        
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-black font-black text-xl">T</div>
            <p className="text-zinc-500 text-sm font-bold">
              &copy; {new Date().getFullYear()} Thisara Rajapaksa
            </p>
          </div>
          
          <div className="flex gap-8">
            {['Twitter', 'Instagram', 'Dribbble'].map(social => (
              <a key={social} href="#" className="text-zinc-500 hover:text-white text-sm font-bold uppercase tracking-widest transition-colors">
                {social}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Contact;
