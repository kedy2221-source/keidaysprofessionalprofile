import { Link } from 'react-router-dom';
import { useEdit } from '@/context/EditContext';
import { Mail, Phone, MapPin, Linkedin, ExternalLink, Pencil } from 'lucide-react';

const Footer = () => {
  const { content } = useEdit();
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { label: 'About', href: '#about' },
    { label: 'Experience', href: '#experience' },
    { label: 'Education', href: '#education' },
    { label: 'Research', href: '#research' },
    { label: 'Portfolio', href: '#kimi-portfolio' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <footer className="bg-adf-black border-t border-white/10">
      <div className="w-full px-6 md:px-12 lg:px-20 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-lg bg-adf-gold flex items-center justify-center">
                <span className="text-adf-black font-bold text-xl font-display">KA</span>
              </div>
              <div>
                <span className="font-display font-bold text-xl tracking-tight block">Keiday Ali</span>
                <span className="text-sm text-adf-gray font-body">Researcher & Communication Professional</span>
              </div>
            </Link>
            <p className="text-white/60 text-sm leading-relaxed mb-6 font-body max-w-md">
              Communications and community engagement professional specializing in immigration and refugee issues, with 10+ years of experience in nonprofit, research, and advocacy settings.
            </p>
            <a href="#/admin" className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white/40 hover:text-adf-gold hover:border-adf-gold/30 transition-all text-sm font-body">
              <Pencil className="w-3.5 h-3.5" /> Edit Website Content
            </a>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-white/60 hover:text-adf-gold transition-colors text-sm font-body">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Kimi K AI Projects */}
          <div>
            <h4 className="font-display font-semibold text-white mb-4">Kimi K AI Projects</h4>
            <ul className="space-y-3">
              {content.kimiPortfolio.map((project) => (
                <li key={project.url}>
                  <a href={project.url} target="_blank" rel="noopener noreferrer"
                    className="text-white/60 hover:text-adf-gold transition-colors text-sm font-body inline-flex items-center gap-1">
                    {project.title}
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display font-semibold text-white mb-4">Contact</h4>
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-white/60 text-sm font-body">
                <Mail className="w-4 h-4 text-adf-gold flex-shrink-0" />
                <span>{content.contact.email}</span>
              </div>
              <div className="flex items-center gap-3 text-white/60 text-sm font-body">
                <Phone className="w-4 h-4 text-adf-gold flex-shrink-0" />
                <span>{content.contact.phone}</span>
              </div>
              <div className="flex items-center gap-3 text-white/60 text-sm font-body">
                <MapPin className="w-4 h-4 text-adf-gold flex-shrink-0" />
                <span>{content.contact.location}</span>
              </div>
              <a href={content.contact.linkedin} target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-3 text-white/60 hover:text-adf-gold transition-colors text-sm font-body">
                <Linkedin className="w-4 h-4 text-adf-gold flex-shrink-0" />
                <span>linkedin.com/in/keiday2221</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="w-full px-6 md:px-12 lg:px-20 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-white/40 text-sm text-center md:text-left font-body">&copy; {currentYear} Keiday Ali. All rights reserved.</p>
            <p className="text-white/40 text-xs text-center md:text-right font-body">
              Portfolio built with Kimi K AI &bull; React + TypeScript + Tailwind CSS
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
