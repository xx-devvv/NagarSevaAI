// ============================================
// NagarSeva - Footer Component
// ============================================

import { Link } from 'react-router-dom';
import { Shield, Github, Mail, MapPin, Phone, Heart, ExternalLink } from 'lucide-react';

const footerLinks = [
  {
    title: 'Platform',
    links: [
      { label: 'Report Issue', to: '/report' },
      { label: 'Safety Map', to: '/safety-map' },
      { label: 'Dashboard', to: '/dashboard' },
      { label: 'Track Complaint', to: '/track' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About Us', to: '/about' },
      { label: 'Privacy Policy', to: '/about' },
      { label: 'Terms of Service', to: '/about' },
      { label: 'Contact', to: '/about' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'How to Report', to: '/report' },
      { label: 'Safety Tips', to: '/safety-map' },
      { label: 'FAQ', to: '/about' },
      { label: 'API Docs', to: 'https://github.com/nagarseva/nagarseva', external: true },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="relative bg-gray-950 border-t border-white/10">
      {/* Grid background */}
      <div className="absolute inset-0 bg-grid opacity-30" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <Link to="/" className="flex items-center gap-2 group mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-accent-600 flex items-center justify-center shadow-lg transition-transform group-hover:scale-105 duration-300">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <div>
                <span className="text-lg font-display font-bold text-white">
                  Nagar<span className="text-primary-400">Seva</span>
                </span>
              </div>
            </Link>
            <p className="text-sm text-gray-400 leading-relaxed mb-6">
              AI-powered civic grievance and community safety platform. Making every street safer with smart technology.
            </p>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <Mail className="w-4 h-4 text-primary-400" />
                <span>support@nagarseva.gov.in</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <Phone className="w-4 h-4 text-primary-400" />
                <span>1800-NAGAR-SEVA</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <MapPin className="w-4 h-4 text-primary-400" />
                <span>Govt. of India, New Delhi</span>
              </div>
            </div>
          </div>

          {/* Link Groups */}
          {footerLinks.map((group) => (
            <div key={group.title}>
              <h3 className="text-sm font-semibold text-white mb-4 uppercase tracking-wider">
                {group.title}
              </h3>
              <ul className="space-y-3">
                {group.links.map((link) => (
                  <li key={link.label}>
                    {link.external ? (
                      <a
                        href={link.to}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-sm text-gray-400 hover:text-primary-400 transition-colors duration-200"
                      >
                        {link.label}
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    ) : (
                      <Link
                        to={link.to}
                        className="text-sm text-gray-400 hover:text-primary-400 transition-colors duration-200"
                      >
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-500 flex items-center gap-1">
            Made with <Heart className="w-4 h-4 text-red-400 fill-red-400" /> for safer communities. &copy; {new Date().getFullYear()} NagarSeva AI
          </p>
          <div className="flex items-center gap-4">
            <a
              href="https://github.com/nagarseva/nagarseva"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-500 hover:text-white transition-colors"
              aria-label="GitHub"
            >
              <Github className="w-5 h-5" />
            </a>
            <span className="text-[10px] font-mono text-primary-400/40 tracking-widest uppercase">
              v1.0.0
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
