
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-background-darker py-16 px-6 lg:px-10 border-t border-white/10">
      <div className="max-w-[1200px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-3">
              <div className="size-8 text-primary">
                <svg fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                  <path clipRule="evenodd" d="M24 0.757355L47.2426 24L24 47.2426L0.757355 24L24 0.757355ZM21 35.7574V12.2426L9.24264 24L21 35.7574Z" fill="currentColor" fillRule="evenodd" />
                </svg>
              </div>
              <h2 className="text-white text-xl font-bold">NxTGen Media</h2>
            </div>
            <p className="text-white/40 leading-relaxed">
              Pioneering the next generation of digital performance. Data-led strategies that drive actual business outcomes.
            </p>
          </div>
          
          <div className="flex flex-col gap-6">
            <h4 className="text-white font-bold text-lg">Platform</h4>
            <nav className="flex flex-col gap-4">
              <a className="text-white/40 hover:text-primary transition-colors" href="#">Performance Marketing</a>
              <a className="text-white/40 hover:text-primary transition-colors" href="#">Social Strategy</a>
              <a className="text-white/40 hover:text-primary transition-colors" href="#">Content Creation</a>
              <a className="text-white/40 hover:text-primary transition-colors" href="#">SEO & Search</a>
            </nav>
          </div>

          <div className="flex flex-col gap-6">
            <h4 className="text-white font-bold text-lg">Company</h4>
            <nav className="flex flex-col gap-4">
              <a className="text-white/40 hover:text-primary transition-colors" href="#">About Us</a>
              <a className="text-white/40 hover:text-primary transition-colors" href="#">Careers</a>
              <a className="text-white/40 hover:text-primary transition-colors" href="#">Success Stories</a>
              <a className="text-white/40 hover:text-primary transition-colors" href="#">Contact</a>
            </nav>
          </div>

          <div className="flex flex-col gap-6">
            <h4 className="text-white font-bold text-lg">Growth Insights</h4>
            <p className="text-white/40 text-sm">Join 2,000+ marketers getting our weekly growth teardowns.</p>
            <div className="flex flex-col gap-2">
              <input 
                className="bg-white/5 border border-white/10 rounded-lg h-10 px-4 text-white focus:border-primary outline-none text-sm" 
                placeholder="email@example.com" 
                type="email"
              />
              <button className="bg-primary text-white font-bold h-10 rounded-lg text-sm hover:bg-primary/90 transition-all">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-white/40 text-sm">
            © 2024 NxTGen Media. All rights reserved.
          </p>
          <div className="flex gap-8">
            <a className="text-white/40 hover:text-white text-sm transition-colors" href="#">Privacy Policy</a>
            <a className="text-white/40 hover:text-white text-sm transition-colors" href="#">Terms of Service</a>
            <a className="text-white/40 hover:text-white text-sm transition-colors" href="#">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
