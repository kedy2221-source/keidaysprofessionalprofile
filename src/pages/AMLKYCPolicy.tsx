import { Link } from 'react-router-dom';
import { ArrowLeft, ShieldCheck } from 'lucide-react';

const AMLKYCPolicy = () => {
  return (
    <div className="min-h-screen bg-adf-black pt-24 pb-20">
      {/* Header */}
      <div className="w-full px-6 md:px-12 lg:px-20 mb-12">
        <div className="max-w-4xl mx-auto">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-adf-gold hover:text-white transition-colors mb-8"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back to Home</span>
          </Link>
          
          <div className="flex items-center gap-4 mb-6">
            <div className="w-14 h-14 rounded-xl bg-adf-gold/10 flex items-center justify-center">
              <ShieldCheck className="w-7 h-7 text-adf-gold" />
            </div>
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-white">
                AML/KYC Policy
              </h1>
              <p className="text-white/50">Anti-Money Laundering & Know Your Customer</p>
            </div>
          </div>
          
          <p className="text-white/70 leading-relaxed">
            This Anti-Money Laundering (AML) and Know Your Customer (KYC) Policy outlines the 
            measures implemented by the Africa Digital Finance Inc. (ADF) to prevent money laundering, 
            terrorist financing, and other financial crimes. This policy applies to all customers, 
            transactions, and services provided by ADF.
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="w-full px-6 md:px-12 lg:px-20">
        <div className="max-w-4xl mx-auto space-y-12">
          {/* Policy Overview */}
          <section>
            <h2 className="text-xl font-semibold text-white mb-4">1. Policy Overview</h2>
            <p className="text-white/70 leading-relaxed mb-4">
              The Africa Digital Finance Inc. is committed to maintaining the highest standards of 
              integrity and compliance with all applicable anti-money laundering and counter-terrorist 
              financing (AML/CTF) laws and regulations. This policy establishes the framework for 
              identifying, assessing, and mitigating money laundering and terrorist financing risks.
            </p>
            <p className="text-white/70 leading-relaxed">
              This policy is designed to comply with the Financial Action Task Force (FATF) 
              recommendations, the Wolfsberg Group guidelines, and all applicable national and 
              international AML/CTF regulations.
            </p>
          </section>

          {/* Definitions */}
          <section>
            <h2 className="text-xl font-semibold text-white mb-4">2. Definitions</h2>
            <div className="space-y-4">
              <div className="bg-white/5 rounded-xl p-5">
                <h3 className="font-medium text-adf-gold mb-2">Money Laundering (ML)</h3>
                <p className="text-white/70 text-sm leading-relaxed">
                  The process of concealing the origins of money obtained illegally by passing it 
                  through a complex sequence of banking transfers or commercial transactions.
                </p>
              </div>
              <div className="bg-white/5 rounded-xl p-5">
                <h3 className="font-medium text-adf-gold mb-2">Terrorist Financing (TF)</h3>
                <p className="text-white/70 text-sm leading-relaxed">
                  The solicitation, collection, or provision of funds with the intention that they 
                  be used to support terrorist acts or organizations.
                </p>
              </div>
              <div className="bg-white/5 rounded-xl p-5">
                <h3 className="font-medium text-adf-gold mb-2">Know Your Customer (KYC)</h3>
                <p className="text-white/70 text-sm leading-relaxed">
                  The process of verifying the identity of customers to assess potential risks and 
                  ensure compliance with regulatory requirements.
                </p>
              </div>
              <div className="bg-white/5 rounded-xl p-5">
                <h3 className="font-medium text-adf-gold mb-2">Politically Exposed Person (PEP)</h3>
                <p className="text-white/70 text-sm leading-relaxed">
                  An individual who is or has been entrusted with a prominent public function, 
                  including their family members and close associates.
                </p>
              </div>
            </div>
          </section>

          {/* Customer Due Diligence */}
          <section>
            <h2 className="text-xl font-semibold text-white mb-4">3. Customer Due Diligence (CDD)</h2>
            <p className="text-white/70 leading-relaxed mb-4">
              ADF implements a risk-based approach to customer due diligence. All customers must 
              undergo identity verification before accessing our services. Our CDD procedures include:
            </p>
            <div className="space-y-4">
              <div className="bg-white/5 rounded-xl p-5">
                <h3 className="font-medium text-adf-gold mb-2">3.1 Identity Verification</h3>
                <ul className="space-y-2 text-white/70 text-sm">
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-adf-gold mt-1.5 flex-shrink-0"></span>
                    <span>Government-issued photo ID verification</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-adf-gold mt-1.5 flex-shrink-0"></span>
                    <span>Proof of address documentation</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-adf-gold mt-1.5 flex-shrink-0"></span>
                    <span>Biometric verification where required</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-adf-gold mt-1.5 flex-shrink-0"></span>
                    <span>Corporate documentation for business accounts</span>
                  </li>
                </ul>
              </div>
              <div className="bg-white/5 rounded-xl p-5">
                <h3 className="font-medium text-adf-gold mb-2">3.2 Risk Assessment</h3>
                <ul className="space-y-2 text-white/70 text-sm">
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-adf-gold mt-1.5 flex-shrink-0"></span>
                    <span>Customer risk profiling based on geography, business type, and transaction patterns</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-adf-gold mt-1.5 flex-shrink-0"></span>
                    <span>Enhanced due diligence for high-risk customers</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-adf-gold mt-1.5 flex-shrink-0"></span>
                    <span>Ongoing monitoring and periodic reviews</span>
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* Enhanced Due Diligence */}
          <section>
            <h2 className="text-xl font-semibold text-white mb-4">4. Enhanced Due Diligence (EDD)</h2>
            <p className="text-white/70 leading-relaxed mb-4">
              Enhanced due diligence measures are applied to high-risk customers, including:
            </p>
            <ul className="space-y-3 text-white/70">
              <li className="flex items-start gap-3">
                <span className="w-2 h-2 rounded-full bg-adf-gold mt-2 flex-shrink-0"></span>
                <span>Politically Exposed Persons (PEPs) and their associates</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-2 h-2 rounded-full bg-adf-gold mt-2 flex-shrink-0"></span>
                <span>Customers from high-risk jurisdictions</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-2 h-2 rounded-full bg-adf-gold mt-2 flex-shrink-0"></span>
                <span>High-value transaction customers</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-2 h-2 rounded-full bg-adf-gold mt-2 flex-shrink-0"></span>
                <span>Customers in high-risk business sectors</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-2 h-2 rounded-full bg-adf-gold mt-2 flex-shrink-0"></span>
                <span>Complex ownership structures</span>
              </li>
            </ul>
            <p className="text-white/70 leading-relaxed mt-4">
              EDD measures include additional identity verification, source of funds documentation, 
              senior management approval, and enhanced ongoing monitoring.
            </p>
          </section>

          {/* Transaction Monitoring */}
          <section>
            <h2 className="text-xl font-semibold text-white mb-4">5. Transaction Monitoring</h2>
            <p className="text-white/70 leading-relaxed mb-4">
              ADF maintains robust transaction monitoring systems to detect and report suspicious 
              activities. Our monitoring procedures include:
            </p>
            <ul className="space-y-3 text-white/70">
              <li className="flex items-start gap-3">
                <span className="w-2 h-2 rounded-full bg-adf-gold mt-2 flex-shrink-0"></span>
                <span>Real-time monitoring of all transactions</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-2 h-2 rounded-full bg-adf-gold mt-2 flex-shrink-0"></span>
                <span>Automated alerts for unusual patterns</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-2 h-2 rounded-full bg-adf-gold mt-2 flex-shrink-0"></span>
                <span>Threshold-based reporting triggers</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-2 h-2 rounded-full bg-adf-gold mt-2 flex-shrink-0"></span>
                <span>Manual review of flagged transactions</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-2 h-2 rounded-full bg-adf-gold mt-2 flex-shrink-0"></span>
                <span>Regular system calibration and updates</span>
              </li>
            </ul>
          </section>

          {/* Suspicious Activity Reporting */}
          <section>
            <h2 className="text-xl font-semibold text-white mb-4">6. Suspicious Activity Reporting</h2>
            <p className="text-white/70 leading-relaxed mb-4">
              ADF is legally obligated to report suspicious transactions to relevant authorities. 
              Our procedures include:
            </p>
            <ul className="space-y-3 text-white/70">
              <li className="flex items-start gap-3">
                <span className="w-2 h-2 rounded-full bg-adf-gold mt-2 flex-shrink-0"></span>
                <span>Internal reporting of suspicious activities to the Compliance Officer</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-2 h-2 rounded-full bg-adf-gold mt-2 flex-shrink-0"></span>
                <span>Timely filing of Suspicious Transaction Reports (STRs)</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-2 h-2 rounded-full bg-adf-gold mt-2 flex-shrink-0"></span>
                <span>Maintaining confidentiality of reports</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-2 h-2 rounded-full bg-adf-gold mt-2 flex-shrink-0"></span>
                <span>Cooperation with law enforcement and regulatory authorities</span>
              </li>
            </ul>
          </section>

          {/* Record Keeping */}
          <section>
            <h2 className="text-xl font-semibold text-white mb-4">7. Record Keeping</h2>
            <p className="text-white/70 leading-relaxed">
              ADF maintains comprehensive records of all customer identification documents, 
              transaction data, and AML/CTF compliance activities for a minimum period as required 
              by applicable laws and regulations. Records are stored securely and made available 
              to regulatory authorities upon request.
            </p>
          </section>

          {/* Sanctions Compliance */}
          <section>
            <h2 className="text-xl font-semibold text-white mb-4">8. Sanctions Compliance</h2>
            <p className="text-white/70 leading-relaxed">
              ADF complies with all applicable sanctions regimes, including those issued by the 
              United Nations, Office of Foreign Assets Control (OFAC), European Union, and other 
              relevant authorities. We screen all customers and transactions against international 
              sanctions lists and will not conduct business with sanctioned individuals or entities.
            </p>
          </section>

          {/* Staff Training */}
          <section>
            <h2 className="text-xl font-semibold text-white mb-4">9. Staff Training</h2>
            <p className="text-white/70 leading-relaxed">
              All ADF employees receive regular training on AML/CTF policies, procedures, and 
              regulatory requirements. Training covers identifying suspicious activities, 
              understanding money laundering typologies, and reporting obligations. Additional 
              specialized training is provided to staff in high-risk functions.
            </p>
          </section>

          {/* Prohibited Activities */}
          <section>
            <h2 className="text-xl font-semibold text-white mb-4">10. Prohibited Activities</h2>
            <p className="text-white/70 leading-relaxed mb-4">
              ADF strictly prohibits the following activities:
            </p>
            <ul className="space-y-3 text-white/70">
              <li className="flex items-start gap-3">
                <span className="w-2 h-2 rounded-full bg-adf-gold mt-2 flex-shrink-0"></span>
                <span>Money laundering in any form</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-2 h-2 rounded-full bg-adf-gold mt-2 flex-shrink-0"></span>
                <span>Terrorist financing</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-2 h-2 rounded-full bg-adf-gold mt-2 flex-shrink-0"></span>
                <span>Proliferation financing</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-2 h-2 rounded-full bg-adf-gold mt-2 flex-shrink-0"></span>
                <span>Fraud and financial crimes</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-2 h-2 rounded-full bg-adf-gold mt-2 flex-shrink-0"></span>
                <span>Transactions with sanctioned entities</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-2 h-2 rounded-full bg-adf-gold mt-2 flex-shrink-0"></span>
                <span>Anonymous or shell company accounts</span>
              </li>
            </ul>
          </section>

          {/* Account Restrictions */}
          <section>
            <h2 className="text-xl font-semibold text-white mb-4">11. Account Restrictions and Termination</h2>
            <p className="text-white/70 leading-relaxed">
              ADF reserves the right to refuse service, restrict account functionality, or terminate 
              relationships with customers who fail to meet our AML/KYC requirements or are suspected 
              of engaging in prohibited activities. Such actions may be taken without prior notice 
              where required by law or to protect the integrity of our systems.
            </p>
          </section>

          {/* Policy Review */}
          <section>
            <h2 className="text-xl font-semibold text-white mb-4">12. Policy Review</h2>
            <p className="text-white/70 leading-relaxed">
              This AML/KYC Policy is reviewed and updated at least annually, or more frequently 
              as required by changes in regulations, business operations, or risk assessments. 
              All updates are approved by senior management and communicated to relevant staff.
            </p>
          </section>

          {/* Contact */}
          <section>
            <h2 className="text-xl font-semibold text-white mb-4">13. Contact Information</h2>
            <p className="text-white/70 leading-relaxed mb-4">
              For questions regarding this AML/KYC Policy or to report suspicious activities, 
              please contact our Compliance Department:
            </p>
            <div className="bg-white/5 rounded-xl p-6">
              <p className="text-white/70"><strong className="text-white">Email:</strong> compliance@adfinc.com</p>
              <p className="text-white/70 mt-2"><strong className="text-white">Address:</strong> Africa Digital Finance Inc., Compliance Department, Toronto, Canada</p>
              <p className="text-white/70 mt-2"><strong className="text-white">Hotline:</strong> +1 (437) ADF-AML1</p>
            </div>
          </section>

          {/* Legal Disclaimer */}
          <div className="border-t border-white/10 pt-8 mt-12">
            <p className="text-white/40 text-sm text-center">
              This AML/KYC Policy is provided for informational purposes. ADF reserves the right to 
              modify this policy at any time to comply with changing regulations and business needs. 
              Last updated: January 1, 2026.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AMLKYCPolicy;
