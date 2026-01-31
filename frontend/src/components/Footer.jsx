import React from 'react';
import { Heart } from 'lucide-react';
import { personalInfo, socialLinks } from '../mock';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerSections = [
    {
      title: 'Quick Links',
      links: [
        { name: 'About', href: '#about' },
        { name: 'Projects', href: '#projects' },
        { name: 'Skills', href: '#skills' },
        { name: 'Contact', href: '#contact' }
      ]
    },
    {
      title: 'Connect',
      links: socialLinks.map(social => ({
        name: social.name,
        href: social.url,
        external: true
      }))
    }
  ];

  const scrollToSection = (e, href) => {
    if (!href.startsWith('http')) {
      e.preventDefault();
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  return (
    <footer className="bg-gray-900 dark:bg-black text-white transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-12 grid md:grid-cols-3 gap-8">
          {/* Brand Section */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent">
              {personalInfo.name}
            </h3>
            <p className="text-gray-400">
              {personalInfo.title}
            </p>
            <p className="text-gray-500 text-sm">
              Building innovative solutions with modern technologies.
            </p>
          </div>

          {/* Footer Sections */}
          {footerSections.map((section, index) => (
            <div key={index}>
              <h4 className="text-lg font-semibold mb-4 text-white">
                {section.title}
              </h4>
              <ul className="space-y-2">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <a
                      href={link.href}
                      onClick={(e) => scrollToSection(e, link.href)}
                      target={link.external ? '_blank' : undefined}
                      rel={link.external ? 'noopener noreferrer' : undefined}
                      className="text-gray-400 hover:text-cyan-400 transition-colors duration-200"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            <p className="text-gray-500 text-sm flex items-center">
              © {currentYear} {personalInfo.name}. Made with{' '}
              <Heart className="w-4 h-4 mx-1 text-red-500 fill-current" />
              and React
            </p>
            <div className="flex items-center space-x-4">
              <a
                href="#hero"
                onClick={(e) => scrollToSection(e, '#hero')}
                className="text-sm text-gray-500 hover:text-cyan-400 transition-colors duration-200"
              >
                Back to Top ↑
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;