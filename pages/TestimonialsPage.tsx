import React from 'react';
import { TESTIMONIALS } from '../constants';

const TestimonialsPage: React.FC = () => {
  return (
    <div className="bg-slate-50 py-16 sm:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900">Client Success Stories</h1>
          <p className="mt-4 text-lg text-slate-600 max-w-3xl mx-auto">
            We're proud to have earned the trust of our clients. Here's what they have to say about their experience.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {TESTIMONIALS.map((testimonial) => (
            <div key={testimonial.id} className="bg-white p-8 rounded-xl shadow-lg flex flex-col">
              <div className="flex-grow">
                <p className="text-slate-600 italic mb-6">"{testimonial.quote}"</p>
              </div>
              <div className="text-right mt-4">
                <p className="font-bold text-slate-900">{testimonial.name}</p>
                <p className="text-sm text-slate-500">{testimonial.title}</p>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-16 text-center text-sm text-slate-500">
          <p>
            <strong>Disclaimer:</strong> Testimonials may not be representative of the experience of other clients and are not a guarantee of future performance or success.
          </p>
        </div>
      </div>
    </div>
  );
};

export default TestimonialsPage;
