import { useEffect, useState } from 'react';
import { ArrowRight, Mail, Phone, MapPin, Linkedin, ExternalLink, BookOpen, Award, Globe, Code, Users, FileText, TrendingUp, Shield, Zap, Sparkles, Pencil, LogOut } from 'lucide-react';
import { useEdit } from '@/context/EditContext';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Home = () => {
  const { content, isEditMode, logout } = useEdit();
  const [activeExp, setActiveExp] = useState<string | null>(null);
  const [activeKimi, setActiveKimi] = useState<number | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.hero-title', { y: 100, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: 'power3.out', delay: 0.2 });
      gsap.fromTo('.hero-subtitle', { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: 'power3.out', delay: 0.4 });
      gsap.fromTo('.hero-cta', { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: 'power3.out', delay: 0.6 });
      gsap.fromTo('.hero-stats', { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: 'power3.out', delay: 0.8 });
      gsap.fromTo('.hero-photo', { scale: 0.8, opacity: 0 }, { scale: 1, opacity: 1, duration: 1.2, ease: 'power3.out', delay: 0.3 });

      gsap.fromTo('.section-animate', { y: 60, opacity: 0 }, {
        y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out',
        scrollTrigger: { trigger: '.section-animate', start: 'top 85%' },
      });
      gsap.fromTo('.exp-card', { y: 40, opacity: 0 }, {
        y: 0, opacity: 1, duration: 0.6, stagger: 0.08, ease: 'power3.out',
        scrollTrigger: { trigger: '#experience', start: 'top 80%' },
      });
      gsap.fromTo('.edu-card', { y: 40, opacity: 0 }, {
        y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: 'power3.out',
        scrollTrigger: { trigger: '#education', start: 'top 80%' },
      });
      gsap.fromTo('.kimi-card', { y: 40, opacity: 0 }, {
        y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: 'power3.out',
        scrollTrigger: { trigger: '#kimi-portfolio', start: 'top 80%' },
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <div className="min-h-screen">
      {/* Edit Mode Banner */}
      {isEditMode && (
        <div className="fixed top-20 left-0 right-0 z-[90] bg-adf-gold/20 backdrop-blur-sm border-b border-adf-gold/40">
          <div className="w-full px-6 md:px-12 lg:px-20 flex items-center justify-between h-10">
            <span className="text-adf-gold text-xs font-semibold flex items-center gap-2 font-body">
              <Pencil className="w-3 h-3" /> EDIT MODE: Changes auto-save to this browser
            </span>
            <div className="flex items-center gap-3">
              <a href="#/admin" className="text-adf-gold text-xs hover:underline font-body">Open Editor</a>
              <button onClick={logout} className="text-white/60 text-xs hover:text-red-400 flex items-center gap-1 font-body">
                <LogOut className="w-3 h-3" /> Exit
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ═══════ HERO ═══════ */}
      <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-adf-black via-adf-black/95 to-adf-green/20" />
          <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle at 30% 50%, rgba(212,168,67,0.08) 0%, transparent 50%)' }} />
        </div>
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(15)].map((_, i) => (
            <div key={i} className="absolute w-1 h-1 bg-adf-gold rounded-full animate-pulse-slow"
              style={{ left: `${Math.random() * 100}%`, top: `${Math.random() * 100}%`, animationDelay: `${Math.random() * 4}s` }} />
          ))}
        </div>

        <div className="relative z-10 w-full px-6 md:px-12 lg:px-20 pt-32 pb-20">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-center">
              {/* Photo */}
              <div className="lg:col-span-2 flex justify-center lg:justify-end">
                <div className="hero-photo relative">
                  <div className="w-64 h-64 md:w-80 md:h-80 rounded-2xl overflow-hidden border-2 border-adf-gold/40 shadow-2xl shadow-adf-gold/20">
                    <img src={content.hero.profilePhoto} alt={content.hero.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="absolute -bottom-3 -right-3 w-20 h-20 bg-adf-gold/30 rounded-xl blur-xl" />
                  <div className="absolute -top-3 -left-3 w-16 h-16 bg-adf-green/30 rounded-xl blur-xl" />
                </div>
              </div>

              {/* Content */}
              <div className="lg:col-span-3 text-center lg:text-left">
                <div className="hero-subtitle inline-flex items-center gap-2 px-4 py-2 bg-white/5 border border-adf-gold/30 rounded-full mb-6">
                  <MapPin className="w-4 h-4 text-adf-gold" />
                  <span className="text-sm text-adf-gold font-body">{content.hero.location} &bull; {content.hero.availability}</span>
                </div>

                <h1 className="hero-title text-display font-bold mb-4 font-display">
                  <span className="text-white">Keiday </span>
                  <span className="adf-gold-text">Ali</span>
                </h1>

                <p className="hero-subtitle text-lg md:text-xl text-white/70 mb-4 font-body max-w-2xl mx-auto lg:mx-0">
                  {content.hero.tagline}
                </p>

                <p className="hero-subtitle text-white/50 max-w-xl mx-auto lg:mx-0 mb-8 font-body">
                  {content.hero.description} {content.hero.description2}
                </p>

                <div className="hero-cta flex flex-wrap items-center justify-center lg:justify-start gap-4">
                  <a href="#contact" className="adf-btn-primary px-8 py-3">
                    Get in Touch
                    <ArrowRight className="w-5 h-5" />
                  </a>
                  <a href={content.contact.linkedin} target="_blank" rel="noopener noreferrer" className="adf-btn-secondary px-8 py-3">
                    <Linkedin className="w-5 h-5" />
                    LinkedIn
                  </a>
                </div>

                <div className={`hero-stats grid grid-cols-4 gap-6 mt-12 pt-8 border-t border-white/10 ${isEditMode ? 'mt-16' : ''}`}>
                  {content.hero.stats.map((stat, i) => (
                    <div key={i} className="text-center lg:text-left">
                      <div className="text-2xl md:text-3xl font-bold adf-gold-text font-display mb-1">{stat.value}</div>
                      <div className="text-xs text-white/50 font-body">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════ ABOUT ═══════ */}
      <section id="about" className="adf-section bg-adf-black">
        <div className="w-full px-6 md:px-12 lg:px-20">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
              <div className="section-animate">
                <span className="inline-block px-4 py-2 bg-adf-gold/10 border border-adf-gold/30 rounded-full text-adf-gold text-sm mb-6 font-body">{content.about.subtitle}</span>
                <h2 className="text-display-sm font-bold text-white mb-6 font-display">
                  {content.about.title.split(' ').slice(0, -1).join(' ')} <span className="adf-gold-text">{content.about.title.split(' ').pop()}</span>
                </h2>
                <p className="text-white/70 leading-relaxed mb-4 font-body">{content.about.paragraph1}</p>
                <p className="text-white/70 leading-relaxed mb-6 font-body">{content.about.paragraph2}</p>
                <div className="grid grid-cols-2 gap-3">
                  {content.about.coreCompetencies.slice(0, 4).map((comp, i) => (
                    <div key={i} className="flex items-center gap-2 text-white/60 text-sm font-body">
                      <Zap className="w-4 h-4 text-adf-gold flex-shrink-0" />
                      <span>{comp}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="section-animate space-y-3">
                <h3 className="text-xl font-semibold text-white mb-4 font-display">Core Competencies</h3>
                {content.about.coreCompetencies.map((comp, i) => (
                  <div key={i} className="flex items-center gap-3 p-3 bg-white/5 rounded-lg border border-white/10">
                    <div className="w-2 h-2 rounded-full bg-adf-gold flex-shrink-0" />
                    <span className="text-white/70 text-sm font-body">{comp}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════ EXPERIENCE ═══════ */}
      <section id="experience" className="adf-section bg-gradient-to-b from-adf-black to-adf-green/10">
        <div className="w-full px-6 md:px-12 lg:px-20">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <span className="inline-block px-4 py-2 bg-adf-green/10 border border-adf-green/30 rounded-full text-adf-green text-sm mb-6 font-body">Professional Experience</span>
              <h2 className="text-display-sm font-bold text-white mb-4 font-display">Work <span className="adf-gold-text">History</span></h2>
              <p className="text-white/60 max-w-2xl mx-auto font-body">A decade of dedicated work in nonprofit, research, and advocacy settings across Israel and Canada.</p>
            </div>
            <div className="space-y-4">
              {content.experience.map((exp) => (
                <div key={exp.id} className="exp-card">
                  <button onClick={() => setActiveExp(activeExp === exp.id ? null : exp.id)}
                    className={`w-full text-left p-6 rounded-xl border transition-all duration-300 ${activeExp === exp.id ? 'bg-white/10 border-adf-gold/50' : 'bg-white/5 border-white/10 hover:border-white/20'}`}>
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
                      <div>
                        <h3 className="text-lg font-bold text-white font-display">{exp.role}</h3>
                        <p className="text-adf-gold text-sm font-body">{exp.org}</p>
                      </div>
                      <div className="flex items-center gap-3 text-white/50 text-sm font-body">
                        <span>{exp.period}</span>
                        <span className="px-2 py-1 bg-white/5 rounded text-xs">{exp.type}</span>
                      </div>
                    </div>
                  </button>
                  {activeExp === exp.id && (
                    <div className="mt-2 p-6 bg-white/5 rounded-xl border border-white/10">
                      <ul className="space-y-2">
                        {exp.bullets.map((bullet, i) => (
                          <li key={i} className="flex items-start gap-3 text-white/70 text-sm font-body">
                            <span className="w-1.5 h-1.5 rounded-full bg-adf-gold mt-1.5 flex-shrink-0" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════ EDUCATION ═══════ */}
      <section id="education" className="adf-section bg-adf-black">
        <div className="w-full px-6 md:px-12 lg:px-20">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <span className="inline-block px-4 py-2 bg-adf-gold/10 border border-adf-gold/30 rounded-full text-adf-gold text-sm mb-6 font-body">Education & Training</span>
              <h2 className="text-display-sm font-bold text-white mb-4 font-display">Academic <span className="adf-gold-text">Credentials</span></h2>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
              {content.education.map((edu, i) => (
                <div key={i} className="edu-card p-8 rounded-2xl bg-white/5 border border-white/10">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-12 h-12 rounded-xl bg-adf-gold/10 flex items-center justify-center flex-shrink-0">
                      <BookOpen className="w-6 h-6 text-adf-gold" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white font-display">{edu.degree}</h3>
                      <p className="text-adf-gold text-sm font-body">{edu.school}</p>
                      <p className="text-white/50 text-xs font-body">{edu.location} &bull; {edu.period}</p>
                    </div>
                  </div>
                  {edu.gpa && (
                    <div className="mb-4 px-3 py-1.5 bg-adf-gold/10 rounded-lg inline-block">
                      <span className="text-adf-gold text-sm font-semibold font-body">GPA: {edu.gpa}</span>
                    </div>
                  )}
                  <ul className="space-y-2">
                    {edu.details.map((detail, j) => (
                      <li key={j} className="flex items-start gap-2 text-white/60 text-sm font-body">
                        <span className="w-1 h-1 rounded-full bg-adf-green mt-1.5 flex-shrink-0" />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div>
              <h3 className="text-xl font-semibold text-white mb-6 font-display text-center">Certifications & Professional Development</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {content.certifications.map((cert, i) => (
                  <div key={i} className="edu-card flex items-start gap-4 p-5 bg-white/5 rounded-xl border border-white/10">
                    <div className="w-10 h-10 rounded-lg bg-adf-green/20 flex items-center justify-center flex-shrink-0">
                      <Award className="w-5 h-5 text-adf-green" />
                    </div>
                    <div>
                      <h4 className="text-white font-semibold text-sm font-display">{cert.name}</h4>
                      <p className="text-adf-gold text-xs font-body">{cert.issuer} &bull; {cert.year}</p>
                      <p className="text-white/50 text-xs mt-1 font-body">{cert.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════ RESEARCH ═══════ */}
      <section id="research" className="adf-section bg-gradient-to-b from-adf-black to-adf-green/10">
        <div className="w-full px-6 md:px-12 lg:px-20">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <span className="inline-block px-4 py-2 bg-adf-green/10 border border-adf-green/30 rounded-full text-adf-green text-sm mb-6 font-body">{content.research.subtitle}</span>
              <h2 className="text-display-sm font-bold text-white mb-4 font-display">Academic <span className="adf-gold-text">Research</span></h2>
            </div>
            <div className="section-animate p-8 rounded-2xl bg-white/5 border border-adf-gold/30 mb-12">
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 rounded-xl bg-adf-gold/10 flex items-center justify-center flex-shrink-0">
                  <FileText className="w-7 h-7 text-adf-gold" />
                </div>
                <div>
                  <span className="text-adf-gold text-sm font-semibold font-body">Major Research Paper &bull; 2025</span>
                  <h3 className="text-xl font-bold text-white mt-1 mb-2 font-display">{content.research.publicationTitle}</h3>
                  <p className="text-white/60 text-sm mb-3 font-body">{content.research.publicationMeta}</p>
                  <p className="text-white/50 text-sm font-body">{content.research.publicationPresented}</p>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="section-animate">
                <h3 className="text-xl font-semibold text-white mb-4 font-display flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-adf-gold" /> Research Interests
                </h3>
                <div className="space-y-2">
                  {content.research.researchInterests.map((ri, i) => (
                    <div key={i} className="flex items-center gap-3 p-3 bg-white/5 rounded-lg border border-white/10">
                      <span className="w-2 h-2 rounded-full bg-adf-gold flex-shrink-0" />
                      <span className="text-white/70 text-sm font-body">{ri}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="section-animate">
                <h3 className="text-xl font-semibold text-white mb-4 font-display flex items-center gap-2">
                  <Users className="w-5 h-5 text-adf-green" /> Teaching Interests
                </h3>
                <div className="space-y-2">
                  {content.research.teachingInterests.map((ti, i) => (
                    <div key={i} className="flex items-center gap-3 p-3 bg-white/5 rounded-lg border border-white/10">
                      <span className="w-2 h-2 rounded-full bg-adf-green flex-shrink-0" />
                      <span className="text-white/70 text-sm font-body">{ti}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════ SKILLS ═══════ */}
      <section id="skills" className="adf-section bg-adf-black">
        <div className="w-full px-6 md:px-12 lg:px-20">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <span className="inline-block px-4 py-2 bg-adf-gold/10 border border-adf-gold/30 rounded-full text-adf-gold text-sm mb-6 font-body">Expertise</span>
              <h2 className="text-display-sm font-bold text-white mb-4 font-display">Skills & <span className="adf-gold-text">Languages</span></h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
              <div className="section-animate p-6 rounded-2xl bg-white/5 border border-white/10">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-lg bg-adf-gold/10 flex items-center justify-center">
                    <Code className="w-5 h-5 text-adf-gold" />
                  </div>
                  <h3 className="text-lg font-semibold text-white font-display">Technical Skills</h3>
                </div>
                <div className="space-y-3">
                  {content.skills.technicalSkills.map((skill, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-adf-gold" />
                      <span className="text-white/70 text-sm font-body">{skill}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="section-animate p-6 rounded-2xl bg-white/5 border border-white/10">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-lg bg-adf-green/20 flex items-center justify-center">
                    <Globe className="w-5 h-5 text-adf-green" />
                  </div>
                  <h3 className="text-lg font-semibold text-white font-display">Languages</h3>
                </div>
                <div className="space-y-3">
                  {content.skills.languages.map((lang, i) => (
                    <div key={i} className="flex items-center justify-between">
                      <span className="text-white/70 text-sm font-body">{lang.name}</span>
                      <span className={`text-xs px-2 py-1 rounded-full font-body ${
                        lang.level === 'Native' ? 'bg-adf-gold/20 text-adf-gold' :
                        lang.level === 'Fluent' ? 'bg-adf-green/20 text-adf-green' :
                        'bg-white/10 text-white/50'
                      }`}>{lang.level}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="section-animate p-6 rounded-2xl bg-white/5 border border-white/10">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center">
                    <Shield className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-white font-display">Research Methods</h3>
                </div>
                <div className="space-y-3">
                  {content.skills.researchMethods.map((method, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-white/50" />
                      <span className="text-white/70 text-sm font-body">{method}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════ KIMI K AI PORTFOLIO ═══════ */}
      <section id="kimi-portfolio" className="adf-section bg-gradient-to-b from-adf-black to-adf-gold/5">
        <div className="w-full px-6 md:px-12 lg:px-20">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <span className="inline-flex items-center gap-2 px-4 py-2 bg-adf-gold/10 border border-adf-gold/30 rounded-full text-adf-gold text-sm mb-6 font-body">
                <Sparkles className="w-4 h-4" /> Built with Kimi K AI
              </span>
              <h2 className="text-display-sm font-bold text-white mb-4 font-display">AI-Powered <span className="adf-gold-text">Portfolio</span></h2>
              <p className="text-white/60 max-w-2xl mx-auto font-body">
                Websites and digital platforms I created using Kimi K AI, demonstrating my ability to leverage cutting-edge AI tools for rapid, professional web development.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {content.kimiPortfolio.map((project, i) => (
                <a key={i} href={project.url} target="_blank" rel="noopener noreferrer"
                  className={`kimi-card group relative p-8 rounded-2xl border transition-all duration-500 ${
                    activeKimi === i ? 'border-adf-gold bg-adf-gold/5 shadow-glow' : 'border-white/10 bg-white/5 hover:border-adf-gold/50'
                  }`}
                  onMouseEnter={() => setActiveKimi(i)} onMouseLeave={() => setActiveKimi(null)}>
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-adf-gold/10 flex items-center justify-center group-hover:bg-adf-gold group-hover:text-adf-black transition-colors">
                      <Code className="w-6 h-6 text-adf-gold group-hover:text-adf-black" />
                    </div>
                    <ExternalLink className="w-5 h-5 text-white/30 group-hover:text-adf-gold transition-colors" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-adf-gold transition-colors font-display">{project.title}</h3>
                  <p className="text-white/60 text-sm mb-4 font-body">{project.description}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag, j) => (
                      <span key={j} className="px-2 py-1 bg-white/5 border border-white/10 rounded text-xs text-white/50 font-body">{tag}</span>
                    ))}
                  </div>
                  <div className="flex items-center gap-2 text-adf-gold text-sm font-medium font-body">
                    <span>Visit Website</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════ CONTACT ═══════ */}
      <section id="contact" className="adf-section bg-adf-black">
        <div className="w-full px-6 md:px-12 lg:px-20">
          <div className="max-w-4xl mx-auto text-center">
            <div className="p-12 md:p-16 rounded-3xl bg-gradient-to-br from-adf-gold/20 to-adf-green/20 border border-adf-gold/30">
              <h2 className="text-display-sm font-bold text-white mb-6 font-display">{content.contact.heading.split(' ').slice(0, -1).join(' ')} <span className="adf-gold-text">{content.contact.heading.split(' ').pop()}</span></h2>
              <p className="text-white/70 text-lg mb-8 max-w-2xl mx-auto font-body">{content.contact.description}</p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                <div className="flex flex-col items-center gap-3 p-4 bg-white/5 rounded-xl border border-white/10">
                  <Mail className="w-6 h-6 text-adf-gold" />
                  <span className="text-white font-medium text-sm font-body">{content.contact.email}</span>
                </div>
                <div className="flex flex-col items-center gap-3 p-4 bg-white/5 rounded-xl border border-white/10">
                  <Phone className="w-6 h-6 text-adf-gold" />
                  <span className="text-white font-medium text-sm font-body">{content.contact.phone}</span>
                </div>
                <div className="flex flex-col items-center gap-3 p-4 bg-white/5 rounded-xl border border-white/10">
                  <MapPin className="w-6 h-6 text-adf-gold" />
                  <span className="text-white font-medium text-sm font-body">{content.contact.location}</span>
                </div>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-4">
                <a href={`mailto:${content.contact.email}`} className="adf-btn-primary text-lg px-10 py-4">
                  <Mail className="w-5 h-5" /> Send Email
                </a>
                <a href={content.contact.linkedin} target="_blank" rel="noopener noreferrer" className="adf-btn-secondary text-lg px-10 py-4">
                  <Linkedin className="w-5 h-5" /> Connect on LinkedIn
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
