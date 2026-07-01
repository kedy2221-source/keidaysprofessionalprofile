import { useEffect, useRef, useState } from 'react';
import { ArrowDown, Mail, Linkedin, FileText } from 'lucide-react';

const Hero = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const scrollToContent = () => {
    document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-screen bg-white overflow-hidden z-10"
    >
      <div className="section-content px-6 md:px-12 lg:px-20">
        {/* Main Content */}
        <div className="flex flex-col items-center justify-center text-center h-full">
          {/* Heading */}
          <div className={`relative mb-8 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <h1 className="font-heading font-bold tracking-tighter">
              <span className="block text-display text-black">Keiday</span>
              <span className="block text-display text-black/60 -mt-2 md:-mt-4">Ali</span>
            </h1>
          </div>

          {/* Circular Image */}
          <div
            className={`relative w-32 h-32 md:w-48 md:h-48 lg:w-56 lg:h-56 rounded-full overflow-hidden border-4 border-white shadow-lift -mt-4 md:-mt-8 z-10 transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          >
            <img
              src="/images/hero-portrait.jpg"
              alt="Keiday Ali"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Subtitle */}
          <div className={`mt-8 md:mt-12 max-w-xl transition-all duration-700 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <p className="font-heading text-sm md:text-base font-medium tracking-wide text-black/70 uppercase">
              Researcher | Communication, Migration & Digital Media
            </p>
          </div>

          {/* CTAs */}
          <div className={`flex flex-wrap items-center justify-center gap-4 mt-8 transition-all duration-700 delay-400 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 px-6 py-3 bg-black text-white font-heading text-sm font-medium rounded-full hover:bg-black/80 transition-colors"
            >
              <Mail className="w-4 h-4" />
              Get in Touch
            </a>
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 px-6 py-3 border border-black/20 text-black font-heading text-sm font-medium rounded-full hover:bg-black/5 transition-colors"
            >
              <FileText className="w-4 h-4" />
              View Projects
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 border border-black/20 text-black font-heading text-sm font-medium rounded-full hover:bg-black/5 transition-colors"
            >
              <Linkedin className="w-4 h-4" />
              LinkedIn
            </a>
          </div>
        </div>

        {/* Scroll Indicator */}
        <button
          onClick={scrollToContent}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50 hover:opacity-100 transition-opacity"
        >
          <span className="font-heading text-xs uppercase tracking-widest">Scroll</span>
          <ArrowDown className="w-4 h-4 animate-bounce" />
        </button>
      </div>
    </section>
  );
};

export default Hero;
