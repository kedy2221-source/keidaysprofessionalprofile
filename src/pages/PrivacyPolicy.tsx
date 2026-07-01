import { Link } from 'react-router-dom';
import { ArrowLeft, Shield } from 'lucide-react';

const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen pt-20 bg-adf-black">
      {/* Header */}
      <section className="py-12 border-b border-white/10">
        <div className="w-full px-6 md:px-12 lg:px-20">
          <div className="max-w-4xl mx-auto">
            <Link to="/" className="inline-flex items-center gap-2 text-adf-gold hover:text-adf-gold-light transition-colors mb-6">
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </Link>
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 rounded-xl bg-adf-gold/10 flex items-center justify-center">
                <Shield className="w-6 h-6 text-adf-gold" />
              </div>
              <div>
                <h1 className="text-3xl md:text-4xl font-bold text-white">Privacy Policy</h1>
                <p className="text-white/50">Africa Digital Finance Inc. (ADF)</p>
              </div>
            </div>
            <p className="text-white/60">
              Effective Date: January 1, 2025 | Last Updated: January 1, 2025
            </p>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-12">
        <div className="w-full px-6 md:px-12 lg:px-20">
          <div className="max-w-4xl mx-auto">
            <div className="prose prose-invert prose-lg max-w-none">
              {/* Overview */}
              <div className="mb-12">
                <h2 className="text-2xl font-bold text-adf-gold mb-4">1. Overview</h2>
                <p className="text-white/70 leading-relaxed">
                  The Africa Digital Finance Inc. (ADF) ("ADF," "we," "our") is committed to protecting 
                  personal information in accordance with Canadian privacy laws, including the Privacy 
                  Act and applicable financial regulations.
                </p>
                <p className="text-white/70 leading-relaxed mt-4">
                  ADF collects, uses, and safeguards personal information to deliver secure financial 
                  services while respecting individuals' privacy rights.
                </p>
              </div>

              {/* Information We Collect */}
              <div className="mb-12">
                <h2 className="text-2xl font-bold text-adf-gold mb-4">2. Information We Collect</h2>
                <p className="text-white/70 mb-4">We may collect:</p>
                <ul className="space-y-2 text-white/70">
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-adf-gold mt-2.5 flex-shrink-0" />
                    <span>Identification data (name, date of birth, ID documents)</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-adf-gold mt-2.5 flex-shrink-0" />
                    <span>Financial data (transactions, account details)</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-adf-gold mt-2.5 flex-shrink-0" />
                    <span>Contact information (email, phone)</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-adf-gold mt-2.5 flex-shrink-0" />
                    <span>Device and usage data (IP address, cookies)</span>
                  </li>
                </ul>
              </div>

              {/* Purpose of Collection */}
              <div className="mb-12">
                <h2 className="text-2xl font-bold text-adf-gold mb-4">3. Purpose of Collection</h2>
                <p className="text-white/70 mb-4">We collect information to:</p>
                <ul className="space-y-2 text-white/70">
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-adf-gold mt-2.5 flex-shrink-0" />
                    <span>Provide banking and financial services</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-adf-gold mt-2.5 flex-shrink-0" />
                    <span>Verify identity (KYC compliance)</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-adf-gold mt-2.5 flex-shrink-0" />
                    <span>Prevent fraud and financial crime</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-adf-gold mt-2.5 flex-shrink-0" />
                    <span>Comply with Canadian regulatory requirements</span>
                  </li>
                </ul>
              </div>

              {/* Legal Basis */}
              <div className="mb-12">
                <h2 className="text-2xl font-bold text-adf-gold mb-4">4. Legal Basis</h2>
                <p className="text-white/70 mb-4">Collection and processing occur under:</p>
                <ul className="space-y-2 text-white/70">
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-adf-gold mt-2.5 flex-shrink-0" />
                    <span>Proceeds of Crime (Money Laundering) and Terrorist Financing Act (PCMLTFA)</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-adf-gold mt-2.5 flex-shrink-0" />
                    <span>Privacy Act (Canada)</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-adf-gold mt-2.5 flex-shrink-0" />
                    <span>Applicable financial regulations</span>
                  </li>
                </ul>
              </div>

              {/* Data Sharing */}
              <div className="mb-12">
                <h2 className="text-2xl font-bold text-adf-gold mb-4">5. Data Sharing</h2>
                <p className="text-white/70 mb-4">We may share data with:</p>
                <ul className="space-y-2 text-white/70">
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-adf-gold mt-2.5 flex-shrink-0" />
                    <span>Regulatory authorities (e.g., FINTRAC)</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-adf-gold mt-2.5 flex-shrink-0" />
                    <span>Financial institutions and partners</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-adf-gold mt-2.5 flex-shrink-0" />
                    <span>Law enforcement where legally required</span>
                  </li>
                </ul>
              </div>

              {/* Data Protection */}
              <div className="mb-12">
                <h2 className="text-2xl font-bold text-adf-gold mb-4">6. Data Protection</h2>
                <p className="text-white/70 mb-4">We implement:</p>
                <ul className="space-y-2 text-white/70">
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-adf-gold mt-2.5 flex-shrink-0" />
                    <span>256-bit encryption</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-adf-gold mt-2.5 flex-shrink-0" />
                    <span>Strict access controls</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-adf-gold mt-2.5 flex-shrink-0" />
                    <span>Secure cloud infrastructure</span>
                  </li>
                </ul>
                <p className="text-white/70 mt-4">
                  Canadian law requires organizations to protect personal information and prevent 
                  unauthorized disclosure.
                </p>
              </div>

              {/* User Rights */}
              <div className="mb-12">
                <h2 className="text-2xl font-bold text-adf-gold mb-4">7. User Rights</h2>
                <p className="text-white/70 mb-4">You have the right to:</p>
                <ul className="space-y-2 text-white/70">
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-adf-gold mt-2.5 flex-shrink-0" />
                    <span>Access your personal data</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-adf-gold mt-2.5 flex-shrink-0" />
                    <span>Request corrections</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-adf-gold mt-2.5 flex-shrink-0" />
                    <span>Withdraw consent (subject to legal obligations)</span>
                  </li>
                </ul>
              </div>

              {/* Data Retention */}
              <div className="mb-12">
                <h2 className="text-2xl font-bold text-adf-gold mb-4">8. Data Retention</h2>
                <p className="text-white/70 mb-4">We retain data for:</p>
                <ul className="space-y-2 text-white/70">
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-adf-gold mt-2.5 flex-shrink-0" />
                    <span>Minimum 5 years (financial regulatory requirement)</span>
                  </li>
                </ul>
              </div>

              {/* Contact */}
              <div className="mb-12">
                <h2 className="text-2xl font-bold text-adf-gold mb-4">9. Contact</h2>
                <div className="p-6 rounded-xl bg-white/5 border border-white/10">
                  <p className="text-white font-semibold mb-2">Privacy Officer</p>
                  <p className="text-white/70">Africa Digital Finance Inc. (ADF)</p>
                  <p className="text-white/70">Email: privacy@adfinc.com</p>
                  <p className="text-white/70">Address: 100 King Street West, Toronto, ON M5X 1C7, Canada</p>
                </div>
              </div>
            </div>

            {/* Disclaimer */}
            <div className="mt-16 p-6 rounded-xl bg-adf-gold/5 border border-adf-gold/20">
              <p className="text-white/60 text-sm">
                <strong className="text-adf-gold">Important Notice:</strong> This Privacy Policy is 
                provided for informational purposes. ADF recommends consulting with a Canadian financial 
                regulatory lawyer to ensure full compliance with PIPEDA, provincial privacy laws, and 
                industry-specific regulations before commencing operations.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PrivacyPolicy;
