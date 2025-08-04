import React from 'react';
import { Link } from 'react-router-dom';
import { SERVICES, TESTIMONIALS } from '../constants';

const HomePage: React.FC = () => {
  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="relative bg-slate-900 text-white h-[60vh] md:h-[80vh] min-h-[500px] flex items-center justify-center text-center overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://picsum.photos/seed/hero/1920/1080" alt="Financial meeting" className="w-full h-full object-cover opacity-30"/>
        </div>
        <div className="relative z-10 px-4">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold leading-tight mb-4 animate-slide-up">
            Empowering Your Financial Future
          </h1>
          <p className="text-lg md:text-xl lg:text-2xl max-w-3xl mx-auto mb-8 text-slate-300 animate-slide-up animation-delay-300">
            Personalized financial strategies to help you achieve your life's goals.
          </p>
          <Link
            to="/contact"
            className="inline-block bg-amber-500 text-slate-900 hover:bg-amber-600 font-bold py-4 px-10 rounded-lg text-lg transition-transform hover:scale-105 duration-300 animate-slide-up animation-delay-600"
          >
            Book a Free Consultation
          </Link>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-slate-900">Our Services</h2>
            <p className="mt-4 text-lg text-slate-600 max-w-2xl mx-auto">
              We offer a suite of services designed to provide clarity and confidence on your financial journey.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {SERVICES.map((service, index) => (
              <div key={service.id} className="bg-slate-50 p-8 rounded-xl text-center hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
                <div className="flex justify-center mb-4">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">{service.title}</h3>
                <p className="text-slate-600 mb-4">{service.shortDescription}</p>
                 <Link to="/services" className="font-semibold text-amber-600 hover:text-amber-700 transition-colors">Learn More &rarr;</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-slate-900">What Our Clients Say</h2>
            <p className="mt-4 text-lg text-slate-600">
              Your trust is our greatest asset. Here's what our clients have to say.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {TESTIMONIALS.slice(0, 3).map((testimonial) => (
              <div key={testimonial.id} className="bg-white p-8 rounded-xl shadow-lg">
                <p className="text-slate-600 italic mb-6">"{testimonial.quote}"</p>
                <div className="text-right">
                  <p className="font-bold text-slate-900">{testimonial.name}</p>
                  <p className="text-sm text-slate-500">{testimonial.title}</p>
                </div>
              </div>
            ))}
          </div>
           <div className="text-center mt-12">
                <Link to="/testimonials" className="inline-block bg-slate-800 text-white hover:bg-slate-900 font-bold py-3 px-8 rounded-lg transition-colors duration-300">
                    View All Testimonials
                </Link>
            </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
