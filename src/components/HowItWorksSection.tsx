import React from 'react';

const stepsData = [
  {
    number: 1,
    title: 'Enter Location',
    description: 'Start by entering your desired location or search area in the search bar.',
  },
  {
    number: 2,
    title: 'Set Your Criteria',
    description: 'Filter by availability, price range, and other preferences that matter to you.',
  },
  {
    number: 3,
    title: 'View Results',
    description: 'Browse available parking spots with detailed information and real-time availability.',
  },
  {
    number: 4,
    title: 'Book Your Spot',
    description: 'Select a parking spot and complete the booking with just a few clicks.',
  },
  {
    number: 5,
    title: 'Get Confirmation',
    description: 'Receive instant confirmation with all the details you need to find your spot.',
  },
  {
    number: 6,
    title: 'Park & Enjoy',
    description: 'Drive to your parking spot and enjoy the convenience of CO-Route.',
  },
];

const HowItWorksSection: React.FC = () => {
  return (
    <section id="how-it-works" className="py-20 md:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            How CO-Route Works
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Our simple 6-step process makes finding and booking parking effortless.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {stepsData.map((step, index) => (
            <div key={index} className="relative">
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 bg-primary-500 text-white rounded-full flex items-center justify-center text-2xl font-bold mb-4">
                  {step.number}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2 text-center">{step.title}</h3>
                <p className="text-gray-600 text-center">{step.description}</p>
              </div>
              {index < stepsData.length - 1 && (
                <div className="hidden lg:block absolute top-8 left-[calc(50%+2rem)] w-[calc(100%-4rem)] h-1 bg-primary-200 -z-10"></div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
