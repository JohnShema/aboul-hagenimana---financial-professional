import React, { useState } from 'react';
import { SERVICES } from '../constants';
import type { Service } from '../types';
import Modal from '../components/Modal';
import { CheckIcon } from '../components/Icons';
import { Link } from 'react-router-dom';

const ServicesPage: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  const openModal = (service: Service) => {
    setSelectedService(service);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedService(null);
  };

  return (
    <>
      <div className="bg-white py-16 sm:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900">Our Financial Services</h1>
            <p className="mt-4 text-lg text-slate-600 max-w-3xl mx-auto">
              Comprehensive solutions designed to help you build, manage, and protect your wealth.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {SERVICES.map((service) => (
              <div key={service.id} className="bg-slate-50 rounded-xl p-8 flex flex-col hover:shadow-xl transition-shadow duration-300">
                <div className="flex items-center mb-4">
                  <div className="flex-shrink-0 bg-amber-100 p-3 rounded-full mr-4">
                    {service.icon}
                  </div>
                  <h2 className="text-2xl font-bold text-slate-800">{service.title}</h2>
                </div>
                <p className="text-slate-600 flex-grow mb-6">{service.shortDescription}</p>
                <div className="mt-auto">
                  <button
                    onClick={() => openModal(service)}
                    className="w-full text-center bg-white border-2 border-amber-500 text-amber-600 hover:bg-amber-50 font-bold py-3 px-6 rounded-lg transition-colors duration-300"
                  >
                    Learn More
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {selectedService && (
        <Modal isOpen={isModalOpen} onClose={closeModal} title={selectedService.title}>
          <div>
            <p className="text-lg text-slate-700 mb-6">{selectedService.longDescription}</p>
            <h4 className="text-xl font-bold text-slate-800 mb-4">Key Benefits:</h4>
            <ul className="space-y-3">
              {selectedService.benefits.map((benefit, index) => (
                <li key={index} className="flex items-start">
                  <CheckIcon className="h-6 w-6 text-green-500 mr-3 flex-shrink-0 mt-1" />
                  <span className="text-slate-600">{benefit}</span>
                </li>
              ))}
            </ul>
             <div className="mt-8 text-center">
                <Link to="/contact" onClick={closeModal} className="inline-block bg-amber-500 text-slate-900 hover:bg-amber-600 font-bold py-3 px-8 rounded-lg transition-colors duration-300">
                    Get Started
                </Link>
            </div>
          </div>
        </Modal>
      )}
    </>
  );
};

export default ServicesPage;
