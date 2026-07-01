import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Heart, Users, GraduationCap, Sparkles, TrendingUp, Globe, HandHeart } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const programs = [
  {
    icon: <Heart className="w-8 h-8" />,
    title: 'Refugee & Newcomer Banking',
    description: 'Banking access for refugees and newcomers without traditional documentation. Build a financial foundation in your new home.',
  },
  {
    icon: <GraduationCap className="w-8 h-8" />,
    title: 'Financial Literacy',
    description: 'Free educational resources and workshops to help Africans understand and manage their finances better.',
  },
  {
    icon: <Users className="w-8 h-8" />,
    title: 'Women in Business',
    description: 'Microfinance programs, mentorship, and business support specifically for African women entrepreneurs.',
  },
  {
    icon: <Sparkles className="w-8 h-8" />,
    title: 'Youth Entrepreneurship',
    description: 'Grants, training, and banking support for young African entrepreneurs building the future.',
  },
];

const impactStats = [
  { value: '50,000+', label: 'Refugees Banked' },
  { value: '100,000+', label: 'Financial Literacy Graduates' },
  { value: '25,000+', label: 'Women Entrepreneurs Supported' },
  { value: '10,000+', label: 'Youth Grants Awarded' },
];

const testimonials = [
  {
    quote: "ADF gave me a bank account when no one else would. As a refugee, I finally have access to financial services.",
    author: "Amina K.",
    location: "Formerly Sudan, now Canada",
  },
  {
    quote: "The women's microfinance program helped me start my business. Today I employ 12 people.",
    author: "Grace O.",
    location: "Nigeria",
  },
  {
    quote: "ADF's financial literacy course changed my life. I now understand how to save and invest.",
    author: "David M.",
    location: "Kenya",
  },
];

const SocialImpact = () => {
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.program-card',
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.programs-grid',
            start: 'top 80%',
          },
        }
      );

      gsap.fromTo(
        '.impact-stat',
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.impact-stats',
            start: 'top 80%',
          },
        }
      );
    }, pageRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={pageRef} className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative min-h-[70vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/images/social-impact-hero.jpg"
            alt="Social Impact"
            className="w-full h-full object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-adf-black via-adf-black/80 to-transparent" />
        </div>

        <div className="relative z-10 w-full px-6 md:px-12 lg:px-20 py-20">
          <div className="max-w-3xl">
            <span className="inline-block px-4 py-2 bg-adf-gold/10 border border-adf-gold/30 rounded-full text-adf-gold text-sm mb-6">
              Banking with Conscience
            </span>
            <h1 className="text-display font-bold text-white mb-6">
              Banking for <span className="adf-gold-text">Impact</span>
            </h1>
            <p className="text-xl md:text-2xl text-white/70 mb-8 leading-relaxed">
              We believe banking should empower communities, not just process transactions. 
              Our social impact programs are designed to uplift those who need it most.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/open-account" className="adf-btn-primary">
                Join the Movement
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link to="/contact" className="adf-btn-outline">
                Partner With Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Stats */}
      <section className="adf-section bg-adf-black">
        <div className="w-full px-6 md:px-12 lg:px-20">
          <div className="max-w-6xl mx-auto">
            <div className="impact-stats grid grid-cols-2 lg:grid-cols-4 gap-6">
              {impactStats.map((stat, index) => (
                <div
                  key={index}
                  className="impact-stat p-8 rounded-2xl bg-white/5 border border-white/10 text-center"
                >
                  <div className="text-4xl md:text-5xl font-bold adf-gold-text mb-2">
                    {stat.value}
                  </div>
                  <div className="text-white/60 text-sm">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Programs Grid */}
      <section className="adf-section bg-gradient-to-b from-adf-black to-adf-emerald/10">
        <div className="w-full px-6 md:px-12 lg:px-20">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-display-sm font-bold text-white mb-4">
                Our <span className="adf-gold-text">Programs</span>
              </h2>
              <p className="text-white/60 max-w-2xl mx-auto">
                initiatives designed to create lasting change across Africa and the diaspora.
              </p>
            </div>

            <div className="programs-grid grid grid-cols-1 md:grid-cols-2 gap-6">
              {programs.map((program, index) => (
                <div
                  key={index}
                  className="program-card p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-adf-gold/50 transition-all group"
                >
                  <div className="w-16 h-16 rounded-xl bg-adf-gold/10 text-adf-gold flex items-center justify-center mb-6 group-hover:bg-adf-gold group-hover:text-adf-black transition-colors">
                    {program.icon}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-4">{program.title}</h3>
                  <p className="text-white/60">{program.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Founder Story */}
      <section className="adf-section bg-adf-black">
        <div className="w-full px-6 md:px-12 lg:px-20">
          <div className="max-w-5xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              {/* Left - Story */}
              <div>
                <span className="inline-block px-4 py-2 bg-adf-gold/10 text-adf-gold text-sm rounded-full mb-6">
                  Founder Story
                </span>
                <h2 className="text-display-sm font-bold text-white mb-6">
                  From <span className="adf-gold-text">Refugee</span> to Founder
                </h2>
                <p className="text-white/70 text-lg mb-6">
                  Keiday Ali's journey from fleeing Darfur to establishing ADF reflects 
                  the resilience and determination of the African spirit. After navigating 
                  new beginnings in Israel and Toronto, he founded ADF with a singular mission: 
                  to empower the African diaspora through accessible financial services.
                </p>
                <p className="text-white/70 text-lg mb-8">
                  "I started ADF because I know what it's like to be excluded from the 
                  financial system. Every African deserves access to banking that understands 
                  their journey and supports their dreams."
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-adf-gold flex items-center justify-center">
                    <span className="text-adf-black font-bold">KA</span>
                  </div>
                  <div>
                    <div className="text-white font-semibold">Keiday Ali</div>
                    <div className="text-white/50 text-sm">Founder & CEO, ADF</div>
                  </div>
                </div>
              </div>

              {/* Right - Values */}
              <div className="space-y-6">
                {[
                  { icon: <HandHeart />, title: 'Empowerment', desc: 'Supporting communities to rise' },
                  { icon: <Globe />, title: 'Unity', desc: 'Connecting Africans everywhere' },
                  { icon: <TrendingUp />, title: 'Growth', desc: 'Building economic prosperity' },
                ].map((value, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-4 p-6 rounded-xl bg-white/5 border border-white/10"
                  >
                    <div className="w-12 h-12 rounded-lg bg-adf-gold/10 text-adf-gold flex items-center justify-center flex-shrink-0">
                      {value.icon}
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-white mb-1">{value.title}</h4>
                      <p className="text-white/60">{value.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="adf-section bg-adf-black">
        <div className="w-full px-6 md:px-12 lg:px-20">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-display-sm font-bold text-white mb-4">
                Stories of <span className="adf-gold-text">Impact</span>
              </h2>
              <p className="text-white/60 max-w-2xl mx-auto">
                Real people, real change. Hear from those whose lives have been transformed.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {testimonials.map((testimonial, index) => (
                <div
                  key={index}
                  className="p-8 rounded-2xl bg-white/5 border border-white/10"
                >
                  <div className="text-adf-gold text-4xl mb-4">"</div>
                  <p className="text-white/80 mb-6 italic">{testimonial.quote}</p>
                  <div>
                    <div className="text-white font-semibold">{testimonial.author}</div>
                    <div className="text-white/50 text-sm">{testimonial.location}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="adf-section bg-adf-black">
        <div className="w-full px-6 md:px-12 lg:px-20">
          <div className="max-w-4xl mx-auto text-center">
            <div className="p-12 rounded-3xl bg-gradient-to-br from-adf-gold/20 to-adf-emerald/20 border border-adf-gold/30">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                Be Part of the Change
              </h2>
              <p className="text-white/70 text-lg mb-8 max-w-2xl mx-auto">
                Whether you're looking for banking services or want to partner with us 
                on social impact initiatives, we'd love to hear from you.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-4">
                <Link to="/open-account" className="adf-btn-primary text-lg px-10 py-4">
                  Open Account
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link to="/contact" className="adf-btn-outline text-lg px-10 py-4">
                  Partner With Us
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default SocialImpact;
