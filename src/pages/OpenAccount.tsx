import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, User, Building2, Globe, ChevronRight, Shield, FileCheck, CreditCard, Loader2 } from 'lucide-react';

const accountTypes = [
  {
    id: 'individual',
    icon: <User className="w-8 h-8" />,
    title: 'Individual Account',
    description: 'Personal banking for Africans on the continent and in the diaspora.',
    features: ['Zero-fee digital account', 'Multi-currency wallet', 'Virtual & physical cards', 'Savings & investments'],
  },
  {
    id: 'business',
    icon: <Building2 className="w-8 h-8" />,
    title: 'Business Account',
    description: 'Banking solutions for African SMEs and entrepreneurs.',
    features: ['Business multi-currency account', 'POS & merchant tools', 'Payroll solutions', 'Trade finance access'],
  },
  {
    id: 'diaspora',
    icon: <Globe className="w-8 h-8" />,
    title: 'Diaspora Account',
    description: 'Stay connected to Africa with seamless remittances and investments.',
    features: ['Low-cost remittances', 'Investment opportunities', 'Property financing', 'Family support tools'],
  },
];

const steps = [
  { number: 1, title: 'Choose Account', description: 'Select the right account type' },
  { number: 2, title: 'Personal Details', description: 'Enter your information' },
  { number: 3, title: 'Verification', description: 'Complete KYC verification' },
  { number: 4, title: 'Activate', description: 'Fund and start banking' },
];

const countries = [
  'Nigeria', 'Kenya', 'Ghana', 'South Africa', 'Ethiopia', 'Rwanda', 'Uganda', 
  'Tanzania', 'Zambia', 'Zimbabwe', 'Cameroon', 'Ivory Coast', 'Senegal', 
  'Other African Country', 'United States', 'United Kingdom', 'Canada', 
  'Other Diaspora Location'
];

const OpenAccount = () => {
  const [selectedType, setSelectedType] = useState<string | null>(null);
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    country: '',
    currency: 'USD',
  });

  const handleTypeSelect = (typeId: string) => {
    setSelectedType(typeId);
    setCurrentStep(2);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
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
              Application <span className="adf-gold-text">Submitted!</span>
            </h1>
            <p className="text-white/70 text-lg mb-8">
              Thank you for choosing ADF. We've received your application and will 
              review it within 24 hours. You'll receive an email with next steps.
            </p>
            <div className="p-6 rounded-2xl bg-white/5 border border-white/10 mb-8">
              <div className="flex items-center justify-center gap-2 text-adf-gold mb-2">
                <Shield className="w-5 h-5" />
                <span className="font-semibold">Secure Application</span>
              </div>
              <p className="text-white/50 text-sm">
                Your information is protected with bank-grade encryption
              </p>
            </div>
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
              Open an Account
            </span>
            <h1 className="text-display-sm font-bold text-white mb-6">
              Start Your ADF <span className="adf-gold-text">Journey</span>
            </h1>
            <p className="text-white/70 text-lg max-w-2xl mx-auto">
              Open your account in minutes. No paperwork, no branch visits — 
              just your phone and a few minutes of your time.
            </p>
          </div>
        </div>
      </section>

      {/* Progress Steps */}
      <section className="py-8 border-b border-white/10">
        <div className="w-full px-6 md:px-12 lg:px-20">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center justify-between">
              {steps.map((step, index) => (
                <div key={step.number} className="flex items-center">
                  <div className="flex flex-col items-center">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold text-sm ${
                        currentStep >= step.number
                          ? 'bg-adf-gold text-adf-black'
                          : 'bg-white/10 text-white/50'
                      }`}
                    >
                      {currentStep > step.number ? <Check className="w-5 h-5" /> : step.number}
                    </div>
                    <span
                      className={`text-xs mt-2 hidden sm:block ${
                        currentStep >= step.number ? 'text-white' : 'text-white/50'
                      }`}
                    >
                      {step.title}
                    </span>
                  </div>
                  {index < steps.length - 1 && (
                    <div
                      className={`w-12 md:w-24 h-0.5 mx-2 md:mx-4 ${
                        currentStep > step.number ? 'bg-adf-gold' : 'bg-white/10'
                      }`}
                    />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Account Type Selection */}
      {currentStep === 1 && (
        <section className="adf-section bg-adf-black">
          <div className="w-full px-6 md:px-12 lg:px-20">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
                  Choose Your Account Type
                </h2>
                <p className="text-white/60">
                  Select the account that best fits your needs
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {accountTypes.map((type) => (
                  <button
                    key={type.id}
                    onClick={() => handleTypeSelect(type.id)}
                    className="p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-adf-gold/50 hover:bg-adf-gold/5 transition-all text-left group"
                  >
                    <div className="w-16 h-16 rounded-xl bg-adf-gold/10 text-adf-gold flex items-center justify-center mb-6 group-hover:bg-adf-gold group-hover:text-adf-black transition-colors">
                      {type.icon}
                    </div>
                    <h3 className="text-xl font-bold text-white mb-3">{type.title}</h3>
                    <p className="text-white/60 mb-6">{type.description}</p>
                    <ul className="space-y-2">
                      {type.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-sm text-white/50">
                          <Check className="w-4 h-4 text-adf-gold" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-6 flex items-center gap-2 text-adf-gold font-medium">
                      <span>Select</span>
                      <ChevronRight className="w-4 h-4" />
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Personal Details Form */}
      {currentStep === 2 && selectedType && (
        <section className="adf-section bg-adf-black">
          <div className="w-full px-6 md:px-12 lg:px-20">
            <div className="max-w-2xl mx-auto">
              <button
                onClick={() => setCurrentStep(1)}
                className="text-white/50 hover:text-white mb-8 flex items-center gap-2"
              >
                <ChevronRight className="w-4 h-4 rotate-180" />
                Back to account types
              </button>

              <div className="p-8 rounded-2xl bg-white/5 border border-white/10">
                <h2 className="text-2xl font-bold text-white mb-6">
                  Personal Information
                </h2>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-white/70 text-sm mb-2">First Name</label>
                      <input
                        type="text"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-white/30 focus:border-adf-gold focus:outline-none transition-colors"
                        placeholder="Enter your first name"
                      />
                    </div>
                    <div>
                      <label className="block text-white/70 text-sm mb-2">Last Name</label>
                      <input
                        type="text"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-white/30 focus:border-adf-gold focus:outline-none transition-colors"
                        placeholder="Enter your last name"
                      />
                    </div>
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
                    <label className="block text-white/70 text-sm mb-2">Phone Number</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-white/30 focus:border-adf-gold focus:outline-none transition-colors"
                      placeholder="+1 (555) 000-0000"
                    />
                  </div>

                  <div>
                    <label className="block text-white/70 text-sm mb-2">Country/Region</label>
                    <select
                      name="country"
                      value={formData.country}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white focus:border-adf-gold focus:outline-none transition-colors appearance-none"
                    >
                      <option value="" className="bg-adf-black">Select your country</option>
                      {countries.map((country) => (
                        <option key={country} value={country} className="bg-adf-black">
                          {country}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-white/70 text-sm mb-2">Preferred Currency</label>
                    <select
                      name="currency"
                      value={formData.currency}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white focus:border-adf-gold focus:outline-none transition-colors appearance-none"
                    >
                      <option value="USD" className="bg-adf-black">USD - US Dollar</option>
                      <option value="EUR" className="bg-adf-black">EUR - Euro</option>
                      <option value="GBP" className="bg-adf-black">GBP - British Pound</option>
                      <option value="NGN" className="bg-adf-black">NGN - Nigerian Naira</option>
                      <option value="KES" className="bg-adf-black">KES - Kenyan Shilling</option>
                      <option value="GHS" className="bg-adf-black">GHS - Ghanaian Cedi</option>
                      <option value="ZAR" className="bg-adf-black">ZAR - South African Rand</option>
                    </select>
                  </div>

                  <div className="pt-4">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full adf-btn-primary justify-center"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-5 h-5 animate-spin" />
                          Processing...
                        </>
                      ) : (
                        <>
                          Continue to Verification
                          <ArrowRight className="w-5 h-5" />
                        </>
                      )}
                    </button>
                  </div>
                </form>

                {/* Trust Badges */}
                <div className="mt-8 pt-8 border-t border-white/10">
                  <div className="flex flex-wrap items-center justify-center gap-6">
                    <div className="flex items-center gap-2 text-white/50 text-sm">
                      <Shield className="w-4 h-4" />
                      <span>256-bit Encryption</span>
                    </div>
                    <div className="flex items-center gap-2 text-white/50 text-sm">
                      <FileCheck className="w-4 h-4" />
                      <span>KYC Compliant</span>
                    </div>
                    <div className="flex items-center gap-2 text-white/50 text-sm">
                      <CreditCard className="w-4 h-4" />
                      <span>PCI DSS</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Trust Section */}
      <section className="py-12 border-t border-white/10">
        <div className="w-full px-6 md:px-12 lg:px-20">
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-white/50 text-sm mb-6">
              Licensed and regulated across multiple jurisdictions
            </p>
            <div className="flex flex-wrap items-center justify-center gap-8">
              {['Bank of Ghana', 'Central Bank of Nigeria', 'Central Bank of Kenya', 'Financial Conduct Authority'].map((regulator) => (
                <div key={regulator} className="text-white/30 text-sm font-medium">
                  {regulator}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default OpenAccount;
