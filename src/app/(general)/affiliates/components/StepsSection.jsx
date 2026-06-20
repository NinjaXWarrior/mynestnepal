import React from 'react';

export default function StepsSection() {
  const steps = [
    {
      number: 1,
      title: "Instant sign up",
      description: "Complete your affiliate application and wait for approval."
    },
    {
      number: 2,
      title: "Track your performance",
      description: "Share your unique link with your friends, and on your website."
    },
    {
      number: 3,
      title: "Use affiliate banners",
      description: "We'll automatically payout your commissions every 15th."
    },
    {
      number: 4,
      title: "Get your payout",
      description: "We'll automatically payout your commissions every 15th."
    }
  ];

  return (
    <section className=" py-16 ">
      <div className="container mx-auto">
        {/* Section Heading */}
        <h2 className="text-3xl sm:text-4xl font-normal text-center text-gray-900 mb-12 tracking-tight">
          Join the program in four easy steps
        </h2>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step) => (
            <div 
              key={step.number} 
              className="bg-[#F9F9FB] rounded-2xl p-8 flex flex-col items-start transition-shadow hover:shadow-sm"
            >
              {/* Number Badge */}
              <div className="size-14 bg-[#0A45A3] rounded-xl flex items-center justify-center text-white text-3xl font-semibold mb-6 shadow-sm">
                {step.number}
              </div>
              
              {/* Step Content */}
              <h3 className="text-xl font-medium text-gray-800 mb-3">
                {step.title}
              </h3>
              <p className="text-[#454545] font-medium text-sm leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}