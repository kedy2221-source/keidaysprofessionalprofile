import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Globe, Send, RefreshCw, TrendingDown, Clock, Shield, MapPin } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const features = [
  {
    icon: <Send className="w-8 h-8" />,
    title: 'Africa-to-Africa Transfers',
    description: 'Send money instantly to any African country. Same-day settlement across 54 nations.',
  },
  {
    icon: <Globe className="w-8 h-8" />,
    title: 'Diaspora Remittances',
    description: 'Send money home from the US, UK, EU, Canada, and UAE at a fraction of traditional costs.',
  },
  {
    icon: <RefreshCw className="w-8 h-8" />,
    title: 'Multi-Currency Exchange',
    description: 'Competitive FX rates with transparent pricing. No hidden markups or surprise fees.',
  },
  {
    icon: <TrendingDown className="w-8 h-8" />,
    title: 'Lowest Fees in Africa',
    description: 'Up to 70% cheaper than traditional remittance services. More money reaches your loved ones.',
  },
  {
    icon: <Clock className="w-8 h-8" />,
    title: 'Instant Settlement',
    description: 'Most transfers complete within minutes, not days. Real-time tracking for every transaction.',
  },
  {
    icon: <Shield className="w-8 h-8" />,
    title: 'Regulated & Secure',
    description: 'Licensed money transfer operator with bank-grade security and compliance.',
  },
];

const corridors = [
  { from: 'United States', to: 'Nigeria', flag: '🇺🇸 → 🇳🇬' },
  { from: 'United Kingdom', to: 'Ghana', flag: '🇬🇧 → 🇬🇭' },
  { from: 'Canada', to: 'Kenya', flag: '🇨🇦 → 🇰🇪' },
  { from: 'UAE', to: 'Ethiopia', flag: '🇦🇪 → 🇪🇹' },
  { from: 'South Africa', to: 'Zimbabwe', flag: '🇿🇦 → 🇿🇼' },
  { from: 'Nigeria', to: 'Rwanda', flag: '🇳🇬 → 🇷🇼' },
];

const CrossBorder = () => {
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.feature-card',
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.features-grid',
            start: 'top 80%',
          },
        }
      );

      gsap.fromTo(
        '.corridor-item',
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          stagger: 0.05,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.corridors-grid',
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
            src="/images/cross-border-hero.jpg"
            alt="Cross-Border Transfers"
            className="w-full h-full object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-adf-black via-adf-black/80 to-transparent" />
        </div>

        <div className="relative z-10 w-full px-6 md:px-12 lg:px-20 py-20">
          <div className="max-w-3xl">
            <span className="inline-block px-4 py-2 bg-adf-gold/10 border border-adf-gold/30 rounded-full text-adf-gold text-sm mb-6">
              Cross-Border Services
            </span>
            <h1 className="text-display font-bold text-white mb-6">
              Break African <span className="adf-gold-text">Borders</span>
            </h1>
            <p className="text-xl md:text-2xl text-white/70 mb-8 leading-relaxed">
              Africa-to-Africa instant transfers and diaspora remittances at the 
              lowest fees on the continent. Connect with family and business across borders.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/open-account" className="adf-btn-primary">
                Send Money Now
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link to="/contact" className="adf-btn-outline">
                View Rates
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Fee Comparison */}
      <section className="adf-section bg-adf-black">
        <div className="w-full px-6 md:px-12 lg:px-20">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-display-sm font-bold text-white mb-4">
                Save Up to <span className="adf-gold-text">70%</span> on Fees
              </h2>
              <p className="text-white/60 max-w-2xl mx-auto">
                Africa has the world's highest remittance costs. We're changing that.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { service: 'Traditional Banks', fee: '8-12%', color: 'bg-red-500/20 text-red-400' },
                { service: 'Money Transfer Ops', fee: '5-8%', color: 'bg-yellow-500/20 text-yellow-400' },
                { service: 'ADF', fee: '1-3%', color: 'bg-adf-gold/20 text-adf-gold' },
              ].map((item, index) => (
                <div
                  key={index}
                  className={`p-8 rounded-2xl border border-white/10 ${index === 2 ? 'border-adf-gold/50 bg-adf-gold/5' : ''}`}
                >
                  <div className={`text-4xl font-bold mb-4 ${item.color.split(' ')[1]}`}>
                    {item.fee}
                  </div>
                  <div className="text-white/60">{item.service}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="adf-section bg-gradient-to-b from-adf-black to-adf-emerald/10">
        <div className="w-full px-6 md:px-12 lg:px-20">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-display-sm font-bold text-white mb-4">
                How It <span className="adf-gold-text">Works</span>
              </h2>
              <p className="text-white/60 max-w-2xl mx-auto">
                Simple, fast, and secure cross-border transfers designed for Africans.
              </p>
            </div>

            <div className="features-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="feature-card p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-adf-gold/50 transition-all group"
                >
                  <div className="w-16 h-16 rounded-xl bg-adf-gold/10 text-adf-gold flex items-center justify-center mb-6 group-hover:bg-adf-gold group-hover:text-adf-black transition-colors">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-4">{feature.title}</h3>
                  <p className="text-white/60">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Popular Corridors */}
      <section className="adf-section bg-adf-black">
        <div className="w-full px-6 md:px-12 lg:px-20">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-display-sm font-bold text-white mb-4">
                Popular <span className="adf-gold-text">Corridors</span>
              </h2>
              <p className="text-white/60 max-w-2xl mx-auto">
                Send money between these countries and many more.
              </p>
            </div>

            <div className="corridors-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {corridors.map((corridor, index) => (
                <div
                  key={index}
                  className="corridor-item flex items-center justify-between p-6 rounded-xl bg-white/5 border border-white/10 hover:border-adf-gold/50 transition-all"
                >
                  <div className="flex items-center gap-3">
                    <MapPin className="w-5 h-5 text-adf-gold" />
                    <div>
                      <div className="text-white font-medium">{corridor.from}</div>
                      <div className="text-white/50 text-sm">to {corridor.to}</div>
                    </div>
                  </div>
                  <div className="text-2xl">{corridor.flag}</div>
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
                Send Money Home Today
              </h2>
              <p className="text-white/70 text-lg mb-8 max-w-2xl mx-auto">
                Join thousands of Africans who trust ADF for their cross-border transfers. 
                More money reaches your loved ones.
              </p>
              <Link to="/open-account" className="adf-btn-primary text-lg px-10 py-4">
                Start Sending
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CrossBorder;
