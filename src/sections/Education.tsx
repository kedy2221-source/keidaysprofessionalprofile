import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { GraduationCap, Calendar, MapPin, Award, BookOpen, CheckCircle } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  year: string;
  details: string[];
  thesis?: string;
}

const educationItems: EducationItem[] = [
  {
    degree: 'MA in Immigration & Settlement Studies',
    institution: 'Toronto Metropolitan University',
    location: 'Toronto, Canada',
    year: '2022 - 2024',
    details: [
      'Graduate Research Fellowship recipient',
      'Focus on digital communities and migration experiences',
      'Coursework in qualitative methods and policy analysis',
    ],
    thesis: 'Digital Communities and Migration Experiences: An Ethnographic Study',
  },
  {
    degree: 'BA in Communications',
    institution: 'Reichman University (IDC Herzliya)',
    location: 'Herzliya, Israel',
    year: '2018 - 2022',
    details: [
      'Specialization in Interactive Communication Design & Analysis',
      'Excellence in Communication Design award',
      'Dean\'s List recognition',
    ],
    thesis: 'Digital Platforms and Community Building Among Refugee Populations',
  },
];

const certifications = [
  {
    name: 'TCPS2: Ethical Conduct for Research',
    provider: 'Canadian Research Ethics Board',
    year: '2023',
    description: 'Tri-Council Policy Statement certification for research involving humans',
  },
  {
    name: 'UX Research Certificate',
    provider: 'Stanford Online',
    year: '2022',
    description: 'User Experience Research Methods and Strategy',
  },
  {
    name: 'Data Visualization Certificate',
    provider: 'Columbia University',
    year: '2022',
    description: 'Advanced data visualization and storytelling techniques',
  },
  {
    name: 'Peace & Conflict Studies',
    provider: 'YaLa Peace Institute',
    year: '2021',
    description: 'Leadership program for peace and reconciliation',
  },
];

const Education = () => {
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
      items.querySelectorAll('.edu-item'),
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
      id="education"
      className="section-pinned bg-[#F3F0EA] z-50"
    >
      <div ref={contentRef} className="w-full h-full">
        <div className="h-full flex flex-col px-6 md:px-12 lg:px-20 py-20">
          {/* Header */}
          <div className="mb-12">
            <span className="font-heading text-xs uppercase tracking-widest text-black/50 mb-4 block">
              Background
            </span>
            <h2 className="font-heading text-display-sm font-bold text-black">
              Education & Training
            </h2>
          </div>

          {/* Content */}
          <div ref={itemsRef} className="flex-1 flex flex-col justify-center">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Degrees */}
              <div>
                <h3 className="edu-item font-heading font-semibold text-black mb-4 flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-black/50" />
                  Academic Degrees
                </h3>
                <div className="space-y-4">
                  {educationItems.map((item) => (
                    <div
                      key={item.degree}
                      className="edu-item p-5 bg-white rounded-xl border border-black/5"
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h4 className="font-heading font-semibold text-black">
                            {item.degree}
                          </h4>
                          <p className="font-heading text-sm text-black/60 mt-1">
                            {item.institution}
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-4 mb-3 text-sm text-black/40">
                        <span className="flex items-center gap-1">
                          <MapPin className="w-4 h-4" />
                          {item.location}
                        </span>
                        <span className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          {item.year}
                        </span>
                      </div>

                      {item.thesis && (
                        <div className="mb-3 p-3 bg-[#F3F0EA] rounded-lg">
                          <span className="font-heading text-xs text-black/40 uppercase tracking-wider">
                            Thesis/MRP
                          </span>
                          <p className="font-body text-sm text-black/70 mt-1">
                            {item.thesis}
                          </p>
                        </div>
                      )}

                      <ul className="space-y-1">
                        {item.details.map((detail, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <CheckCircle className="w-4 h-4 text-black/30 mt-0.5 flex-shrink-0" />
                            <span className="font-body text-sm text-black/60">{detail}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {/* Certifications */}
              <div>
                <h3 className="edu-item font-heading font-semibold text-black mb-4 flex items-center gap-2">
                  <Award className="w-5 h-5 text-black/50" />
                  Certifications
                </h3>
                <div className="space-y-3">
                  {certifications.map((cert) => (
                    <div
                      key={cert.name}
                      className="edu-item p-4 bg-white rounded-xl border border-black/5 hover:border-black/10 transition-colors"
                    >
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <h4 className="font-heading font-medium text-black">
                          {cert.name}
                        </h4>
                        <span className="px-2 py-1 bg-[#F3F0EA] text-black/50 rounded-md font-heading text-xs flex-shrink-0">
                          {cert.year}
                        </span>
                      </div>
                      <p className="font-heading text-sm text-black/50 mb-1">
                        {cert.provider}
                      </p>
                      <p className="font-body text-xs text-black/40">
                        {cert.description}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Download Transcripts */}
                <div className="edu-item mt-6 p-4 bg-white rounded-xl border border-black/5">
                  <h4 className="font-heading font-medium text-black mb-3">
                    Academic Documents
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    <button className="inline-flex items-center gap-2 px-4 py-2 bg-black text-white rounded-lg font-heading text-sm hover:bg-black/80 transition-colors">
                      <Award className="w-4 h-4" />
                      Download Transcripts
                    </button>
                    <button className="inline-flex items-center gap-2 px-4 py-2 border border-black/20 rounded-lg font-heading text-sm hover:bg-black/5 transition-colors">
                      <GraduationCap className="w-4 h-4" />
                      Degree Certificates
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
