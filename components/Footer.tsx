import React from 'react';
import { Link } from 'react-router-dom';
import { NAV_LINKS } from '../constants';
import { EnvelopeIcon, PhoneIcon, MapPinIcon } from './Icons';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-1">
            <h3 className="text-xl font-bold mb-4">Aboul Hagenimana</h3>
            <p className="text-slate-400">Empowering Your Financial Future.</p>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {NAV_LINKS.slice(0, 5).map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className="text-slate-400 hover:text-amber-400 transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Info</h3>
            <ul className="space-y-3 text-slate-400">
              <li className="flex items-center">
                <EnvelopeIcon className="h-5 w-5 mr-3 text-amber-400"/>
                <a href="mailto:aboul@financial.com" className="hover:text-amber-400">aboul@financial.com</a>
              </li>
              <li className="flex items-center">
                <PhoneIcon className="h-5 w-5 mr-3 text-amber-400"/>
                 <a href="https://wa.me/1234567890" target="_blank" rel="noopener noreferrer" className="hover:text-amber-400">WhatsApp</a>
              </li>
              <li className="flex items-start">
                <MapPinIcon className="h-5 w-5 mr-3 mt-1 text-amber-400"/>
                <span>123 Finance St, Suite 100<br/>New York, NY 10001</span>
              </li>
            </ul>
          </div>
           <div>
            <h3 className="text-lg font-semibold mb-4">Legal</h3>
            <ul className="space-y-2">
                <li><Link to="#" className="text-slate-400 hover:text-amber-400 transition-colors">Privacy Policy</Link></li>
                <li><Link to="#" className="text-slate-400 hover:text-amber-400 transition-colors">Terms of Service</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-slate-700 text-center text-slate-500">
          <p>&copy; {new Date().getFullYear()} Aboul Hagenimana. All Rights Reserved.</p>
          <p className="text-sm mt-2">Financial advice and services are provided by registered professionals. Past performance is not indicative of future results.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
