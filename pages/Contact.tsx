
import React, { useState } from 'react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Thank you! Our growth specialists will reach out shortly.");
    setFormData({ name: '', email: '', company: '', message: '' });
  };

  return (
    <div className="flex flex-col w-full max-w-[1200px] mx-auto px-6 md:px-10 py-16">
      <div className="flex flex-col mb-16">
        <span className="text-primary font-bold tracking-[0.2em] text-sm uppercase mb-3">Connect</span>
        <h2 className="text-white text-4xl md:text-6xl font-bold leading-tight tracking-tight">Let's Scale Your Brand</h2>
        <p className="text-white/50 mt-6 text-xl max-w-2xl leading-relaxed">
          Ready to start your next chapter of growth? Fill out the form or reach out directly to speak with our experts.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
        {/* Contact Form */}
        <div className="bg-white/5 p-10 rounded-2xl border border-white/10 shadow-xl">
          <form onSubmit={handleSubmit} className="flex flex-col gap-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="flex flex-col gap-2">
                <label className="text-sm font-bold text-white/70 uppercase tracking-wider">Full Name</label>
                <input 
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="bg-background-dark border border-white/10 rounded-xl h-14 px-5 text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all placeholder-white/20" 
                  placeholder="John Doe" 
                  type="text"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-sm font-bold text-white/70 uppercase tracking-wider">Email Address</label>
                <input 
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="bg-background-dark border border-white/10 rounded-xl h-14 px-5 text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all placeholder-white/20" 
                  placeholder="john@example.com" 
                  type="email"
                />
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-sm font-bold text-white/70 uppercase tracking-wider">Company Name</label>
              <input 
                value={formData.company}
                onChange={(e) => setFormData({...formData, company: e.target.value})}
                className="bg-background-dark border border-white/10 rounded-xl h-14 px-5 text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all placeholder-white/20" 
                placeholder="Company Inc." 
                type="text"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-sm font-bold text-white/70 uppercase tracking-wider">Message</label>
              <textarea 
                required
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
                className="bg-background-dark border border-white/10 rounded-xl p-5 text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all resize-none placeholder-white/20" 
                placeholder="Tell us about your project goals..." 
                rows={5}
              ></textarea>
            </div>
            <button 
              className="bg-primary text-white font-bold h-16 rounded-xl hover:brightness-110 active:scale-95 transition-all flex items-center justify-center gap-3 text-lg" 
              type="submit"
            >
              Send Message <span className="material-symbols-outlined">send</span>
            </button>
          </form>
        </div>

        {/* Contact Info */}
        <div className="flex flex-col justify-center gap-12">
          {[
            { icon: 'chat', title: 'WhatsApp Us', desc: 'Chat with our growth specialists instantly.', link: '+1 (555) 012-3456' },
            { icon: 'mail', title: 'Email Inquiry', desc: 'Send us a detailed brief of your needs.', link: 'hello@nxtgenmedia.com' },
            { icon: 'call', title: 'Office Phone', desc: 'Available Mon-Fri, 9am - 6pm EST.', link: '+1 (555) 000-0000' }
          ].map((item, idx) => (
            <div key={idx} className="flex items-start gap-8 group">
              <div className="size-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary transition-all group-hover:bg-primary group-hover:text-white group-hover:scale-110">
                <span className="material-symbols-outlined text-4xl">{item.icon}</span>
              </div>
              <div className="flex flex-col gap-1">
                <h4 className="text-2xl font-bold">{item.title}</h4>
                <p className="text-white/50 text-base mb-2">{item.desc}</p>
                <a className="text-primary font-bold text-lg hover:underline transition-all" href="#">{item.link}</a>
              </div>
            </div>
          ))}
          
          <div className="mt-8 pt-10 border-t border-white/10">
            <h4 className="text-sm font-bold uppercase tracking-widest text-white/40 mb-6">Follow Our Journey</h4>
            <div className="flex gap-6">
              {['Twitter', 'LinkedIn', 'Instagram'].map(social => (
                <a 
                  key={social}
                  className="px-6 py-3 rounded-xl border border-white/10 flex items-center justify-center hover:bg-primary hover:border-primary transition-all text-white/60 hover:text-white font-bold" 
                  href="#"
                >
                  {social}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Testimonials */}
      <section className="mt-32">
        <div className="flex flex-col items-center mb-16 text-center">
          <span className="text-primary font-bold tracking-[0.2em] text-sm uppercase mb-3">Social Proof</span>
          <h2 className="text-white text-4xl md:text-5xl font-bold leading-tight tracking-tight">Client Success Stories</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { 
              name: 'Sarah Jenkins', 
              role: 'CEO, TechVantage', 
              text: '"The growth we saw was unprecedented. NxTGen delivered beyond our wildest expectations."',
              img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1974&auto=format&fit=crop'
            },
            { 
              name: 'Marcus Thorne', 
              role: 'Founder, Aura Design', 
              text: '"Their digital strategy transformed our brand presence completely and doubled our ROI."',
              img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=2070&auto=format&fit=crop'
            },
            { 
              name: 'Elena Rodriguez', 
              role: 'Marketing Lead, GlobalSaaS', 
              text: '"Professional, data-driven, and highly creative team. They are partners in our growth."',
              img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1976&auto=format&fit=crop'
            }
          ].map((t, i) => (
            <div key={i} className="bg-white/5 border border-white/10 p-10 rounded-2xl flex flex-col items-center text-center group hover:border-primary/50 transition-all duration-300">
              <div 
                className="size-24 bg-center bg-cover rounded-full mb-8 ring-4 ring-primary/20 group-hover:ring-primary/50 transition-all" 
                style={{ backgroundImage: `url(${t.img})` }}
              ></div>
              <div className="flex gap-1 mb-6 text-primary">
                {[...Array(5)].map((_, j) => <span key={j} className="material-symbols-outlined text-sm">star</span>)}
              </div>
              <p className="text-white/80 text-lg italic leading-relaxed mb-8">{t.text}</p>
              <h4 className="text-white font-bold text-xl">{t.name}</h4>
              <p className="text-primary text-sm uppercase tracking-widest font-bold mt-1">{t.role}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Contact;
