
import React from 'react';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  return (
    <div className="flex flex-col w-full overflow-x-hidden">
      {/* Hero Section */}
      <section className="py-12 md:py-24 max-w-[1200px] mx-auto px-4 md:px-10">
        <div className="flex flex-col gap-8 lg:flex-row items-center text-center lg:text-left">
          <div className="flex flex-col gap-6 lg:flex-1 justify-center">
            <div className="flex flex-col gap-4">
              <h1 className="text-white text-4xl md:text-6xl lg:text-7xl font-black leading-[1.1] tracking-[-0.033em]">
                Empowering the <span className="text-primary">Next Generation</span> of Digital Growth
              </h1>
              <h2 className="text-white/80 text-base md:text-lg font-normal leading-relaxed max-w-[540px] mx-auto lg:mx-0">
                NxTGen Media is a premium digital marketing agency dedicated to scaling your brand with strategy-driven solutions and high-impact creative.
              </h2>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 mt-2 justify-center lg:justify-start">
              <Link to="/contact" className="w-full sm:w-auto">
                <button className="w-full flex min-w-[140px] cursor-pointer items-center justify-center rounded-lg h-14 px-6 bg-primary text-white text-base font-bold transition-transform hover:scale-105 active:scale-95 shadow-lg shadow-primary/20">
                  Get a Quote
                </button>
              </Link>
              <Link to="/about" className="w-full sm:w-auto">
                <button className="w-full flex min-w-[140px] cursor-pointer items-center justify-center rounded-lg h-14 px-6 bg-white/10 text-white text-base font-bold transition-colors hover:bg-white/20">
                  Learn More
                </button>
              </Link>
            </div>
          </div>
          <div className="w-full lg:flex-1 mt-8 lg:mt-0">
            <div className="w-full aspect-square rounded-2xl bg-gradient-to-br from-primary/20 to-background-dark border border-white/10 overflow-hidden relative group">
              <div 
                className="absolute inset-0 bg-cover bg-center mix-blend-overlay opacity-60 transition-transform duration-700 group-hover:scale-110" 
                style={{ backgroundImage: "url('https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=2070&auto=format&fit=crop')" }}
              ></div>
              <div className="absolute inset-0 bg-gradient-to-t from-background-dark/80 to-transparent"></div>
            </div>
          </div>
        </div>
      </section>

      {/* About Summary */}
      <section className="py-20 border-t border-white/5" id="about-summary">
        <div className="max-w-[1200px] mx-auto px-4 md:px-10">
          <div className="flex flex-col gap-10">
            <div className="flex flex-col gap-4 text-center items-center">
              <span className="text-primary font-bold uppercase tracking-widest text-xs md:text-sm">About NxTGen</span>
              <h2 className="text-white tracking-tight text-3xl font-bold leading-tight md:text-5xl max-w-[800px]">
                Strategy-Driven Approach
              </h2>
              <p className="text-white/60 text-base md:text-lg font-normal leading-normal max-w-[720px]">
                We don't just market; we build sustainable digital ecosystems that evolve with the landscape and drive consistent results.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { icon: 'bar_chart', title: 'Data-First Strategy', desc: 'Leveraging deep analytics to drive every creative and strategic decision.' },
                { icon: 'brush', title: 'Creative Excellence', desc: 'Crafting high-fidelity visual stories that resonate deeply with your target audience.' },
                { icon: 'track_changes', title: 'Measurable Results', desc: 'Transparent reporting on your ROI with KPIs that actually matter.' }
              ].map((item, idx) => (
                <div key={idx} className="flex flex-col gap-4 rounded-xl border border-white/10 bg-white/5 p-6 md:p-8 transition-all hover:border-primary/50 group">
                  <div className="text-primary size-12 flex items-center justify-center rounded-lg bg-primary/10 group-hover:bg-primary group-hover:text-white transition-colors">
                    <span className="material-symbols-outlined !text-3xl">{item.icon}</span>
                  </div>
                  <div className="flex flex-col gap-2">
                    <h3 className="text-white text-xl font-bold">{item.title}</h3>
                    <p className="text-white/50 text-sm md:text-base leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Quick Services Grid */}
      <section className="py-20 border-t border-white/5 bg-background-darker">
        <div className="max-w-[1200px] mx-auto px-4 md:px-10">
          <div className="flex flex-col gap-12">
            <div className="flex flex-col gap-3 text-center md:text-left">
              <h2 className="text-white text-3xl md:text-4xl font-bold tracking-tight">Core Expertise</h2>
              <p className="text-white/50 text-base md:text-lg">Comprehensive digital solutions for the modern brand.</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { icon: 'share', title: 'Social Media', desc: 'Organic growth and community management.' },
                { icon: 'ads_click', title: 'Performance Marketing', desc: 'Data-driven ad campaigns across Meta, Google, and TikTok.' },
                { icon: 'search_check', title: 'SEO', desc: 'Technical and content-based search engine optimization.' },
              ].map((s, idx) => (
                <div key={idx} className="group relative flex flex-col gap-4 p-6 rounded-xl border border-white/10 bg-white/5 hover:border-primary/50 transition-all">
                  <span className="material-symbols-outlined text-primary text-4xl">{s.icon}</span>
                  <h3 className="text-white text-xl font-bold">{s.title}</h3>
                  <p className="text-white/50 text-sm leading-relaxed">{s.desc}</p>
                </div>
              ))}
            </div>
            <div className="flex justify-center mt-6">
              <Link to="/services" className="text-primary font-bold hover:underline flex items-center gap-2">
                View All Services <span className="material-symbols-outlined">arrow_forward</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
