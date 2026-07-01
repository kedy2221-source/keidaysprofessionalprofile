import { Link } from 'react-router-dom';
import { ArrowLeft, FileText } from 'lucide-react';

const TermsOfService = () => {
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
                <FileText className="w-6 h-6 text-adf-gold" />
              </div>
              <div>
                <h1 className="text-3xl md:text-4xl font-bold text-white">Terms of Service</h1>
                <p className="text-white/50">Africa Digital Finance Inc. (ADF)</p>
              </div>
            </div>
            <p className="text-white/60">
              Effective Date: January 1, 2025
            </p>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-12">
        <div className="w-full px-6 md:px-12 lg:px-20">
          <div className="max-w-4xl mx-auto">
            <div className="prose prose-invert prose-lg max-w-none">
              {/* Acceptance */}
              <div className="mb-12">
                <h2 className="text-2xl font-bold text-adf-gold mb-4">1. Acceptance</h2>
                <p className="text-white/70 leading-relaxed">
                  By using ADF services, you agree to these Terms and all applicable Canadian laws. 
                  If you do not agree to these Terms, you may not use our services.
                </p>
              </div>

              {/* Services */}
              <div className="mb-12">
                <h2 className="text-2xl font-bold text-adf-gold mb-4">2. Services</h2>
                <p className="text-white/70 mb-4">CBA provides:</p>
                <ul className="space-y-2 text-white/70">
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-adf-gold mt-2.5 flex-shrink-0" />
                    <span>Digital banking services</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-adf-gold mt-2.5 flex-shrink-0" />
                    <span>Payment and remittance services</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-adf-gold mt-2.5 flex-shrink-0" />
                    <span>SME financing tools</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-adf-gold mt-2.5 flex-shrink-0" />
                    <span>Financial infrastructure solutions</span>
                  </li>
                </ul>
              </div>

              {/* Eligibility */}
              <div className="mb-12">
                <h2 className="text-2xl font-bold text-adf-gold mb-4">3. Eligibility</h2>
                <p className="text-white/70 mb-4">You must:</p>
                <ul className="space-y-2 text-white/70">
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-adf-gold mt-2.5 flex-shrink-0" />
                    <span>Be at least 18 years old</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-adf-gold mt-2.5 flex-shrink-0" />
                    <span>Provide accurate identity verification</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-adf-gold mt-2.5 flex-shrink-0" />
                    <span>Comply with all applicable laws</span>
                  </li>
                </ul>
              </div>

              {/* Regulatory Status */}
              <div className="mb-12">
                <h2 className="text-2xl font-bold text-adf-gold mb-4">4. Regulatory Status</h2>
                <p className="text-white/70 mb-4">
                  CBA operates as a regulated financial service provider and may be registered as:
                </p>
                <ul className="space-y-2 text-white/70">
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-adf-gold mt-2.5 flex-shrink-0" />
                    <span>A Money Services Business (MSB) with FINTRAC</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-adf-gold mt-2.5 flex-shrink-0" />
                    <span>A payment service provider under the Retail Payments Activities Act (RPAA)</span>
                  </li>
                </ul>
              </div>

              {/* User Responsibilities */}
              <div className="mb-12">
                <h2 className="text-2xl font-bold text-adf-gold mb-4">5. User Responsibilities</h2>
                <p className="text-white/70 mb-4">You agree not to:</p>
                <ul className="space-y-2 text-white/70">
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-adf-gold mt-2.5 flex-shrink-0" />
                    <span>Use services for illegal activity</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-adf-gold mt-2.5 flex-shrink-0" />
                    <span>Circumvent AML/KYC controls</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-adf-gold mt-2.5 flex-shrink-0" />
                    <span>Provide false information</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-adf-gold mt-2.5 flex-shrink-0" />
                    <span>Attempt to access accounts that do not belong to you</span>
                  </li>
                </ul>
              </div>

              {/* Fees */}
              <div className="mb-12">
                <h2 className="text-2xl font-bold text-adf-gold mb-4">6. Fees</h2>
                <p className="text-white/70 mb-4">Fees may apply to:</p>
                <ul className="space-y-2 text-white/70">
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-adf-gold mt-2.5 flex-shrink-0" />
                    <span>Transactions</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-adf-gold mt-2.5 flex-shrink-0" />
                    <span>Currency exchange</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-adf-gold mt-2.5 flex-shrink-0" />
                    <span>Premium services</span>
                  </li>
                </ul>
                <p className="text-white/70 mt-4">
                  All fees are disclosed prior to transaction completion. Fee schedules are available 
                  upon request and may be updated from time to time.
                </p>
              </div>

              {/* Limitation of Liability */}
              <div className="mb-12">
                <h2 className="text-2xl font-bold text-adf-gold mb-4">7. Limitation of Liability</h2>
                <p className="text-white/70 mb-4">CBA is not liable for:</p>
                <ul className="space-y-2 text-white/70">
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-adf-gold mt-2.5 flex-shrink-0" />
                    <span>Indirect or consequential damages</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-adf-gold mt-2.5 flex-shrink-0" />
                    <span>Third-party service failures</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-adf-gold mt-2.5 flex-shrink-0" />
                    <span>Regulatory disruptions beyond our control</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-adf-gold mt-2.5 flex-shrink-0" />
                    <span>Losses due to unauthorized access resulting from your negligence</span>
                  </li>
                </ul>
              </div>

              {/* Termination */}
              <div className="mb-12">
                <h2 className="text-2xl font-bold text-adf-gold mb-4">8. Termination</h2>
                <p className="text-white/70 mb-4">We may suspend or terminate accounts for:</p>
                <ul className="space-y-2 text-white/70">
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-adf-gold mt-2.5 flex-shrink-0" />
                    <span>Suspicious activity</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-adf-gold mt-2.5 flex-shrink-0" />
                    <span>Regulatory non-compliance</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-adf-gold mt-2.5 flex-shrink-0" />
                    <span>Violation of these Terms</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-adf-gold mt-2.5 flex-shrink-0" />
                    <span>Fraudulent activity</span>
                  </li>
                </ul>
              </div>

              {/* Governing Law */}
              <div className="mb-12">
                <h2 className="text-2xl font-bold text-adf-gold mb-4">9. Governing Law</h2>
                <p className="text-white/70 leading-relaxed">
                  These Terms are governed by the laws of Canada and applicable provincial law of 
                  Ontario. Any disputes arising from these Terms shall be resolved in the courts 
                  of Ontario, Canada.
                </p>
              </div>

              {/* Changes to Terms */}
              <div className="mb-12">
                <h2 className="text-2xl font-bold text-adf-gold mb-4">10. Changes to Terms</h2>
                <p className="text-white/70 leading-relaxed">
                  CBA reserves the right to modify these Terms at any time. We will notify users 
                  of material changes via email or through our platform. Continued use of our 
                  services after changes constitutes acceptance of the updated Terms.
                </p>
              </div>

              {/* Contact */}
              <div className="mb-12">
                <h2 className="text-2xl font-bold text-adf-gold mb-4">11. Contact</h2>
                <div className="p-6 rounded-xl bg-white/5 border border-white/10">
                  <p className="text-white font-semibold mb-2">Legal Department</p>
                  <p className="text-white/70">Africa Digital Finance Inc. (ADF)</p>
                  <p className="text-white/70">Email: legal@adfinc.com</p>
                  <p className="text-white/70">Address: 100 King Street West, Toronto, ON M5X 1C7, Canada</p>
                </div>
              </div>
            </div>

            {/* Disclaimer */}
            <div className="mt-16 p-6 rounded-xl bg-adf-gold/5 border border-adf-gold/20">
              <p className="text-white/60 text-sm">
                <strong className="text-adf-gold">Important Notice:</strong> These Terms of Service 
                are provided for informational purposes. CBA recommends consulting with a Canadian 
                financial regulatory lawyer to ensure full compliance with all applicable laws and 
                regulations before commencing operations.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default TermsOfService;
