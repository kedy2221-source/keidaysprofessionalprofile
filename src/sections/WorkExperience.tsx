import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Briefcase, Calendar, MapPin, ChevronRight, CheckCircle2 } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface WorkItem {
  position: string;
  organization: string;
  location: string;
  duration: string;
  type: string;
  description: string;
  achievements: string[];
}

const workItems: WorkItem[] = [
  {
    position: 'Research Assistant',
    organization: 'CERC Migration',
    location: 'Toronto, Canada',
    duration: '2022 - 2024',
    type: 'Full-time',
    description: 'Conducted qualitative research on migration and settlement experiences of refugee communities in Canada.',
    achievements: [
      'Conducted 30+ in-depth interviews with refugee communities',
      'Analyzed policy documents and produced comprehensive literature reviews',
      'Co-authored 2 research reports on digital migration experiences',
      'Presented findings at academic conferences',
    ],
  },
  {
    position: 'Research Assistant',
    organization: 'Hebrew University',
    location: 'Jerusalem, Israel',
    duration: '2021 - 2022',
    type: 'Part-time',
    description: 'Supported research on communication and digital media studies with focus on community engagement.',
    achievements: [
      'Assisted with data collection and qualitative analysis',
      'Developed visual materials for research presentations',
      'Coordinated participant recruitment and interview scheduling',
      'Managed research database and documentation',
    ],
  },
  {
    position: 'Communication Designer',
    organization: 'Freelance & Projects',
    location: 'Remote',
    duration: '2020 - Present',
    type: 'Contract',
    description: 'Design visual communications for research institutions and community organizations.',
    achievements: [
      'Created infographics and data visualizations for 10+ policy reports',
      'Designed user interfaces for community-focused applications',
      'Developed brand identities for 5+ non-profit organizations',
      'Produced visual content for social media campaigns',
    ],
  },
];

const WorkExperience = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<HTMLDivElement>(null);
  const [expandedItem, setExpandedItem] = useState<number | null>(0);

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
      items.querySelectorAll('.work-item'),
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
      id="work"
      className="section-pinned bg-white z-[60]"
    >
      <div ref={contentRef} className="w-full h-full">
        <div className="h-full flex flex-col px-6 md:px-12 lg:px-20 py-20">
          {/* Header */}
          <div className="mb-12">
            <span className="font-heading text-xs uppercase tracking-widest text-black/50 mb-4 block">
              Professional
            </span>
            <h2 className="font-heading text-display-sm font-bold text-black">
              Work Experience
            </h2>
          </div>

          {/* Work Items */}
          <div ref={itemsRef} className="flex-1 flex flex-col justify-center space-y-4">
            {workItems.map((item, index) => {
              const isExpanded = expandedItem === index;

              return (
                <div
                  key={item.position + item.organization}
                  className={`rounded-xl border transition-all duration-300 ${
                    isExpanded
                      ? 'border-black/10 shadow-lift bg-white'
                      : 'border-black/5 shadow-card bg-white hover:border-black/10'
                  }`}
                >
                  {/* Header - Always Visible */}
                  <button
                    onClick={() => setExpandedItem(isExpanded ? null : index)}
                    className="w-full px-5 py-4 flex items-center justify-between"
                  >
                    <div className="flex items-start gap-4 text-left">
                      <div className="w-12 h-12 rounded-xl bg-[#F3F0EA] flex items-center justify-center flex-shrink-0">
                        <Briefcase className="w-6 h-6 text-black/60" />
                      </div>
                      <div>
                        <h4 className="font-heading font-semibold text-black">
                          {item.position}
                        </h4>
                        <p className="font-heading text-sm text-black/60 mt-0.5">
                          {item.organization}
                        </p>
                        <div className="flex flex-wrap items-center gap-3 mt-2 text-xs text-black/40">
                          <span className="flex items-center gap-1">
                            <MapPin className="w-3 h-3" />
                            {item.location}
                          </span>
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            {item.duration}
                          </span>
                          <span className="px-2 py-0.5 bg-[#F3F0EA] rounded-full">
                            {item.type}
                          </span>
                        </div>
                      </div>
                    </div>
                    <ChevronRight
                      className={`w-5 h-5 text-black/30 transition-transform duration-300 ${
                        isExpanded ? 'rotate-90' : ''
                      }`}
                    />
                  </button>

                  {/* Expandable Content */}
                  <div
                    className={`overflow-hidden transition-all duration-300 ${
                      isExpanded ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'
                    }`}
                  >
                    <div className="px-5 pb-5 pt-2 border-t border-black/5">
                      <p className="font-body text-black/60 mb-4">
                        {item.description}
                      </p>

                      <h5 className="font-heading font-medium text-black mb-2 text-sm">
                        Key Achievements
                      </h5>
                      <ul className="space-y-2">
                        {item.achievements.map((achievement, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <CheckCircle2 className="w-4 h-4 text-black/30 mt-0.5 flex-shrink-0" />
                            <span className="font-body text-sm text-black/50">
                              {achievement}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Download Resume */}
          <div className="mt-6 flex justify-center">
            <button className="inline-flex items-center gap-2 px-6 py-3 bg-black text-white font-heading font-medium rounded-full hover:bg-black/80 transition-colors">
              <Briefcase className="w-5 h-5" />
              Download Full Resume
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WorkExperience;
