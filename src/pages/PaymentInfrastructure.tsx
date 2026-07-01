import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Code, Webhook, Layers, Shield, Zap, Database, Globe, Lock } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const features = [
  {
    icon: <Code className="w-8 h-8" />,
    title: 'RESTful APIs',
    description: 'Clean, well-documented APIs for seamless integration with your applications.',
  },
  {
    icon: <Webhook className="w-8 h-8" />,
    title: 'Webhooks',
    description: 'Real-time event notifications for transactions, account updates, and more.',
  },
  {
    icon: <Layers className="w-8 h-8" />,
    title: 'SDKs & Libraries',
    description: 'Official SDKs for JavaScript, Python, PHP, and mobile platforms.',
  },
  {
    icon: <Shield className="w-8 h-8" />,
    title: 'Bank-Grade Security',
    description: 'OAuth 2.0, API key authentication, and end-to-end encryption.',
  },
  {
    icon: <Database className="w-8 h-8" />,
    title: 'Sandbox Environment',
    description: 'Test your integration in a fully-featured sandbox before going live.',
  },
  {
    icon: <Globe className="w-8 h-8" />,
    title: 'Global Coverage',
    description: 'Process payments across 54 African countries and major global markets.',
  },
];

const useCases = [
  {
    title: 'E-commerce',
    description: 'Accept payments from customers across Africa with a single integration.',
  },
  {
    title: 'Fintech Apps',
    description: 'Build financial products on top of our regulated infrastructure.',
  },
  {
    title: 'Marketplaces',
    description: 'Split payments between vendors, handle escrow, and manage payouts.',
  },
  {
    title: 'SaaS Platforms',
    description: 'Embed banking features directly into your software.',
  },
];

const codeExample = `// Initialize ADF Payment
const adf = new ADF({
  apiKey: 'your_api_key',
  environment: 'production'
});

// Create a payment
const payment = await cba.payments.create({
  amount: 10000,
  currency: 'USD',
  recipient: {
    type: 'mobile_wallet',
    country: 'NG',
    phone: '+234...'
  }
});

// Webhook handler
app.post('/webhook', (req, res) => {
  const event = cba.webhooks.verify(req);
  if (event.type === 'payment.success') {
    // Fulfill order
  }
});`;

const PaymentInfrastructure = () => {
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
            src="/images/payment-infra-hero.jpg"
            alt="Payment Infrastructure"
            className="w-full h-full object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-adf-black via-adf-black/80 to-transparent" />
        </div>

        <div className="relative z-10 w-full px-6 md:px-12 lg:px-20 py-20">
          <div className="max-w-3xl">
            <span className="inline-block px-4 py-2 bg-adf-gold/10 border border-adf-gold/30 rounded-full text-adf-gold text-sm mb-6">
              Developer Platform
            </span>
            <h1 className="text-display font-bold text-white mb-6">
              Build Africa's <span className="adf-gold-text">Financial Rails</span>
            </h1>
            <p className="text-xl md:text-2xl text-white/70 mb-8 leading-relaxed">
              API-first payment infrastructure for developers. Build fintech products, 
              accept payments, and move money across Africa with ease.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/contact" className="adf-btn-primary">
                Get API Keys
                <ArrowRight className="w-5 h-5" />
              </Link>
              <a href="#docs" className="adf-btn-outline">
                View Documentation
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Code Preview */}
      <section className="adf-section bg-adf-black">
        <div className="w-full px-6 md:px-12 lg:px-20">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Left - Content */}
              <div>
                <h2 className="text-display-sm font-bold text-white mb-6">
                  Simple <span className="adf-gold-text">Integration</span>
                </h2>
                <p className="text-white/70 text-lg mb-8">
                  Get started in minutes with our developer-friendly APIs and comprehensive 
                  documentation. Build, test, and deploy with confidence.
                </p>

                <div className="space-y-4">
                  {[
                    'RESTful APIs with JSON responses',
                    'Official SDKs for major languages',
                    'Comprehensive documentation',
                    'Sandbox environment for testing',
                    'Dedicated developer support',
                  ].map((item, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <Zap className="w-5 h-5 text-adf-gold" />
                      <span className="text-white/80">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right - Code Block */}
              <div className="relative">
                <div className="rounded-2xl bg-[#1a1a1a] border border-white/10 overflow-hidden">
                  <div className="flex items-center gap-2 px-4 py-3 bg-white/5 border-b border-white/10">
                    <div className="w-3 h-3 rounded-full bg-red-500" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500" />
                    <div className="w-3 h-3 rounded-full bg-green-500" />
                    <span className="ml-4 text-sm text-white/40">adf-integration.js</span>
                  </div>
                  <pre className="p-6 text-sm overflow-x-auto">
                    <code className="text-green-400">{codeExample}</code>
                  </pre>
                </div>
              </div>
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
                Developer-First <span className="adf-gold-text">Platform</span>
              </h2>
              <p className="text-white/60 max-w-2xl mx-auto">
                Everything you need to build financial products for Africa.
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

      {/* Use Cases */}
      <section className="adf-section bg-adf-black">
        <div className="w-full px-6 md:px-12 lg:px-20">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-display-sm font-bold text-white mb-4">
                Built For <span className="adf-gold-text">Every Use Case</span>
              </h2>
              <p className="text-white/60 max-w-2xl mx-auto">
                Power any financial experience with our flexible infrastructure.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {useCases.map((useCase, index) => (
                <div
                  key={index}
                  className="p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-adf-gold/50 transition-all"
                >
                  <h3 className="text-xl font-bold text-white mb-3">{useCase.title}</h3>
                  <p className="text-white/60">{useCase.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Security */}
      <section className="adf-section bg-adf-black">
        <div className="w-full px-6 md:px-12 lg:px-20">
          <div className="max-w-4xl mx-auto text-center">
            <div className="p-12 rounded-3xl bg-gradient-to-br from-adf-gold/20 to-adf-emerald/20 border border-adf-gold/30">
              <Lock className="w-16 h-16 text-adf-gold mx-auto mb-6" />
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                Enterprise-Grade Security
              </h2>
              <p className="text-white/70 text-lg mb-8 max-w-2xl mx-auto">
                Bank-grade security with SOC 2 Type II certification, 256-bit encryption, 
                and comprehensive fraud detection. Your data and your customers' data are always protected.
              </p>
              <Link to="/contact" className="adf-btn-primary text-lg px-10 py-4">
                Contact Sales
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PaymentInfrastructure;
