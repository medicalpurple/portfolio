import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Contact from './components/Contact';

function App() {
  return (
    <main className="mesh-gradient min-h-screen font-sans relative">
      <div className="noise-overlay" />
      <Navbar />
      <Hero />
      <div className="max-w-[1400px] mx-auto relative z-10">
        <Projects />
      </div>
      <Contact />
    </main>
  );
}

export default App;
