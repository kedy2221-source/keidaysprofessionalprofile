import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Mail, Phone, MapPin, Clock, Send, Check, Loader2 } from 'lucide-react';

const contactMethods = [
  {
    icon: <Mail className="w-6 h-6" />,
    title: 'Email Us',
    description: 'For general inquiries and support',
    value: 'keiday.ali@adfinc.com',
    action: 'mailto:keiday.ali@adfinc.com',
  },
  {
    icon: <Phone className="w-6 h-6" />,
    title: 'Call Us',
    description: 'Speak with our customer service team',
    value: '+1 (437) 123-4567',
    action: 'tel:+18002222265',
  },
  {
    icon: <MapPin className="w-6 h-6" />,
    title: 'Visit Us',
    description: 'Our headquarters locations',
    value: 'Toronto, Canada & Kigali, Rwanda',
    action: '#',
  },
  {
    icon: <Clock className="w-6 h-6" />,
    title: 'Support Hours',
    description: 'We\'re here to help',
    value: '24/7 Customer Support',
    action: '#',
  },
];

const inquiryTypes = [
  'General Inquiry',
  'Account Opening',
  'Business Banking',
  'Developer/API',
  'Partnership',
  'Media Inquiry',
  'Careers',
  'Other',
];

const Contact = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    inquiryType: '',
    message: '',
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsSubmitting(false);
    setIsSuccess(true);
  };

  if (isSuccess) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <div className="w-full px-6 md:px-12 lg:px-20 py-20">
          <div className="max-w-2xl mx-auto text-center">
            <div className="w-24 h-24 rounded-full bg-adf-gold/20 flex items-center justify-center mx-auto mb-8">
              <Check className="w-12 h-12 text-adf-gold" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Message <span className="adf-gold-text">Sent!</span>
            </h1>
            <p className="text-white/70 text-lg mb-8">
              Thank you for reaching out. We've received your message and will 
              get back to you within 24 hours.
            </p>
            <Link to="/" className="adf-btn-primary">
              Return to Home
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-adf-emerald/20 to-adf-black" />
        
        <div className="relative z-10 w-full px-6 md:px-12 lg:px-20">
          <div className="max-w-4xl mx-auto text-center">
            <span className="inline-block px-4 py-2 bg-adf-gold/10 border border-adf-gold/30 rounded-full text-adf-gold text-sm mb-6">
              Get in Touch
            </span>
            <h1 className="text-display-sm font-bold text-white mb-6">
              Contact <span className="adf-gold-text">ADF</span>
            </h1>
            <p className="text-white/70 text-lg max-w-2xl mx-auto">
              Have questions? We'd love to hear from you. Send us a message and 
              we'll respond as soon as possible.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="py-12 border-b border-white/10">
        <div className="w-full px-6 md:px-12 lg:px-20">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {contactMethods.map((method, index) => (
                <a
                  key={index}
                  href={method.action}
                  className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-adf-gold/50 transition-all group"
                >
                  <div className="w-12 h-12 rounded-xl bg-adf-gold/10 text-adf-gold flex items-center justify-center mb-4 group-hover:bg-adf-gold group-hover:text-adf-black transition-colors">
                    {method.icon}
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-1">{method.title}</h3>
                  <p className="text-white/50 text-sm mb-2">{method.description}</p>
                  <p className="text-adf-gold font-medium">{method.value}</p>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="adf-section bg-adf-black">
        <div className="w-full px-6 md:px-12 lg:px-20">
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Left - Info */}
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-white mb-6">
                  Send Us a <span className="adf-gold-text">Message</span>
                </h2>
                <p className="text-white/70 mb-8">
                  Whether you're interested in opening an account, exploring business 
                  solutions, or partnering with us, we're here to help.
                </p>

                <div className="space-y-6">
                  <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
                    <h3 className="text-lg font-semibold text-white mb-3">
                      For Individuals
                    </h3>
                    <p className="text-white/60 text-sm mb-4">
                      Questions about personal accounts, transfers, or our services?
                    </p>
                    <Link to="/open-account" className="text-adf-gold text-sm font-medium flex items-center gap-2">
                      Open an Account
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>

                  <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
                    <h3 className="text-lg font-semibold text-white mb-3">
                      For Businesses
                    </h3>
                    <p className="text-white/60 text-sm mb-4">
                      Interested in SME banking, payment solutions, or partnerships?
                    </p>
                    <Link to="/sme-banking" className="text-adf-gold text-sm font-medium flex items-center gap-2">
                      Explore Business Banking
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>

                  <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
                    <h3 className="text-lg font-semibold text-white mb-3">
                      For Developers
                    </h3>
                    <p className="text-white/60 text-sm mb-4">
                      Looking to integrate ADF APIs into your application?
                    </p>
                    <Link to="/payment-infrastructure" className="text-adf-gold text-sm font-medium flex items-center gap-2">
                      View API Documentation
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>

              {/* Right - Form */}
              <div>
                <form onSubmit={handleSubmit} className="p-8 rounded-2xl bg-white/5 border border-white/10">
                  <div className="space-y-6">
                    <div>
                      <label className="block text-white/70 text-sm mb-2">Your Name</label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-white/30 focus:border-adf-gold focus:outline-none transition-colors"
                        placeholder="John Doe"
                      />
                    </div>

                    <div>
                      <label className="block text-white/70 text-sm mb-2">Email Address</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-white/30 focus:border-adf-gold focus:outline-none transition-colors"
                        placeholder="your@email.com"
                      />
                    </div>

                    <div>
                      <label className="block text-white/70 text-sm mb-2">Inquiry Type</label>
                      <select
                        name="inquiryType"
                        value={formData.inquiryType}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white focus:border-adf-gold focus:outline-none transition-colors appearance-none"
                      >
                        <option value="" className="bg-adf-black">Select inquiry type</option>
                        {inquiryTypes.map((type) => (
                          <option key={type} value={type} className="bg-adf-black">
                            {type}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-white/70 text-sm mb-2">Message</label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        required
                        rows={5}
                        className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-white/30 focus:border-adf-gold focus:outline-none transition-colors resize-none"
                        placeholder="How can we help you?"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full adf-btn-primary justify-center"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-5 h-5 animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>
                          Send Message
                          <Send className="w-5 h-5" />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-12 border-t border-white/10">
        <div className="w-full px-6 md:px-12 lg:px-20">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="p-8 rounded-2xl bg-white/5 border border-white/10">
                <h3 className="text-xl font-semibold text-white mb-4">Headquarters</h3>
                <div className="space-y-2 text-white/60">
                  <p>Africa Digital Finance Inc.</p>
                  <p>100 King Street West</p>
                  <p>Toronto, ON M5X 1C7</p>
                  <p>Canada</p>
                </div>
              </div>
              <div className="p-8 rounded-2xl bg-white/5 border border-white/10">
                <h3 className="text-xl font-semibold text-white mb-4">African Operations</h3>
                <div className="space-y-2 text-white/60">
                  <p>ADF Africa</p>
                  <p>KG 7 Ave, Kigali Heights</p>
                  <p>Kigali, Rwanda</p>
                  <p>East Africa</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
