import { Link } from 'react-router-dom';
import { ArrowLeft, Cookie } from 'lucide-react';

const CookiePolicy = () => {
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
              <Cookie className="w-7 h-7 text-adf-gold" />
            </div>
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-white">
                Cookie Policy
              </h1>
              <p className="text-white/50">Effective Date: January 1, 2026</p>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="w-full px-6 md:px-12 lg:px-20">
        <div className="max-w-4xl mx-auto space-y-12">
          {/* Overview */}
          <section>
            <h2 className="text-xl font-semibold text-white mb-4">1. Overview</h2>
            <p className="text-white/70 leading-relaxed">
              The Africa Digital Finance Inc. ("ADF," "we," "us," or "our") uses cookies and similar 
              tracking technologies on our website and digital platforms. This Cookie Policy explains 
              what cookies are, how we use them, and your choices regarding their use. By using our 
              services, you consent to the use of cookies as described in this policy.
            </p>
          </section>

          {/* What Are Cookies */}
          <section>
            <h2 className="text-xl font-semibold text-white mb-4">2. What Are Cookies?</h2>
            <p className="text-white/70 leading-relaxed mb-4">
              Cookies are small text files stored on your device (computer, tablet, or mobile) when 
              you visit a website. They help websites recognize your device and remember information 
              about your visit, such as your preferences and actions.
            </p>
            <p className="text-white/70 leading-relaxed">
              Cookies can be "session cookies" (deleted when you close your browser) or "persistent 
              cookies" (remain on your device for a set period or until manually deleted).
            </p>
          </section>

          {/* Types of Cookies We Use */}
          <section>
            <h2 className="text-xl font-semibold text-white mb-4">3. Types of Cookies We Use</h2>
            <div className="space-y-6">
              <div className="bg-white/5 rounded-xl p-6">
                <h3 className="text-lg font-medium text-adf-gold mb-3">3.1 Essential Cookies</h3>
                <p className="text-white/70 leading-relaxed">
                  These cookies are necessary for the website to function properly. They enable core 
                  features such as security, network management, and accessibility. You cannot opt 
                  out of these cookies.
                </p>
              </div>

              <div className="bg-white/5 rounded-xl p-6">
                <h3 className="text-lg font-medium text-adf-gold mb-3">3.2 Performance Cookies</h3>
                <p className="text-white/70 leading-relaxed">
                  These cookies help us understand how visitors interact with our website by collecting 
                  and reporting information anonymously. This helps us improve our website's performance 
                  and user experience.
                </p>
              </div>

              <div className="bg-white/5 rounded-xl p-6">
                <h3 className="text-lg font-medium text-adf-gold mb-3">3.3 Functional Cookies</h3>
                <p className="text-white/70 leading-relaxed">
                  These cookies enable the website to provide enhanced functionality and personalization. 
                  They may be set by us or by third-party providers whose services we have added to our pages.
                </p>
              </div>

              <div className="bg-white/5 rounded-xl p-6">
                <h3 className="text-lg font-medium text-adf-gold mb-3">3.4 Targeting/Advertising Cookies</h3>
                <p className="text-white/70 leading-relaxed">
                  These cookies may be set through our site by our advertising partners. They may be 
                  used by those companies to build a profile of your interests and show you relevant 
                  advertisements on other sites.
                </p>
              </div>
            </div>
          </section>

          {/* How We Use Cookies */}
          <section>
            <h2 className="text-xl font-semibold text-white mb-4">4. How We Use Cookies</h2>
            <p className="text-white/70 leading-relaxed mb-4">
              We use cookies for the following purposes:
            </p>
            <ul className="space-y-3 text-white/70">
              <li className="flex items-start gap-3">
                <span className="w-2 h-2 rounded-full bg-adf-gold mt-2 flex-shrink-0"></span>
                <span>To authenticate users and prevent fraudulent use of accounts</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-2 h-2 rounded-full bg-adf-gold mt-2 flex-shrink-0"></span>
                <span>To remember your preferences and settings</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-2 h-2 rounded-full bg-adf-gold mt-2 flex-shrink-0"></span>
                <span>To analyze website traffic and improve our services</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-2 h-2 rounded-full bg-adf-gold mt-2 flex-shrink-0"></span>
                <span>To personalize content and advertisements</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-2 h-2 rounded-full bg-adf-gold mt-2 flex-shrink-0"></span>
                <span>To comply with legal and regulatory requirements</span>
              </li>
            </ul>
          </section>

          {/* Third-Party Cookies */}
          <section>
            <h2 className="text-xl font-semibold text-white mb-4">5. Third-Party Cookies</h2>
            <p className="text-white/70 leading-relaxed">
              In addition to our own cookies, we may also use various third-party cookies to report 
              usage statistics, deliver advertisements, and improve our services. These third parties 
              may include analytics providers (such as Google Analytics) and advertising networks. 
              We do not control these third-party cookies and recommend reviewing their respective 
              privacy policies for more information.
            </p>
          </section>

          {/* Your Choices */}
          <section>
            <h2 className="text-xl font-semibold text-white mb-4">6. Your Cookie Choices</h2>
            <p className="text-white/70 leading-relaxed mb-4">
              You have the right to accept or decline cookies. Most web browsers automatically accept 
              cookies, but you can usually modify your browser settings to decline cookies if you prefer. 
              However, this may prevent you from taking full advantage of the website.
            </p>
            <p className="text-white/70 leading-relaxed mb-4">
              You can manage your cookie preferences through:
            </p>
            <ul className="space-y-3 text-white/70">
              <li className="flex items-start gap-3">
                <span className="w-2 h-2 rounded-full bg-adf-gold mt-2 flex-shrink-0"></span>
                <span><strong className="text-white">Browser Settings:</strong> Adjust your browser settings to accept or refuse cookies</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-2 h-2 rounded-full bg-adf-gold mt-2 flex-shrink-0"></span>
                <span><strong className="text-white">Cookie Banner:</strong> Use our cookie consent banner to manage your preferences</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-2 h-2 rounded-full bg-adf-gold mt-2 flex-shrink-0"></span>
                <span><strong className="text-white">Third-Party Tools:</strong> Use industry opt-out tools where available</span>
              </li>
            </ul>
          </section>

          {/* Data Retention */}
          <section>
            <h2 className="text-xl font-semibold text-white mb-4">7. Data Retention</h2>
            <p className="text-white/70 leading-relaxed">
              The length of time a cookie remains on your device depends on whether it is a session 
              or persistent cookie. Session cookies are deleted when you close your browser. Persistent 
              cookies remain until they expire or are deleted. The expiration period varies by cookie 
              type and purpose, typically ranging from a few hours to several years.
            </p>
          </section>

          {/* Updates to This Policy */}
          <section>
            <h2 className="text-xl font-semibold text-white mb-4">8. Updates to This Policy</h2>
            <p className="text-white/70 leading-relaxed">
              We may update this Cookie Policy from time to time to reflect changes in technology, 
              legislation, or our data practices. We will notify you of any material changes by posting 
              the updated policy on our website with a revised effective date. We encourage you to 
              review this policy periodically.
            </p>
          </section>

          {/* Contact Us */}
          <section>
            <h2 className="text-xl font-semibold text-white mb-4">9. Contact Us</h2>
            <p className="text-white/70 leading-relaxed mb-4">
              If you have any questions about this Cookie Policy or our use of cookies, please contact us:
            </p>
            <div className="bg-white/5 rounded-xl p-6">
              <p className="text-white/70"><strong className="text-white">Email:</strong> privacy@adfinc.com</p>
              <p className="text-white/70 mt-2"><strong className="text-white">Address:</strong> Africa Digital Finance Inc., Data Protection Office, Toronto, Canada</p>
            </div>
          </section>

          {/* Legal Disclaimer */}
          <div className="border-t border-white/10 pt-8 mt-12">
            <p className="text-white/40 text-sm text-center">
              This Cookie Policy is provided for informational purposes. ADF reserves the right to 
              modify this policy at any time. Last updated: January 1, 2026.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CookiePolicy;
