
import React from 'react';

const Portfolio: React.FC = () => {
  const projects = [
    { 
      id: '1', 
      cat: 'Fintech', 
      title: 'Lumina Analytics', 
      img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop' 
    },
    { 
      id: '2', 
      cat: 'Branding', 
      title: 'Neo Identity', 
      img: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?q=80&w=2000&auto=format&fit=crop' 
    },
    { 
      id: '3', 
      cat: 'Social Growth', 
      title: 'Vogue Pulse', 
      img: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=2070&auto=format&fit=crop' 
    },
    { 
      id: '4', 
      cat: 'Strategy', 
      title: 'Zenith Labs', 
      img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2015&auto=format&fit=crop' 
    },
    { 
      id: '5', 
      cat: 'UI/UX Design', 
      title: 'Flow App', 
      img: 'https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=2070&auto=format&fit=crop' 
    },
    { 
      id: '6', 
      cat: 'E-Commerce', 
      title: 'Solstice Gear', 
      img: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=2070&auto=format&fit=crop' 
    }
  ];

  return (
    <div className="flex flex-col w-full max-w-[1200px] mx-auto px-6 md:px-10 py-16">
      <div className="flex justify-between items-end mb-12">
        <div className="flex flex-col gap-4">
          <span className="text-primary font-bold uppercase tracking-widest text-sm">Portfolio</span>
          <h2 className="text-white text-4xl md:text-6xl font-bold tracking-tight">Selected Works</h2>
          <p className="text-white/50 text-xl max-w-xl">
            A collection of high-impact projects that define our commitment to excellence.
          </p>
        </div>
      </div>

      <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
        {projects.map((p) => (
          <div key={p.id} className="relative group overflow-hidden rounded-2xl break-inside-avoid shadow-2xl">
            <div 
              className="absolute inset-0 bg-cover bg-center grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110 z-0" 
              style={{ backgroundImage: `url(${p.img})`, minHeight: '300px' }}
            ></div>
            <div className="relative pt-64 pb-8 px-8 bg-gradient-to-t from-black/90 via-black/40 to-transparent z-10 flex flex-col justify-end min-h-[400px]">
              <p className="text-xs uppercase tracking-widest text-primary mb-1 font-bold">{p.cat}</p>
              <h4 className="text-2xl font-bold text-white group-hover:text-primary transition-colors">{p.title}</h4>
            </div>
          </div>
        ))}
      </div>

      {/* Trust Badges */}
      <section className="mt-32 pt-16 border-t border-white/5">
        <p className="text-center text-sm font-medium opacity-50 mb-12 uppercase tracking-[0.3em]">Trusted by Global Disruptors</p>
        <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-40 grayscale contrast-125">
          <span className="text-3xl font-black tracking-tighter">VOLT</span>
          <span className="text-3xl font-black italic tracking-tight">AETHER</span>
          <span className="text-3xl font-bold tracking-tighter">PRISM.</span>
          <span className="text-3xl font-light tracking-[0.2em] uppercase">Nova</span>
          <span className="text-3xl font-black">ORBIT</span>
        </div>
      </section>
    </div>
  );
};

export default Portfolio;
