import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Calendar, MapPin, ChevronRight, ExternalLink } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface CommunityItem {
  role: string;
  organization: string;
  location: string;
  duration: string;
  description: string;
  impact: string[];
  website?: string;
}

const communityItems: CommunityItem[] = [
  {
    role: 'Volunteer',
    organization: 'African Refugee Development Center',
    location: 'Tel Aviv, Israel',
    duration: '2021 - 2023',
    description: 'Supported community integration programs and language learning initiatives for African refugees.',
    impact: [
      'Facilitated weekly language exchange sessions',
      'Assisted with job readiness workshops',
      'Mentored 10+ individuals on settlement processes',
    ],
    website: 'https://ardc-israel.org',
  },
  {
    role: 'Member & Organizer',
    organization: 'African Students Organization',
    location: 'Herzliya, Israel',
    duration: '2019 - 2022',
    description: 'Active member supporting African student community and cultural exchange programs.',
    impact: [
      'Organized cultural events and workshops',
      'Advocated for student support services',
      'Built network of 50+ student members',
    ],
  },
  {
    role: 'Volunteer',
    organization: 'Canadian Centre for Victims of Torture',
    location: 'Toronto, Canada',
    duration: '2022 - Present',
    description: 'Supporting survivors of torture and war trauma through community programs.',
    impact: [
      'Provide interpretation services in multiple languages',
      'Assist with community outreach programs',
      'Support mental health awareness initiatives',
    ],
    website: 'https://ccvt.org',
  },
  {
    role: 'Activist & Member',
    organization: 'Amnesty International',
    location: 'Global',
    duration: '2020 - Present',
    description: 'Human rights advocacy focusing on refugee rights and migration justice.',
    impact: [
      'Participated in awareness campaigns',
      'Advocated for policy changes',
      'Organized community education events',
    ],
    website: 'https://amnesty.org',
  },
];

const CommunityWork = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<HTMLDivElement>(null);
  const [expandedItem, setExpandedItem] = useState<number | null>(null);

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
      items.querySelectorAll('.community-item'),
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, stagger: 0.08, ease: 'none', duration: 0.25 },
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
      id="community"
      className="section-pinned bg-[#F3F0EA] z-[70]"
    >
      <div ref={contentRef} className="w-full h-full">
        <div className="h-full flex flex-col px-6 md:px-12 lg:px-20 py-20">
          {/* Header */}
          <div className="mb-12">
            <span className="font-heading text-xs uppercase tracking-widest text-black/50 mb-4 block">
              Giving Back
            </span>
            <h2 className="font-heading text-display-sm font-bold text-black">
              Community Work
            </h2>
          </div>

          {/* Community Items */}
          <div ref={itemsRef} className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4 content-center">
            {communityItems.map((item, index) => {
              const isExpanded = expandedItem === index;

              return (
                <div
                  key={item.organization}
                  onClick={() => setExpandedItem(isExpanded ? null : index)}
                  className={`community-item p-5 rounded-xl border cursor-pointer transition-all duration-300 ${
                    isExpanded
                      ? 'border-black/10 shadow-lift bg-white'
                      : 'border-black/5 shadow-card bg-white hover:border-black/10'
                  }`}
                >
                  {/* Header */}
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <span className="inline-block px-2 py-1 bg-[#F3F0EA] text-black/60 rounded-md font-heading text-xs font-medium mb-2">
                        {item.role}
                      </span>
                      <h4 className="font-heading font-semibold text-black">
                        {item.organization}
                      </h4>
                    </div>
                    <ChevronRight
                      className={`w-5 h-5 text-black/30 transition-transform duration-300 ${
                        isExpanded ? 'rotate-90' : ''
                      }`}
                    />
                  </div>

                  {/* Meta */}
                  <div className="flex flex-wrap items-center gap-3 text-xs text-black/40 mb-3">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3 h-3" />
                      {item.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {item.duration}
                    </span>
                  </div>

                  {/* Description */}
                  <p className="font-body text-sm text-black/50 mb-3">
                    {item.description}
                  </p>

                  {/* Expandable Impact */}
                  <div
                    className={`overflow-hidden transition-all duration-300 ${
                      isExpanded ? 'max-h-[300px] opacity-100' : 'max-h-0 opacity-0'
                    }`}
                  >
                    <div className="pt-3 border-t border-black/5">
                      <h5 className="font-heading font-medium text-black mb-2 text-sm">
                        Impact & Contributions
                      </h5>
                      <ul className="space-y-1 mb-3">
                        {item.impact.map((impact, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-black/30 mt-1.5 flex-shrink-0" />
                            <span className="font-body text-sm text-black/50">
                              {impact}
                            </span>
                          </li>
                        ))}
                      </ul>

                      {item.website && (
                        <a
                          href={item.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1 text-black/60 hover:text-black font-heading text-sm"
                        >
                          Visit Website
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Quote */}
          <div className="mt-6 p-6 bg-white rounded-xl border border-black/5">
            <blockquote className="font-body text-black/60 italic text-center">
              "Community work is not just about giving back—it's about building bridges, 
              amplifying voices, and creating spaces where everyone belongs."
            </blockquote>
            <p className="font-heading text-sm text-black/40 text-center mt-3">
              — Keiday Ali
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CommunityWork;
