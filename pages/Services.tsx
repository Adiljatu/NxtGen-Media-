
import React from 'react';

const Services: React.FC = () => {
  const services = [
    { icon: 'share', title: 'Social Media', desc: 'Organic growth and community management that builds loyal brand advocates.' },
    { icon: 'ads_click', title: 'Performance Marketing', desc: 'Data-driven ad campaigns across Meta, Google, and TikTok for maximum conversion.' },
    { icon: 'search_check', title: 'SEO', desc: 'Technical and content-based search engine optimization to dominate search results.' },
    { icon: 'auto_awesome', title: 'Content Strategy', desc: 'Strategic planning of cross-channel content that informs and converts.' },
    { icon: 'identity_platform', title: 'Branding', desc: 'Developing unique brand identities that stand out in a crowded marketplace.' },
    { icon: 'palette', title: 'Graphic Design', desc: 'Stunning visuals from social assets to large-format digital displays.' },
    { icon: 'photo_camera', title: 'Photography', desc: 'Professional product and lifestyle photography to showcase your brand.' },
    { icon: 'video_stable', title: 'Video Editing', desc: 'High-energy edits for Reels, TikToks, and long-form cinematic commercials.' },
    { icon: 'code', title: 'Web Development', desc: 'Custom, high-performance websites built for speed and user experience.' }
  ];

  return (
    <div className="flex flex-col w-full max-w-[1200px] mx-auto px-6 md:px-10 py-16">
      <div className="flex flex-col gap-12">
        <div className="flex flex-col gap-4">
          <span className="text-primary font-bold uppercase tracking-widest text-sm">Capabilities</span>
          <h2 className="text-white text-4xl md:text-6xl font-bold tracking-tight">Our Services</h2>
          <p className="text-white/50 text-xl max-w-2xl leading-relaxed">
            Comprehensive digital solutions designed to help the modern brand scale in a competitive landscape.
          </p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <div 
              key={i} 
              className="group relative flex flex-col gap-6 p-10 rounded-2xl border border-white/10 bg-white/5 hover:border-primary/50 transition-all duration-300 hover:bg-white/[0.08]"
            >
              <span className="material-symbols-outlined text-primary text-5xl group-hover:scale-110 transition-transform">
                {s.icon}
              </span>
              <div className="flex flex-col gap-3">
                <h3 className="text-white text-2xl font-bold">{s.title}</h3>
                <p className="text-white/50 text-base leading-relaxed">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Roadmap Section */}
      <section className="mt-32 py-20 border-t border-white/5">
        <div className="flex flex-col gap-12">
          <div className="flex flex-col gap-4">
            <span className="text-primary text-sm font-bold uppercase tracking-widest">Our Approach</span>
            <h3 className="text-4xl md:text-5xl font-bold">The Growth Roadmap</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { num: '01', icon: 'search', title: 'Research', desc: 'In-depth market analysis and data harvesting.' },
              { num: '02', icon: 'architecture', title: 'Planning', desc: 'Strategic development and brand positioning.' },
              { num: '03', icon: 'rocket_launch', title: 'Execution', desc: 'High-impact creative implementation.' },
              { num: '04', icon: 'trending_up', title: 'Growth', desc: 'Continuous scaling and optimization.' }
            ].map((step, i) => (
              <div key={i} className="flex flex-col gap-6 p-8 rounded-2xl bg-white/[0.03] border border-white/10 relative overflow-hidden group">
                <span className="absolute top-4 right-4 text-5xl font-black opacity-10 group-hover:opacity-20 transition-opacity">
                  {step.num}
                </span>
                <span className="material-symbols-outlined text-primary text-4xl">{step.icon}</span>
                <div>
                  <h4 className="text-xl font-bold mb-2">{step.title}</h4>
                  <p className="text-white/50 text-sm leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
