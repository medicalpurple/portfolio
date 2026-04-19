import React, { useState, useEffect } from 'react';

const Navbar = () => {
  const [active, setActive] = useState('home');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      const sections = ['home', 'projects', 'contact'];
      const scrollY = window.scrollY;
      
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el && scrollY >= el.offsetTop - 200) {
          setActive(section);
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 flex justify-center pt-6 pointer-events-none`}
    >
      <div 
        className={`flex gap-1 p-1.5 rounded-2xl glass-card pointer-events-auto transition-all duration-500 ${
          scrolled ? 'scale-90 opacity-90' : 'scale-100'
        }`}
      >
        {['home', 'projects', 'contact'].map((item) => (
          <a
            key={item}
            href={`#${item}`}
            onClick={() => setActive(item)}
            className={`px-6 py-2 rounded-xl text-sm font-semibold transition-all duration-300 capitalize relative group overflow-hidden ${
              active === item 
                ? 'text-white' 
                : 'text-zinc-500 hover:text-zinc-200'
            }`}
          >
            {active === item && (
              <div className="absolute inset-0 bg-blue-500/10 rounded-xl -z-10 animate-pulse" />
            )}
            <span className="relative z-10">{item}</span>
            {/* Hover indicator line */}
            <div className={`absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 bg-blue-500 rounded-full transition-all duration-300 ${
              active === item ? 'opacity-100 scale-100' : 'opacity-0 scale-0 group-hover:opacity-50 group-hover:scale-100'
            }`} />
          </a>
        ))}
      </div>
    </nav>
  );
};

export default Navbar;
