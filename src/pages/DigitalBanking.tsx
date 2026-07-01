import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Smartphone, Wallet, CreditCard, PiggyBank, Shield, Globe } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const features = [
  {
    icon: <Smartphone className="w-8 h-8" />,
    title: 'Zero-Fee Digital Accounts',
    description: 'Open a fully digital account in minutes with no monthly fees, no minimum balance requirements, and no hidden charges.',
  },
  {
    icon: <Wallet className="w-8 h-8" />,
    title: 'Multi-Currency Wallets',
    description: 'Hold, send, and receive in USD, EUR, GBP, and major African currencies all in one account.',
  },
  {
    icon: <CreditCard className="w-8 h-8" />,
    title: 'Virtual & Physical Cards',
    description: 'Instant virtual cards for online purchases and premium physical cards delivered to your door.',
  },
  {
    icon: <PiggyBank className="w-8 h-8" />,
    title: 'Savings & Investment',
    description: 'Earn competitive interest on savings and access curated investment opportunities across Africa.',
  },
  {
    icon: <Shield className="w-8 h-8" />,
    title: 'Bank-Grade Security',
    description: '256-bit encryption, biometric authentication, and 24/7 fraud monitoring protect your money.',
  },
  {
    icon: <Globe className="w-8 h-8" />,
    title: 'Global Access',
    description: 'Access your account from anywhere in the world with our mobile app and web platform.',
  },
];

const benefits = [
  'No monthly account fees',
  'Free domestic transfers',
  'Competitive FX rates',
  'Instant notifications',
  'Bill payments & airtime',
  'QR code payments',
];

const DigitalBanking = () => {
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
    }, pageRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={pageRef} className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative min-h-[70vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/images/digital-banking-hero.jpg"
            alt="Digital Banking"
            className="w-full h-full object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-adf-black via-adf-black/80 to-transparent" />
        </div>

        <div className="relative z-10 w-full px-6 md:px-12 lg:px-20 py-20">
          <div className="max-w-3xl">
            <span className="inline-block px-4 py-2 bg-adf-gold/10 border border-adf-gold/30 rounded-full text-adf-gold text-sm mb-6">
              Core Service
            </span>
            <h1 className="text-display font-bold text-white mb-6">
              Digital <span className="adf-gold-text">Banking</span>
            </h1>
            <p className="text-xl md:text-2xl text-white/70 mb-8 leading-relaxed">
              Financial inclusion at scale. Zero-fee digital accounts designed for 
              Africans everywhere — on the continent and in the diaspora.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/open-account" className="adf-btn-primary">
                Open Account
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link to="/contact" className="adf-btn-outline">
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="adf-section bg-adf-black">
        <div className="w-full px-6 md:px-12 lg:px-20">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-display-sm font-bold text-white mb-4">
                Everything You <span className="adf-gold-text">Need</span>
              </h2>
              <p className="text-white/60 max-w-2xl mx-auto">
                A complete suite of digital banking tools designed for modern Africans.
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

      {/* Benefits Section */}
      <section className="adf-section bg-gradient-to-b from-adf-black to-adf-emerald/10">
        <div className="w-full px-6 md:px-12 lg:px-20">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              {/* Left - Content */}
              <div>
                <h2 className="text-display-sm font-bold text-white mb-6">
                  Why Choose ADF <span className="adf-gold-text">Digital</span>?
                </h2>
                <p className="text-white/70 text-lg mb-8">
                  We built our digital banking platform from the ground up with 
                  African users in mind. No hidden fees, no complicated processes — 
                  just straightforward banking that works.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {benefits.map((benefit, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <div className="w-6 h-6 rounded-full bg-adf-gold/20 flex items-center justify-center flex-shrink-0">
                        <Check className="w-4 h-4 text-adf-gold" />
                      </div>
                      <span className="text-white/80">{benefit}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-10">
                  <Link to="/open-account" className="adf-btn-primary">
                    Get Started Today
                    <ArrowRight className="w-5 h-5" />
                  </Link>
                </div>
              </div>

              {/* Right - Stats */}
              <div className="grid grid-cols-2 gap-6">
                {[
                  { value: '0', label: 'Account Opening Fee' },
                  { value: '0', label: 'Monthly Maintenance' },
                  { value: '54', label: 'Countries Supported' },
                  { value: '24/7', label: 'Customer Support' },
                ].map((stat, index) => (
                  <div
                    key={index}
                    className="p-8 rounded-2xl bg-white/5 border border-white/10 text-center"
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
        </div>
      </section>

      {/* CTA Section */}
      <section className="adf-section bg-adf-black">
        <div className="w-full px-6 md:px-12 lg:px-20">
          <div className="max-w-4xl mx-auto text-center">
            <div className="p-12 rounded-3xl bg-gradient-to-br from-adf-gold/20 to-adf-emerald/20 border border-adf-gold/30">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                Open Your Digital Account in Minutes
              </h2>
              <p className="text-white/70 text-lg mb-8 max-w-2xl mx-auto">
                Join the future of African banking. No paperwork, no branch visits — 
                just your phone and a few minutes of your time.
              </p>
              <Link to="/open-account" className="adf-btn-primary text-lg px-10 py-4">
                Open Account Now
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default DigitalBanking;
