import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  Mail, 
  Linkedin, 
  MapPin
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const Contact = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const content = contentRef.current;

    if (!section || !content) return;

    // Fade in animation (not pinned)
    gsap.fromTo(
      content.querySelectorAll('.contact-item'),
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        stagger: 0.1,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
      }
    );

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative bg-white z-[100] min-h-screen"
    >
      <div ref={contentRef} className="w-full min-h-screen flex flex-col">
        <div className="flex-1 flex flex-col justify-center px-6 md:px-12 lg:px-20 py-20">
          {/* Main Content */}
          <div className="max-w-4xl mx-auto text-center">
            <span className="contact-item font-heading text-xs uppercase tracking-widest text-black/50 mb-6 block">
              Get in Touch
            </span>
            
            <h2 className="contact-item font-heading text-display-sm font-bold text-black mb-6">
              Let's work together
            </h2>
            
            <p className="contact-item font-body text-lg md:text-xl text-black/60 mb-12 max-w-2xl mx-auto">
              I'm always interested in research collaborations, community projects, 
              and opportunities to apply communication design for social impact.
            </p>

            {/* Contact Links */}
            <div className="contact-item flex flex-wrap items-center justify-center gap-4 mb-16">
              <a
                href="mailto:keiday.ali@email.com"
                className="inline-flex items-center gap-3 px-6 py-4 bg-black text-white rounded-full shadow-lift hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group"
              >
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <span className="block font-heading text-xs uppercase tracking-wider text-white/60">
                    Email
                  </span>
                  <span className="block font-heading text-sm font-medium">
                    keiday.ali@email.com
                  </span>
                </div>
              </a>

              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-6 py-4 bg-[#F3F0EA] text-black rounded-full shadow-card hover:shadow-lift hover:-translate-y-1 transition-all duration-300 group"
              >
                <div className="w-10 h-10 rounded-full bg-black/10 flex items-center justify-center">
                  <Linkedin className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <span className="block font-heading text-xs uppercase tracking-wider text-black/50">
                    LinkedIn
                  </span>
                  <span className="block font-heading text-sm font-medium">
                    linkedin.com/in/keidayali
                  </span>
                </div>
              </a>

              <div className="inline-flex items-center gap-3 px-6 py-4 bg-[#F3F0EA] text-black rounded-full shadow-card">
                <div className="w-10 h-10 rounded-full bg-black/10 flex items-center justify-center">
                  <MapPin className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <span className="block font-heading text-xs uppercase tracking-wider text-black/50">
                    Location
                  </span>
                  <span className="block font-heading text-sm font-medium">
                    Toronto, Canada
                  </span>
                </div>
              </div>
            </div>

            {/* Availability */}
            <div className="contact-item inline-flex items-center gap-2 px-4 py-2 bg-[#F3F0EA] rounded-full">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span className="font-heading text-sm text-black/60">
                Available for research collaborations and consulting
              </span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="contact-item border-t border-black/10 py-8 px-6 md:px-12 lg:px-20">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-black/50">
              <MapPin className="w-4 h-4" />
              <span className="font-heading text-sm">Toronto, Canada</span>
            </div>
            
            <p className="font-heading text-sm text-black/50">
              © {new Date().getFullYear()} Keiday Ali. All rights reserved.
            </p>
            
            <div className="flex items-center gap-6">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="font-heading text-sm text-black/50 hover:text-black transition-colors"
              >
                LinkedIn
              </a>
              <a
                href="mailto:keiday.ali@email.com"
                className="font-heading text-sm text-black/50 hover:text-black transition-colors"
              >
                Email
              </a>
            </div>
          </div>
        </footer>
      </div>
    </section>
  );
};

export default Contact;
