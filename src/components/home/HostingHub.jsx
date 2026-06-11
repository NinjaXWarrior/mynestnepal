import React from 'react';


export default function HostingHub() {
  // Array mapping the tech stack shown in image_d51cd3.png
  const technologies = [
    { name: 'E-commerce / Shop', label: 'Gmail', icon: '🛒' },
    { name: 'Cloud Migration', label: 'Gmail', icon: '☁️' },
    { name: 'Web Dev / Browser', label: 'Gmail', icon: '🌐' },
    { name: 'Django / Python', label: 'Gmail', icon: 'dj' },
    { name: 'Tomcat / Java', label: 'Gmail', icon: '🐯' },
    { name: 'Node.js', label: 'Gmail', icon: '⬢' },
    { name: 'Python', label: 'Gmail', icon: '🐍' },
    { name: 'Nepal Localized', label: 'Gmail', icon: '🇳🇵' },
    { name: 'Global Network', label: 'Gmail', icon: '🌍' },
    { name: 'Flag Hosting', label: 'Gmail', icon: '🚩' },
    { name: 'DevOps / CI-CD', label: 'Gmail', icon: '🔄' },
    { name: 'Expert Support', label: 'Gmail', icon: '👨‍💻' },
  ];

  return (
    <section className=" w-full py-16 px-4 md:px-8 font-sans">
      <div className="max-w-7xl mx-auto">
        
        {/* Main Heading */}
        <h2 className="text-center text-3xl md:text-4xl lg:text-5xl font-bold text-[#22252A] mb-12 tracking-tight">
          Nepal's Leading Web Hosting Hub
        </h2>

        {/* Content Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* Active Highlight Card (WordPress) */}
          <div className="lg:col-span-3 bg-gradient-to-b from-[#162B4E] to-[#121E36] text-white rounded-xl p-6 shadow-xl relative overflow-hidden border border-slate-700/50 min-h-[300px] flex flex-col justify-between">
            {/* Subtle gloss effect overlay */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-white/10 to-transparent rounded-full -mr-10 -mt-10 pointer-events-none" />
            
            <div className="space-y-4">
              {/* Header inside Card */}
              <div className="flex items-center space-x-2">
                <span className="text-2xl font-bold bg-white/10 p-2 rounded-lg">W</span>
                <h3 className="text-xl font-bold tracking-wide">WordPress</h3>
              </div>
              
              {/* Description Body */}
              <p className="text-sm text-slate-300 leading-relaxed font-light">
                Lorem Ipsum is simply dummy text of the printing and typesetting industry. 
                Lorem Ipsum has been the industry's standard dummy 
              </p>
            </div>

            {/* Action Button */}
            <div className="pt-4">
              <a 
                href="#plans" 
                className="inline-flex items-center space-x-2 text-sm font-semibold tracking-wider text-slate-200 hover:text-white transition-colors group"
              >
                <span>VIEW PLANS</span>
                <svg 
                  className="w-4 h-4 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </a>
            </div>
          </div>

          {/* Right Column: Dynamic Technology Icon Row Grid */}
          <div className="lg:col-span-9">
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-12 gap-4">
              {technologies.map((item, index) => (
                <div key={index} className="flex flex-col items-center group cursor-pointer">
                  {/* Icon Tile Box */}
                  <div className="w-14 h-14 2xl:size-16 bg-[#ECF0FE] rounded-xl flex items-center justify-center  group-hover:bg-slate-200 transition-colors duration-200  border-slate-300/40">
                    <span className="text-xl font-semibold text-slate-700 select-none">
                      {item.icon}
                    </span>
                  </div>
                  {/* Repeated Sub-Label ("Gmail" styling context matching image) */}
                  <span className="text-[11px] text-[#3A3F47] mt-2 font-medium">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>

              <div className="mt-20 h-full flex flex-col items-center justify-center space-y-3">
          <button className="bg-[#D4E1FF] hover:bg-[#7D8AA0] text-[#1E2530] font-semibold text-sm px-6 py-3 rounded-full  flex items-center space-x-2 transition-all group">
            <span>Get A Quotation</span>
            <svg 
              className="w-4 h-4 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </button>
          
          {/* Trust badge indicator */}
          <div className="flex items-center space-x-1.5 text-xs text-[#2A2E35]">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
            <span className="font-medium">30-day money-back guarantee</span>
          </div>
        </div>
          </div>

        </div>

        {/* Bottom CTA Block */}
      

      </div>
    </section>
  );
}