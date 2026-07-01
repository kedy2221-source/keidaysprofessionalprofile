import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Trophy, Award, Star, Medal, Download, ExternalLink } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface AwardItem {
  title: string;
  organization: string;
  year: string;
  description: string;
  type: 'award' | 'certification' | 'fellowship';
}

const awards: AwardItem[] = [
  {
    title: 'Graduate Research Fellowship',
    organization: 'Toronto Metropolitan University',
    year: '2023',
    description: 'Awarded for excellence in migration research and community engagement.',
    type: 'fellowship',
  },
  {
    title: 'Excellence in Communication Design',
    organization: 'Reichman University',
    year: '2022',
    description: 'Recognized for outstanding design portfolio and creative projects.',
    type: 'award',
  },
  {
    title: 'Community Leadership Award',
    organization: 'African Students Organization',
    year: '2021',
    description: 'For contributions to student community building and cultural initiatives.',
    type: 'award',
  },
];

const certifications: AwardItem[] = [
  {
    title: 'TCPS2 Certification',
    organization: 'Canadian Research Ethics Board',
    year: '2023',
    description: 'Tri-Council Policy Statement: Ethical Conduct for Research Involving Humans',
    type: 'certification',
  },
  {
    title: 'UX Research Certificate',
    organization: 'Stanford Online',
    year: '2022',
    description: 'User Experience Research Methods and Strategy',
    type: 'certification',
  },
  {
    title: 'Data Visualization Certificate',
    organization: 'Columbia University',
    year: '2022',
    description: 'Advanced data visualization and storytelling techniques',
    type: 'certification',
  },
  {
    title: 'Peace & Conflict Studies',
    organization: 'YaLa Peace Institute',
    year: '2021',
    description: 'Leadership program for peace and reconciliation',
    type: 'certification',
  },
];

const getTypeIcon = (type: string) => {
  switch (type) {
    case 'award':
      return <Trophy className="w-5 h-5" />;
    case 'fellowship':
      return <Star className="w-5 h-5" />;
    case 'certification':
      return <Award className="w-5 h-5" />;
    default:
      return <Medal className="w-5 h-5" />;
  }
};

const getTypeColor = (type: string) => {
  switch (type) {
    case 'award':
      return 'bg-black/5 text-black/60';
    case 'fellowship':
      return 'bg-black/5 text-black/60';
    case 'certification':
      return 'bg-black/5 text-black/60';
    default:
      return 'bg-black/5 text-black/60';
  }
};

const Awards = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const content = contentRef.current;
    const items = itemsRef.current;

    if (!section || !content || !items) return;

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

    // Items reveal
    scrollTl.fromTo(
      items.querySelectorAll('.award-item'),
      { y: 40, opacity: 0 },
      { y: 0, opacity: 1, stagger: 0.05, ease: 'none', duration: 0.25 },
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
      id="awards"
      className="section-pinned bg-white z-[80]"
    >
      <div ref={contentRef} className="w-full h-full">
        <div className="h-full flex flex-col px-6 md:px-12 lg:px-20 py-20">
          {/* Header */}
          <div className="mb-10">
            <span className="font-heading text-xs uppercase tracking-widest text-black/50 mb-4 block">
              Recognition
            </span>
            <h2 className="font-heading text-display-sm font-bold text-black">
              Awards & Certifications
            </h2>
          </div>

          {/* Content */}
          <div ref={itemsRef} className="flex-1 overflow-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Awards Column */}
              <div>
                <h3 className="award-item font-heading font-semibold text-black mb-4 flex items-center gap-2">
                  <Star className="w-5 h-5 text-black/50" />
                  Awards & Honors
                </h3>
                <div className="space-y-3">
                  {awards.map((award) => (
                    <div
                      key={award.title}
                      className="award-item p-4 bg-[#F3F0EA] rounded-xl border border-black/5"
                    >
                      <div className="flex items-start gap-3">
                        <div className={`w-10 h-10 rounded-lg ${getTypeColor(award.type)} flex items-center justify-center flex-shrink-0`}>
                          {getTypeIcon(award.type)}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-start justify-between gap-2">
                            <h4 className="font-heading font-semibold text-black">
                              {award.title}
                            </h4>
                            <span className="px-2 py-1 bg-white text-black/50 rounded-md font-heading text-xs flex-shrink-0">
                              {award.year}
                            </span>
                          </div>
                          <p className="font-heading text-sm text-black/50 mt-1">
                            {award.organization}
                          </p>
                          <p className="font-body text-sm text-black/40 mt-2">
                            {award.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Certifications Column */}
              <div>
                <h3 className="award-item font-heading font-semibold text-black mb-4 flex items-center gap-2">
                  <Award className="w-5 h-5 text-black/50" />
                  Certifications
                </h3>
                <div className="space-y-3">
                  {certifications.map((cert) => (
                    <div
                      key={cert.title}
                      className="award-item p-4 bg-white rounded-xl border border-black/5 hover:border-black/10 transition-all"
                    >
                      <div className="flex items-start gap-3">
                        <div className={`w-10 h-10 rounded-lg ${getTypeColor(cert.type)} flex items-center justify-center flex-shrink-0`}>
                          {getTypeIcon(cert.type)}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-start justify-between gap-2">
                            <h4 className="font-heading font-semibold text-black">
                              {cert.title}
                            </h4>
                            <span className="px-2 py-1 bg-[#F3F0EA] text-black/50 rounded-md font-heading text-xs flex-shrink-0">
                              {cert.year}
                            </span>
                          </div>
                          <p className="font-heading text-sm text-black/50 mt-1">
                            {cert.organization}
                          </p>
                          <p className="font-body text-sm text-black/40 mt-2">
                            {cert.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Download All */}
          <div className="mt-6 p-5 bg-[#F3F0EA] rounded-xl border border-black/5">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <h4 className="font-heading font-semibold text-black">
                  Download All Credentials
                </h4>
                <p className="font-body text-sm text-black/50">
                  Get a complete package of certificates and awards
                </p>
              </div>
              <div className="flex gap-2">
                <button className="inline-flex items-center gap-2 px-4 py-2 bg-black text-white font-heading text-sm font-medium rounded-lg hover:bg-black/80 transition-colors">
                  <Download className="w-4 h-4" />
                  Download All
                </button>
                <button className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-black/20 text-black font-heading text-sm font-medium rounded-lg hover:bg-black/5 transition-colors">
                  <ExternalLink className="w-4 h-4" />
                  View Online
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Awards;
