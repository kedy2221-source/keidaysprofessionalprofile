import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';

gsap.registerPlugin(ScrollTrigger);

interface Project {
  id: number;
  title: string;
  role: string;
  description: string;
  fullDescription: string;
  methods: string[];
  outcomes: string[];
  image: string;
}

const projects: Project[] = [
  {
    id: 1,
    title: 'CERC Migration Research',
    role: 'Research Assistant',
    description: 'Qualitative analysis of migration patterns and settlement experiences.',
    fullDescription: 'Conducted comprehensive qualitative research on migration patterns and settlement experiences of African refugee communities in Canada. This project involved in-depth interviews with 30+ participants, policy document analysis, and the development of community-centered recommendations.',
    methods: ['In-depth Interviews', 'Policy Analysis', 'Thematic Coding', 'NVivo'],
    outcomes: [
      'Co-authored 2 research reports',
      'Presented findings at academic conference',
      'Developed community resource guide',
    ],
    image: '/images/project-migration.jpg',
  },
  {
    id: 2,
    title: 'Digital Community Building',
    role: 'UX Researcher',
    description: 'Ethnographic study of online refugee communities.',
    fullDescription: 'An ethnographic study examining how digital platforms facilitate social connection and support among refugee communities. The research explored user behaviors, platform preferences, and the role of technology in maintaining transnational relationships.',
    methods: ['Online Ethnography', 'User Interviews', 'Journey Mapping', 'Usability Testing'],
    outcomes: [
      'Identified key platform features for community support',
      'Created user personas and journey maps',
      'Developed design recommendations',
    ],
    image: '/images/project-community.jpg',
  },
  {
    id: 3,
    title: 'Policy Communication Design',
    role: 'Communication Designer',
    description: 'Visual storytelling for migration policy reports.',
    fullDescription: 'Designed visual communications and data visualizations for migration policy reports, making complex data accessible to diverse audiences. The project involved creating infographics, report layouts, and interactive visualizations.',
    methods: ['Visual Design', 'Data Visualization', 'Information Design', 'Adobe Creative Suite'],
    outcomes: [
      'Designed 5+ policy reports',
      'Created infographic series',
      'Developed visual style guide',
    ],
    image: '/images/project-policy.jpg',
  },
];

const Projects = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const [activeProject, setActiveProject] = useState<number | null>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const content = contentRef.current;
    const list = listRef.current;

    if (!section || !content || !list) return;

    // Set initial state
    gsap.set(section, { y: '100%' });

    const scrollTl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: 'top bottom',
        end: '+=200%',
        pin: true,
        scrub: 0.5,
      },
    });

    // Entrance animation
    scrollTl.fromTo(
      section,
      { y: '100%' },
      { y: '0%', ease: 'none', duration: 0.25 }
    );

    // List items reveal
    scrollTl.fromTo(
      list.querySelectorAll('.project-item'),
      { y: 80, opacity: 0 },
      { y: 0, opacity: 1, stagger: 0.05, ease: 'none', duration: 0.2 },
      0.1
    );

    // Exit animation
    scrollTl.to(
      section,
      { y: '-15%', opacity: 0.5, ease: 'none', duration: 0.15 },
      0.85
    );

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  // Mouse follow effect for hover image
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (activeProject !== null && imageRef.current) {
        const rect = sectionRef.current?.getBoundingClientRect();
        if (rect) {
          setMousePos({
            x: e.clientX - rect.left,
            y: e.clientY - rect.top,
          });
        }
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [activeProject]);

  // Animate image position
  useEffect(() => {
    if (imageRef.current && activeProject !== null) {
      gsap.to(imageRef.current, {
        x: mousePos.x - 150,
        y: mousePos.y - 100,
        duration: 0.3,
        ease: 'power2.out',
      });
    }
  }, [mousePos, activeProject]);

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="section-pinned bg-[#F3F0EA] z-30"
    >
      <div ref={contentRef} className="w-full h-full overflow-hidden">
        <div className="h-full flex flex-col px-6 md:px-12 lg:px-20 py-20">
          {/* Header */}
          <div className="mb-12">
            <span className="font-heading text-xs uppercase tracking-widest text-black/50 mb-4 block">
              Portfolio
            </span>
            <h2 className="font-heading text-display-sm font-bold text-black">
              Selected Projects
            </h2>
          </div>

          {/* Projects List */}
          <div ref={listRef} className="flex-1 flex flex-col justify-center">
            {projects.map((project, index) => (
              <div
                key={project.id}
                className="project-item group border-t border-black/10 py-6 md:py-8 cursor-pointer"
                onMouseEnter={() => setActiveProject(project.id)}
                onMouseLeave={() => setActiveProject(null)}
                onClick={() => setSelectedProject(project)}
              >
                <div className="flex items-start md:items-center justify-between gap-4 transition-transform duration-300 group-hover:translate-x-4">
                  <div className="flex items-start md:items-center gap-4 md:gap-8">
                    <span className="font-heading text-sm text-black/40 font-medium">
                      0{index + 1}
                    </span>
                    <div>
                      <h3 className="font-heading text-xl md:text-2xl lg:text-3xl font-semibold text-black group-hover:text-[#D4A373] transition-colors">
                        {project.title}
                      </h3>
                      <div className="flex flex-wrap items-center gap-2 md:gap-4 mt-2">
                        <span className="font-heading text-sm text-black/60">
                          {project.role}
                        </span>
                        <span className="hidden md:inline text-black/30">|</span>
                        <p className="font-body text-sm text-black/50 max-w-md hidden md:block">
                          {project.description}
                        </p>
                      </div>
                      <div className="flex flex-wrap gap-2 mt-3">
                        {project.methods.map((method) => (
                          <span
                            key={method}
                            className="inline-block px-3 py-1 bg-white/50 rounded-full font-heading text-xs text-black/60"
                          >
                            {method}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight className="w-6 h-6 text-black/30 group-hover:text-[#D4A373] group-hover:translate-x-1 group-hover:-translate-y-1 transition-all flex-shrink-0" />
                </div>
              </div>
            ))}
            <div className="border-t border-black/10" />
          </div>
        </div>

        {/* Floating Hover Image */}
        <div
          ref={imageRef}
          className={`absolute w-[300px] h-[200px] rounded-lg overflow-hidden shadow-lift pointer-events-none transition-opacity duration-300 ${
            activeProject !== null ? 'opacity-100' : 'opacity-0'
          }`}
          style={{ top: 0, left: 0 }}
        >
          {activeProject && (
            <img
              src={projects.find((p) => p.id === activeProject)?.image}
              alt=""
              className="w-full h-full object-cover"
            />
          )}
        </div>
      </div>

      {/* Project Detail Dialog */}
      <Dialog open={!!selectedProject} onOpenChange={() => setSelectedProject(null)}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-auto">
          {selectedProject && (
            <>
              <DialogHeader>
                <DialogTitle className="font-heading text-2xl">
                  {selectedProject.title}
                </DialogTitle>
                <DialogDescription className="font-heading text-[#D4A373]">
                  {selectedProject.role}
                </DialogDescription>
              </DialogHeader>

              <div className="mt-4">
                {/* Image */}
                <div className="rounded-xl overflow-hidden mb-6">
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    className="w-full h-48 object-cover"
                  />
                </div>

                {/* Description */}
                <div className="mb-6">
                  <h4 className="font-heading font-semibold text-gray-900 mb-2">About</h4>
                  <p className="font-body text-gray-600">{selectedProject.fullDescription}</p>
                </div>

                {/* Methods */}
                <div className="mb-6">
                  <h4 className="font-heading font-semibold text-gray-900 mb-2">Methods</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.methods.map((method) => (
                      <span
                        key={method}
                        className="px-3 py-1 bg-[#F3F0EA] text-black/70 rounded-full font-heading text-sm"
                      >
                        {method}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Outcomes */}
                <div className="mb-6">
                  <h4 className="font-heading font-semibold text-gray-900 mb-2">Key Outcomes</h4>
                  <ul className="space-y-2">
                    {selectedProject.outcomes.map((outcome, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#D4A373] mt-2 flex-shrink-0" />
                        <span className="font-body text-gray-600">{outcome}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default Projects;
