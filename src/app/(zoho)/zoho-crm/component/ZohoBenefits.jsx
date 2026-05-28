import React from 'react';

export default function ZohoFeatures() {
  const features = [
    {
      title: "AI & Analytics",
      description: "Uncover trends and predict outcomes with Zia's Al-powered insights and analytics.",
      // Mocking the "Quote Discount Agent" UI style
      bgGradient: "from-blue-50 to-indigo-50",
      element: "/revamp/zoho/ai.webp"
    },
    {
      title: "Sales Force Management",
      description: "Automate your sales workflow to close deals faster and focus on building relationships.",
      // Mocking the "Pipelines" UI style
      bgGradient: "from-cyan-50 to-blue-50",
      element:       "/revamp/zoho/analytics.webp"

    },
    {
      title: "Performance Evaluation",
      description: "Track goals and boost productivity with sales forecasting and territory management",
      // Mocking the "Data Enrichment" table UI style
      bgGradient: "from-blue-50/60 to-purple-50/60",
  element:       "/revamp/zoho/performance.webp"
    },
    {
      title: "Easy Customization",
      description: "Tailor Zoho CRM to your business with flexible modules, layouts, and workflows.",
      // Mocking the CRM Record Details UI style
      bgGradient: "from-sky-50 to-blue-50",
element:       "/revamp/zoho/easy.webp"
    },
    {
      title: "3rd Party Integrations",
      description: "Connect seamlessly with your favorite tools through powerful integrations with various tools.",
      // Mocking the App Marketplace grid UI style
      bgGradient: "from-indigo-50 to-cyan-50",
      element:    "/revamp/zoho/3rd.webp"
    },
    {
      title: "Omni Channel Communication",
      description: "Stand out with a professional email at your company domain. Create branded layouts and personalize messaging with mail-merge.",
      // Mocking the Mail / Message Feed UI style
      bgGradient: "from-sky-50/70 to-indigo-50/70",
      element:       "/revamp/zoho/omni.webp"
    }
  ];

  return (
    <section className="py-16 px-4 container mx-auto  bg-white">
      {/* Header Section */}
      <div className="text-center mb-14">
        <h2 className=" mb-3">
          What’s So Great about our Zoho CRM plans?
        </h2>
        <p className="text-gray-600 text-base sm:text-lg max-w-2xl mx-auto">
          Easily track suggestions and revisions for seamless collaboration.
        </p>
      </div>

      {/* Responsive Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
        {features.map((feature, index) => (
          <div 
            key={index} 
            className="flex flex-col bg-white border border-gray-200/80 rounded-2xl p-6 transition-all duration-300 hover:shadow-lg hover:border-gray-300/80"
          >
            {/* Top Aspect Ratio Box for UI Mockup Graphics */}
            <div className="w-full   mb-6 flex items-center justify-center select-none ">
              <div className={`w-full h-full rounded-lg  flex items-center justify-center relative`}>
                <img src={feature.element} alt={feature.title} className="w-full h-full object-contain" />
              </div>
            </div>

            {/* Content Area - Column Layout matching your specifications */}
            <div className="flex flex-col flex-grow">
              <h3 className="text-lg font-bold text-gray-900 mb-2 tracking-tight">
                {feature.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}