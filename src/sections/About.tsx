import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
// No additional icons needed for this section

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const content = contentRef.current;
    const image = imageRef.current;
    const text = textRef.current;

    if (!section || !content || !image || !text) return;

    // Set initial state
    gsap.set(section, { y: '100%' });

    const scrollTl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: 'top bottom',
        end: '+=150%',
        pin: true,
        scrub: 0.5,
      },
    });

    // Entrance animation
    scrollTl.fromTo(
      section,
      { y: '100%' },
      { y: '0%', ease: 'none', duration: 0.3 }
    );

    // Text reveal
    scrollTl.fromTo(
      text.querySelectorAll('.reveal-text'),
      { y: 60, opacity: 0 },
      { y: 0, opacity: 1, stagger: 0.1, ease: 'none', duration: 0.2 },
      0.1
    );

    // Image reveal
    scrollTl.fromTo(
      image,
      { x: 100, opacity: 0 },
      { x: 0, opacity: 1, ease: 'none', duration: 0.25 },
      0.1
    );

    // Exit animation
    scrollTl.to(
      section,
      { y: '-20%', opacity: 0.5, ease: 'none', duration: 0.2 },
      0.8
    );

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="section-pinned bg-white z-20"
    >
      <div ref={contentRef} className="w-full h-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 w-full h-full">
          {/* Text Content */}
          <div
            ref={textRef}
            className="flex flex-col justify-center px-6 md:px-12 lg:px-20 py-20 lg:py-0 order-2 lg:order-1"
          >
            <span className="reveal-text font-heading text-xs uppercase tracking-widest text-black/50 mb-6">
              About
            </span>
            <h2 className="reveal-text font-heading text-display-sm font-bold text-black mb-8">
              Keiday Ali is a researcher and communication designer specializing in migration studies and digital media.
            </h2>
            <div className="reveal-text space-y-4 max-w-lg">
              <p className="font-body text-base md:text-lg text-black/70">
                With a Master's in Immigration & Settlement Studies from Toronto Metropolitan University 
                and a Bachelor's in Communications from Reichman University, I bring a unique interdisciplinary 
                perspective to understanding the intersection of technology, migration, and community building.
              </p>
              <p className="font-body text-base md:text-lg text-black/70">
                My research focuses on qualitative methods including interviews, online ethnography, 
                and policy analysis. I'm passionate about amplifying voices from the Global South and 
                creating meaningful digital experiences that bridge communities.
              </p>
            </div>
            
            {/* Quick Stats */}
            <div className="reveal-text grid grid-cols-3 gap-6 mt-10 pt-10 border-t border-black/10">
              <div>
                <span className="block font-heading text-3xl md:text-4xl font-bold text-black">5+</span>
                <span className="block font-heading text-xs uppercase tracking-wider text-black/50 mt-1">Languages</span>
              </div>
              <div>
                <span className="block font-heading text-3xl md:text-4xl font-bold text-black">4+</span>
                <span className="block font-heading text-xs uppercase tracking-wider text-black/50 mt-1">Years Research</span>
              </div>
              <div>
                <span className="block font-heading text-3xl md:text-4xl font-bold text-black">10+</span>
                <span className="block font-heading text-xs uppercase tracking-wider text-black/50 mt-1">Projects</span>
              </div>
            </div>
          </div>

          {/* Image */}
          <div
            ref={imageRef}
            className="relative h-64 lg:h-full order-1 lg:order-2"
          >
            <img
              src="/images/about-portrait.jpg"
              alt="Keiday Ali - Researcher"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent lg:hidden" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
