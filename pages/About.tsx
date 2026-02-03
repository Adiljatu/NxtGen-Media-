
import React from 'react';

const About: React.FC = () => {
  return (
    <div className="flex flex-col w-full max-w-[1200px] mx-auto px-6 md:px-10">
      <section className="py-16 md:py-24">
        <div className="flex flex-col gap-10 lg:flex-row items-center">
          <div className="flex flex-col gap-6 lg:flex-1">
            <div className="flex flex-col gap-4">
              <span className="text-primary font-bold uppercase tracking-[0.2em] text-sm">The Agency</span>
              <h1 className="text-white text-5xl md:text-7xl font-black leading-tight tracking-[-0.033em]">
                Our <span className="text-primary text-outline">Story</span>
              </h1>
              <div className="flex flex-col gap-6 text-white/80 text-lg leading-relaxed max-w-[540px]">
                <p>
                  Founded at the intersection of data and creativity, NxTGen Media was born from a simple realization: the gap between traditional brands and the rapidly evolving digital generation is widening.
                </p>
                <p>
                  Our journey started as a small team of digital natives determined to rewrite the rules of marketing. We don't just follow trends; we study the cultural shifts that drive them. Today, we help global brands navigate the complexities of the digital landscape with precision and purpose.
                </p>
              </div>
            </div>
          </div>
          <div className="w-full lg:flex-1">
            <div className="relative rounded-2xl overflow-hidden border border-white/10 aspect-video md:aspect-[4/5]">
              <img 
                alt="The team working" 
                className="absolute inset-0 w-full h-full object-cover opacity-60" 
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070&auto=format&fit=crop"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-transparent to-transparent"></div>
              <div className="absolute bottom-8 left-8">
                <div className="text-4xl font-bold text-white">10+</div>
                <div className="text-white/60 text-sm uppercase tracking-wider">Years of Excellence</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 border-t border-white/5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white/5 border border-white/10 p-10 rounded-2xl group hover:border-primary/40 transition-all duration-300">
            <div className="flex flex-col gap-6">
              <span className="material-symbols-outlined text-primary text-5xl">rocket_launch</span>
              <h2 className="text-white text-4xl font-bold tracking-tight">Our Mission</h2>
              <p className="text-white/60 text-xl leading-relaxed">
                To bridge the digital divide by empowering brands with high-impact strategies that resonate with the next generation of consumers through authentic, data-driven storytelling.
              </p>
            </div>
          </div>
          <div className="bg-white/5 border border-white/10 p-10 rounded-2xl group hover:border-primary/40 transition-all duration-300">
            <div className="flex flex-col gap-6">
              <span className="material-symbols-outlined text-primary text-5xl">visibility</span>
              <h2 className="text-white text-4xl font-bold tracking-tight">Our Vision</h2>
              <p className="text-white/60 text-xl leading-relaxed">
                To be the global benchmark for digital growth, where innovation meets strategy to create a future where every brand has the tools to thrive in a decentralized digital economy.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Grid */}
      <section className="py-24 border-t border-white/5 mb-10">
        <div className="flex flex-col gap-16">
          <div className="flex flex-col gap-4 text-center items-center">
            <h2 className="text-white text-4xl md:text-5xl font-bold tracking-tight">Our Values</h2>
            <p className="text-white/50 text-lg max-w-[600px]">The core principles that guide every decision we make and every campaign we launch.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: 'lightbulb', title: 'Innovation', desc: "We constantly push the boundaries of what's possible." },
              { icon: 'verified_user', title: 'Transparency', desc: 'Honest communication at every stage of partnership.' },
              { icon: 'monitoring', title: 'Data-Driven', desc: 'We let the numbers guide our creativity.' },
              { icon: 'psychology', title: 'Creative Bravery', desc: 'We take bold risks to stand out in the noise.' }
            ].map((v, i) => (
              <div key={i} className="flex flex-col gap-6 p-8 rounded-xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.04] transition-colors group">
                <div className="size-14 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <span className="material-symbols-outlined text-primary text-3xl">{v.icon}</span>
                </div>
                <div className="flex flex-col gap-3">
                  <h3 className="text-white text-xl font-bold">{v.title}</h3>
                  <p className="text-white/50 text-sm leading-relaxed">{v.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
