import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, TrendingUp, CreditCard, Calculator, Briefcase, BarChart3, Users, Zap } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const features = [
  {
    icon: <CreditCard className="w-8 h-8" />,
    title: 'Business Accounts',
    description: 'Zero-fee business accounts with multi-currency support and instant transfers.',
  },
  {
    icon: <Calculator className="w-8 h-8" />,
    title: 'AI Credit Scoring',
    description: 'Get approved for loans without traditional credit history. Our AI analyzes your business data.',
  },
  {
    icon: <Briefcase className="w-8 h-8" />,
    title: 'Microloans',
    description: 'Access working capital from $500 to $50,000 with flexible repayment terms.',
  },
  {
    icon: <BarChart3 className="w-8 h-8" />,
    title: 'POS & Merchant Tools',
    description: 'Accept payments anywhere with our mobile POS, QR codes, and online checkout.',
  },
  {
    icon: <TrendingUp className="w-8 h-8" />,
    title: 'Trade Finance',
    description: 'Import/export financing, letters of credit, and cross-border business solutions.',
  },
  {
    icon: <Users className="w-8 h-8" />,
    title: 'Payroll Solutions',
    description: 'Bulk payroll processing for your team across multiple African countries.',
  },
];

const stats = [
  { value: '$42M', label: 'Projected Loan Portfolio Y3' },
  { value: '80%', label: 'SMEs Without Bank Credit' },
  { value: '24hrs', label: 'Average Loan Approval' },
  { value: '500+', label: 'Businesses Supported' },
];

const SMEBanking = () => {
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
        '.stat-card',
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.stats-grid',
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
            src="/images/sme-banking-hero.jpg"
            alt="SME Banking"
            className="w-full h-full object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-adf-black via-adf-black/80 to-transparent" />
        </div>

        <div className="relative z-10 w-full px-6 md:px-12 lg:px-20 py-20">
          <div className="max-w-3xl">
            <span className="inline-block px-4 py-2 bg-adf-gold/10 border border-adf-gold/30 rounded-full text-adf-gold text-sm mb-6">
              Business Banking
            </span>
            <h1 className="text-display font-bold text-white mb-6">
              Power African <span className="adf-gold-text">Entrepreneurs</span>
            </h1>
            <p className="text-xl md:text-2xl text-white/70 mb-8 leading-relaxed">
              Banking solutions designed for African SMEs. From microloans to trade 
              finance, we help your business grow across borders.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/open-account" className="adf-btn-primary">
                Open Business Account
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link to="/contact" className="adf-btn-outline">
                Talk to Sales
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="adf-section bg-adf-black">
        <div className="w-full px-6 md:px-12 lg:px-20">
          <div className="max-w-6xl mx-auto">
            <div className="stats-grid grid grid-cols-2 lg:grid-cols-4 gap-6">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className="stat-card p-8 rounded-2xl bg-white/5 border border-white/10 text-center"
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

      {/* Features Grid */}
      <section className="adf-section bg-gradient-to-b from-adf-black to-adf-emerald/10">
        <div className="w-full px-6 md:px-12 lg:px-20">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-display-sm font-bold text-white mb-4">
                Built for <span className="adf-gold-text">African Business</span>
              </h2>
              <p className="text-white/60 max-w-2xl mx-auto">
                Comprehensive banking solutions designed specifically for the unique 
                challenges and opportunities of African SMEs.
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

      {/* AI Credit Scoring */}
      <section className="adf-section bg-adf-black">
        <div className="w-full px-6 md:px-12 lg:px-20">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              {/* Left - Content */}
              <div>
                <span className="inline-block px-4 py-2 bg-adf-emerald/20 text-adf-emerald text-sm rounded-full mb-6">
                  AI-Powered
                </span>
                <h2 className="text-display-sm font-bold text-white mb-6">
                  No Credit History? <span className="adf-gold-text">No Problem.</span>
                </h2>
                <p className="text-white/70 text-lg mb-8">
                  Our AI credit scoring system analyzes your business transactions, 
                  cash flow, and market data to determine creditworthiness — no traditional 
                  credit history required.
                </p>

                <div className="space-y-4 mb-8">
                  {[
                    'Analyze business transaction history',
                    'Evaluate cash flow patterns',
                    'Assess market opportunity',
                    'Get approved in 24 hours',
                  ].map((item, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <Zap className="w-5 h-5 text-adf-gold" />
                      <span className="text-white/80">{item}</span>
                    </div>
                  ))}
                </div>

                <Link to="/open-account" className="adf-btn-primary">
                  Apply for a Loan
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </div>

              {/* Right - Visual */}
              <div className="relative">
                <div className="aspect-square rounded-3xl bg-gradient-to-br from-adf-gold/20 to-adf-emerald/20 border border-adf-gold/30 p-8 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-8xl font-bold adf-gold-text mb-4">AI</div>
                    <div className="text-white/60">Credit Scoring Engine</div>
                  </div>
                </div>
                {/* Floating elements */}
                <div className="absolute -top-4 -right-4 px-4 py-2 bg-adf-gold text-adf-black rounded-lg font-semibold text-sm">
                  24hr Approval
                </div>
                <div className="absolute -bottom-4 -left-4 px-4 py-2 bg-adf-emerald text-white rounded-lg font-semibold text-sm">
                  No Collateral Needed
                </div>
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
                Grow Your Business with ADF
              </h2>
              <p className="text-white/70 text-lg mb-8 max-w-2xl mx-auto">
                Join hundreds of African entrepreneurs who trust ADF for their 
                business banking needs. Open your account today.
              </p>
              <Link to="/open-account" className="adf-btn-primary text-lg px-10 py-4">
                Open Business Account
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default SMEBanking;
