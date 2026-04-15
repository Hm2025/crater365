import Link from 'next/link';
import { Mail, MapPin, Phone } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    Product: [
      { label: 'Platform', href: '/' },
      { label: 'Features', href: '/features' },
      { label: 'Industries', href: '/industries' },
      { label: 'Pricing', href: '#' },
    ],
    Company: [
      { label: 'About', href: '/about' },
      { label: 'Blog', href: '#' },
      { label: 'Careers', href: '#' },
      { label: 'Contact', href: '/contact' },
    ],
    Legal: [
      { label: 'Privacy', href: '#' },
      { label: 'Terms', href: '#' },
      { label: 'Security', href: '#' },
      { label: 'Compliance', href: '#' },
    ],
  };

  return (
    <footer className="bg-primary text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-5 gap-8 mb-12">
          {/* Brand */}
          <div className="col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
                C
              </div>
              <span className="font-bold text-lg">Crater365</span>
            </div>
            <p className="text-white/60 text-sm">
              Cloud-native Enterprise Content Management for modern businesses.
            </p>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="font-semibold mb-4 text-sm uppercase tracking-wide">{category}</h3>
              <ul className="space-y-2">
{links.map((link, index) => (
                  <li key={`${category.toLowerCase()}-${link.label.toLowerCase().replace(/\\s+/g, '-')}`}>
                    <Link
                      href={link.href}
                      className="text-white/60 hover:text-white smooth-transition text-sm"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact */}
          <div>
            <h3 className="font-semibold mb-4 text-sm uppercase tracking-wide">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-sm text-white/60">
                <Mail size={16} className="mt-0.5 flex-shrink-0" />
                <a href="mailto:info@crater365.com" className="hover:text-white smooth-transition">
                  info@crater365.com
                </a>
              </li>
              <li className="flex items-start gap-3 text-sm text-white/60">
                <Phone size={16} className="mt-0.5 flex-shrink-0" />
                <a href="tel:+1234567890" className="hover:text-white smooth-transition">
                  +1 (234) 567-890
                </a>
              </li>
              <li className="flex items-start gap-3 text-sm text-white/60">
                <MapPin size={16} className="mt-0.5 flex-shrink-0" />
                <span>San Francisco, CA</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10"></div>

        {/* Bottom */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-white/60">
          <p>&copy; {currentYear} Crater365. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white smooth-transition">
              Twitter
            </a>
            <a href="#" className="hover:text-white smooth-transition">
              LinkedIn
            </a>
            <a href="#" className="hover:text-white smooth-transition">
              GitHub
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
