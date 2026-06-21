import React from 'react';



export default function WorkspaceFeatures() {
  return (
    <section className=" py-10 px-4 sm:px-6 lg:px-8 ">
      <div className="container mx-auto text-center">
        {/* Header Section */}
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 tracking-tight mb-4">
          From small startups to large enterprises.
        </h2>
        <p className="text-lg sm:text-xl text-slate-600 font-medium mb-12">
          No matter your business size, Google Workspace meets all your needs.
        </p>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          
          {/* Card 1: Digital Signage */}
          <FeatureCard 
            imageSrc="/revamp/zoom/first.png" // Update with your image asset path
            altText="Digital Signage Interface"
            title="Digital Signage"
            description={
              <>
                Complex teams need simple systems. Google Workspace helps large organizations manage{' '}
                <span className="text-blue-600 font-semibold">communication, collaboration, and security</span> at scale without slowing teams down.
              </>
            }
          />

          {/* Card 2: WorkVivo */}
          <FeatureCard 
            imageSrc="/revamp/zoom/second.png" // Update with your image asset path
            altText="WorkVivo Document List"
            title="WorkVivo"
            description={
              <>
                Small teams need powerful tools, not complicated software. Google Workspace keeps{' '}
                <span className="text-blue-600 font-semibold">emails, files,</span> and teamwork organized so small businesses can focus on growth, not admin work.
              </>
            }
          />

          {/* Card 3: AI Queries */}
          <FeatureCard 
            imageSrc="/revamp/zoom/third.png" // Update with your image asset path
            altText="AI Queries Prompt Interface"
            title="AI Queries"
            description={
              <>
                Starting the new Businesses means setting the right foundation. With professional email,{' '}
                <span className="text-blue-600 font-semibold">shared files, and collaboration tools,</span> Google Workspace helps new businesses look credible from day one.
              </>
            }
          />

        </div>
      </div>
    </section>
  );
}

// Reusable Feature Card Component
function FeatureCard({ imageSrc, altText, title, description }) {
  return (
    <div className="flex flex-col items-center sm:max-w-sm mx-auto md:max-w-none text-center">
      {/* Container for the image UI mockups */}
      <div className="w-full aspect-[16/10]  rounded-3xl    flex items-center justify-center overflow-hidden mb-4 transition-transform duration-300 ">
        {/* Replace standard <img> with Next.js <Image /> component if using optimal sizing configs */}
        <img 
          src={imageSrc} 
          alt={altText} 
          className="w-full h-full object-contain object-center rounded-xl"
        />
      </div>

      {/* Title */}
      <h3 className="text-2xl font-semibold text-slate-800 mb-3">
        {title}
      </h3>

      {/* Description paragraph */}
      <p className="text-lg text-slate-500 leading-relaxed  sm:max-w-sm">
        {description}
      </p>
    </div>
  );
}