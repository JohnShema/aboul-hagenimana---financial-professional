import React from 'react';

const AboutPage: React.FC = () => {
  return (
    <div className="bg-white py-16 sm:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900">About Aboul Hagenimana</h1>
          <p className="mt-4 text-lg text-slate-600 max-w-3xl mx-auto">
            Your dedicated partner in navigating the complexities of personal finance.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 md:gap-12 items-center">
          <div className="md:col-span-2">
            <img
              src="https://storage.googleapis.com/pr-newsroom-wp/1/2024/07/image_2024-07-26_15-46-39.png"
              alt="Aboul Hagenimana"
              className="rounded-xl shadow-2xl w-full h-auto object-cover"
            />
          </div>
          <div className="md:col-span-3">
            <h2 className="text-3xl font-bold text-slate-800 mb-4">A Passion for Financial Empowerment</h2>
            <p className="text-lg text-slate-600 mb-6">
              With over a decade of experience in the financial industry, Aboul Hagenimana founded his practice on the belief that everyone deserves access to clear, unbiased, and effective financial guidance. He is a Certified Financial Planner (CFP®) dedicated to helping individuals and families build secure and prosperous futures.
            </p>
            <p className="text-lg text-slate-600">
              Aboul's journey began with a desire to demystify finance for the people around him. He saw friends and family struggle with complex financial decisions and was driven to provide the education and strategies they needed to succeed. This passion evolved into a client-first philosophy that puts your interests at the heart of every recommendation.
            </p>
          </div>
        </div>

        <div className="mt-20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="bg-slate-50 p-8 rounded-xl">
              <h3 className="text-2xl font-bold text-slate-800 mb-3">Our Mission</h3>
              <p className="text-slate-600">
                To empower our clients with the knowledge and tools to make confident financial decisions, build lasting wealth, and achieve their most ambitious life goals. We are committed to providing personalized service with integrity and transparency.
              </p>
            </div>
            <div className="bg-slate-50 p-8 rounded-xl">
              <h3 className="text-2xl font-bold text-slate-800 mb-3">Our Values</h3>
              <ul className="list-disc list-inside text-slate-600 space-y-2">
                <li><strong>Client-First:</strong> Your success is our ultimate measure of success.</li>
                <li><strong>Integrity:</strong> We adhere to the highest ethical standards.</li>
                <li><strong>Education:</strong> We believe an informed client is an empowered client.</li>
                <li><strong>Excellence:</strong> We are committed to continuous learning and improvement.</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;