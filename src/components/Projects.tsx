import React from 'react';
import { ArrowUpRight, Github, ExternalLink } from 'lucide-react';

const projects = [
  {
    title: "Project Zero",
    category: "Dashboard Design",
    description: "A minimalist dashboard built with React and Tailwind CSS. Focuses on data visualization and clean UI.",
    tags: ["React", "Tailwind", "Vite"],
    color: "from-blue-500/20 to-cyan-500/20"
  },
  {
    title: "Data Engine",
    category: "Backend Systems",
    description: "Processing real-time datasets with extreme efficiency. Built for high-throughput streaming environments.",
    tags: ["Go", "Kafka", "PostgreSQL"],
    color: "from-purple-500/20 to-pink-500/20"
  },
  {
    title: "Vortex UI",
    category: "Open Source",
    description: "A library for brutalist web design and dark mode components. Provides accessible primitives for modern web apps.",
    tags: ["TypeScript", "CSS", "NPM"],
    color: "from-emerald-500/20 to-teal-500/20"
  }
];

const Projects = () => {
  return (
    <section id="projects" className="py-32 px-6 lg:px-24">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col mb-20">
          <h3 className="text-sm font-bold text-blue-500 uppercase tracking-[0.3em] mb-4">Portfolio</h3>
          <div className="flex justify-between items-end gap-8">
            <h2 className="text-5xl md:text-7xl font-bold text-white tracking-tighter">
              Selected <span className="text-zinc-600">Works.</span>
            </h2>
          </div>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-10">
          {projects.map((project, idx) => (
            <div 
              key={idx} 
              className={`group relative bg-zinc-900/20 rounded-[2.5rem] border border-white/5 overflow-hidden transition-all duration-700 hover:border-white/10 ${idx === 2 ? 'lg:col-span-2' : ''}`}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-0 group-hover:opacity-100 transition-opacity duration-700`} />
              
              <div className="p-10 md:p-14 relative z-10 flex flex-col h-full">
                <div className="flex justify-between items-start mb-12">
                  <div>
                    <span className="text-zinc-500 text-sm font-bold uppercase tracking-widest mb-2 block">{project.category}</span>
                    <h4 className="text-3xl md:text-4xl font-bold text-white tracking-tight">{project.title}</h4>
                  </div>
                  <div className="flex gap-3">
                    <button className="p-4 bg-white/5 rounded-2xl text-zinc-400 hover:text-white hover:bg-white/10 transition-all">
                      <Github size={22} />
                    </button>
                    <button className="p-4 bg-blue-600 rounded-2xl text-white hover:bg-blue-500 transition-all shadow-lg shadow-blue-600/20">
                      <ExternalLink size={22} />
                    </button>
                  </div>
                </div>
                
                <p className="text-zinc-400 text-lg md:text-xl font-medium leading-relaxed mb-12 max-w-xl">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-3 mt-auto">
                  {project.tags.map(tag => (
                    <span key={tag} className="px-5 py-2 bg-white/5 text-zinc-300 text-sm font-bold rounded-xl border border-white/5">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Decorative visual element */}
              <div className="absolute top-1/2 right-[-10%] w-[40%] h-[80%] bg-white/5 rounded-full blur-[100px] -z-10 group-hover:bg-blue-500/10 transition-colors duration-700" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
