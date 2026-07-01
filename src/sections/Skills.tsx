import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronRight, Star } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface SkillCategory {
  title: string;
  skills: { name: string; level: number }[];
}

const skillCategories: SkillCategory[] = [
  {
    title: 'Research Methods',
    skills: [
      { name: 'Qualitative Interviews', level: 95 },
      { name: 'Online Ethnography', level: 90 },
      { name: 'Policy Analysis', level: 85 },
      { name: 'Focus Groups', level: 88 },
      { name: 'Case Study Research', level: 92 },
      { name: 'Participatory Methods', level: 80 },
    ],
  },
  {
    title: 'Technical Skills',
    skills: [
      { name: 'Data Visualization', level: 90 },
      { name: 'NVivo / Atlas.ti', level: 85 },
      { name: 'Figma & Design Tools', level: 88 },
      { name: 'SPSS / R (Basic)', level: 70 },
      { name: 'Adobe Creative Suite', level: 82 },
      { name: 'UX Research Tools', level: 85 },
    ],
  },
  {
    title: 'Communication',
    skills: [
      { name: 'Visual Storytelling', level: 92 },
      { name: 'Report Writing', level: 90 },
      { name: 'Academic Publishing', level: 85 },
      { name: 'Presentation Design', level: 88 },
      { name: 'Stakeholder Engagement', level: 87 },
      { name: 'Community Outreach', level: 90 },
    ],
  },
  {
    title: 'Languages',
    skills: [
      { name: 'English', level: 100 },
      { name: 'Arabic', level: 95 },
      { name: 'Fur', level: 100 },
      { name: 'Beria/Zaghawa', level: 95 },
      { name: 'Hebrew', level: 85 },
    ],
  },
];

const Skills = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const [expandedCategory, setExpandedCategory] = useState<string | null>('Research Methods');

  useEffect(() => {
    const section = sectionRef.current;
    const content = contentRef.current;
    const cards = cardsRef.current;

    if (!section || !content || !cards) return;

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

    // Cards reveal
    scrollTl.fromTo(
      cards.querySelectorAll('.skill-card'),
      { y: 60, opacity: 0 },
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

  const toggleCategory = (title: string) => {
    setExpandedCategory(expandedCategory === title ? null : title);
  };

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="section-pinned bg-white z-40"
    >
      <div ref={contentRef} className="w-full h-full">
        <div className="h-full flex flex-col px-6 md:px-12 lg:px-20 py-20">
          {/* Header */}
          <div className="mb-12">
            <span className="font-heading text-xs uppercase tracking-widest text-black/50 mb-4 block">
              Expertise
            </span>
            <h2 className="font-heading text-display-sm font-bold text-black">
              Skills & Methods
            </h2>
          </div>

          {/* Skills Grid */}
          <div
            ref={cardsRef}
            className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 content-center"
          >
            {skillCategories.map((category) => {
              const isExpanded = expandedCategory === category.title;

              return (
                <div
                  key={category.title}
                  className={`skill-card rounded-xl border overflow-hidden transition-all duration-300 ${
                    isExpanded ? 'shadow-lift border-black/10' : 'shadow-card border-black/5'
                  }`}
                >
                  {/* Category Header */}
                  <button
                    onClick={() => toggleCategory(category.title)}
                    className="w-full px-5 py-4 flex items-center justify-between bg-[#F3F0EA] hover:opacity-90 transition-opacity"
                  >
                    <div className="flex items-center gap-3">
                      <h3 className="font-heading font-semibold text-black">
                        {category.title}
                      </h3>
                      <span className="px-2 py-0.5 bg-white rounded-full font-heading text-xs text-black/50">
                        {category.skills.length}
                      </span>
                    </div>
                    <ChevronRight
                      className={`w-5 h-5 text-black/40 transition-transform duration-300 ${
                        isExpanded ? 'rotate-90' : ''
                      }`}
                    />
                  </button>

                  {/* Skills List */}
                  <div
                    className={`overflow-hidden transition-all duration-300 ${
                      isExpanded ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'
                    }`}
                  >
                    <div className="p-5 space-y-4">
                      {category.skills.map((skill) => (
                        <div key={skill.name}>
                          <div className="flex items-center justify-between mb-1">
                            <span className="font-heading text-sm text-black/70">
                              {skill.name}
                            </span>
                            <div className="flex items-center gap-1">
                              {[...Array(5)].map((_, i) => (
                                <Star
                                  key={i}
                                  className={`w-3 h-3 ${
                                    i < Math.ceil(skill.level / 20)
                                      ? 'text-[#D4A373] fill-[#D4A373]'
                                      : 'text-black/10'
                                  }`}
                                />
                              ))}
                            </div>
                          </div>
                          <div className="w-full h-2 bg-black/5 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-black transition-all duration-500"
                              style={{ width: `${skill.level}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
