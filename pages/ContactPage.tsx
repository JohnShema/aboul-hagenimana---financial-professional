import React, { useState } from 'react';
import { EnvelopeIcon, PhoneIcon, MapPinIcon } from '../components/Icons';

const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [formStatus, setFormStatus] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('Sending...');
    // In a real app, you would send this to a backend or email service.
    console.log('Form submitted:', formData);
    setTimeout(() => {
        setFormStatus('Your message has been sent successfully!');
        setFormData({ name: '', email: '', message: '' });
    }, 1000);
  };

  return (
    <div className="bg-white py-16 sm:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900">Get in Touch</h1>
          <p className="mt-4 text-lg text-slate-600 max-w-3xl mx-auto">
            Ready to take the next step in your financial journey? We're here to help.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="bg-slate-50 p-8 rounded-xl shadow-lg">
            <h2 className="text-3xl font-bold text-slate-800 mb-6">Send a Message</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-slate-700">Full Name</label>
                <input type="text" name="name" id="name" value={formData.name} onChange={handleChange} required className="mt-1 block w-full px-4 py-3 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-amber-500 focus:border-amber-500" />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-slate-700">Email Address</label>
                <input type="email" name="email" id="email" value={formData.email} onChange={handleChange} required className="mt-1 block w-full px-4 py-3 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-amber-500 focus:border-amber-500" />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-slate-700">Message</label>
                <textarea name="message" id="message" rows={5} value={formData.message} onChange={handleChange} required className="mt-1 block w-full px-4 py-3 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-amber-500 focus:border-amber-500"></textarea>
              </div>
              <div>
                <button type="submit" className="w-full bg-amber-500 text-slate-900 hover:bg-amber-600 font-bold py-3 px-6 rounded-lg transition-colors duration-300">
                  Send Message
                </button>
              </div>
              {formStatus && <p className="text-center text-green-600">{formStatus}</p>}
            </form>
          </div>

          {/* Contact Info & Embeds */}
          <div className="space-y-8">
            <div className="bg-slate-50 p-8 rounded-xl shadow-lg">
              <h3 className="text-2xl font-bold text-slate-800 mb-4">Contact Information</h3>
              <ul className="space-y-4 text-slate-600">
                <li className="flex items-center"><EnvelopeIcon className="h-6 w-6 mr-4 text-amber-500"/><a href="mailto:aboul@financial.com" className="hover:text-amber-600">aboul@financial.com</a></li>
                <li className="flex items-center"><PhoneIcon className="h-6 w-6 mr-4 text-amber-500"/><a href="https://wa.me/1234567890" target="_blank" rel="noopener noreferrer" className="hover:text-amber-600">Connect on WhatsApp</a></li>
                <li className="flex items-start"><MapPinIcon className="h-6 w-6 mr-4 text-amber-500 mt-1"/><span>123 Finance St, Suite 100, New York, NY 10001</span></li>
              </ul>
            </div>
            
            <div className="bg-slate-800 p-8 rounded-xl shadow-lg text-white">
               <h3 className="text-2xl font-bold mb-4">Schedule a Consultation</h3>
               <p className="mb-4">Use the calendar below to find a time that works for you.</p>
                {/* Placeholder for Calendly embed */}
                <div className="bg-slate-200 h-48 rounded-md flex items-center justify-center text-slate-500">
                  <p className="text-center font-medium">[Calendly Embed Placeholder]</p>
                </div>
            </div>
            
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
