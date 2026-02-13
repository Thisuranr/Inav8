import { Link } from 'react-router-dom';
import { Instagram, Mail } from 'lucide-react';

const footerLinks = [
  { path: '/', label: 'Home' },
  { path: '/about', label: 'About' },
  { path: '/services', label: 'Services' },
  { path: '/contact', label: 'Contact' },
];

export default function Footer() {
  return (
    <footer data-testid="site-footer" className="border-t border-white/[0.06] bg-[#050505]">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-24 py-12 md:py-16">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          {/* Logo + tagline */}
          <div className="flex flex-col gap-3">
            <Link to="/" className="flex items-center">
              <div className="px-5 py-2 rounded-full border border-white/20 bg-white/[0.03]">
                <span className="font-heading font-bold text-lg tracking-tight text-white">Inav8</span>
              </div>
            </Link>
            <p className="text-sm text-zinc-500">Software that feels effortless.</p>
          </div>

          {/* Nav links */}
          <nav className="flex flex-wrap gap-6" data-testid="footer-nav">
            {footerLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                data-testid={`footer-nav-${link.label.toLowerCase()}`}
                className="text-sm text-zinc-500 hover:text-white transition-colors duration-300"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Social */}
          <div className="flex items-center gap-3">
            <a
              href="#"
              data-testid="social-instagram"
              className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-zinc-500 hover:text-white hover:border-white/20 transition-all duration-300"
              aria-label="Instagram"
            >
              <Instagram className="h-4 w-4" />
            </a>
            <a
              href="mailto:hello@inav8.dev"
              data-testid="social-email"
              className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-zinc-500 hover:text-white hover:border-white/20 transition-all duration-300"
              aria-label="Email"
            >
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 pt-8 border-t border-white/[0.04]">
          <p className="text-xs text-zinc-600 text-center">
            &copy; {new Date().getFullYear()} Inav8. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
