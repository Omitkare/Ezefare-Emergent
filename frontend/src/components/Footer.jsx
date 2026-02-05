import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';
import { footerData } from '../mock/mockData';

const Footer = () => {
  const iconMap = {
    facebook: Facebook,
    twitter: Twitter,
    instagram: Instagram,
    linkedin: Linkedin
  };

  return (
    <footer className="bg-black border-t border-gray-800 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-red-500 rounded flex items-center justify-center">
                <span className="text-white font-bold text-xl">E</span>
              </div>
              <span className="text-white font-semibold text-xl">Ezefare</span>
            </Link>
            <p className="text-gray-400 text-sm mb-6 leading-relaxed">
              {footerData.description}
            </p>
            <div className="space-y-3">
              <div className="flex items-center text-gray-400 text-sm">
                <Mail size={16} className="mr-3" />
                <a href={`mailto:${footerData.contact.email}`} className="hover:text-white transition-colors duration-200">
                  {footerData.contact.email}
                </a>
              </div>
              <div className="flex items-center text-gray-400 text-sm">
                <Phone size={16} className="mr-3" />
                <a href={`tel:${footerData.contact.phone}`} className="hover:text-white transition-colors duration-200">
                  {footerData.contact.phone}
                </a>
              </div>
              <div className="flex items-center text-gray-400 text-sm">
                <MapPin size={16} className="mr-3" />
                <span>{footerData.contact.location}</span>
              </div>
            </div>
          </div>

          {/* Footer Links */}
          {footerData.sections.map((section, index) => (
            <div key={index}>
              <h3 className="text-white font-semibold mb-4">{section.title}</h3>
              <ul className="space-y-3">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <Link
                      to={link.path}
                      className="text-gray-400 text-sm hover:text-white transition-colors duration-200"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm mb-4 md:mb-0">
            {footerData.copyright}
          </p>
          <div className="flex space-x-6">
            {footerData.socialLinks.map((social, index) => {
              const Icon = iconMap[social.icon];
              return (
                <a
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-white transition-colors duration-200"
                  aria-label={social.name}
                >
                  <Icon size={20} />
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;