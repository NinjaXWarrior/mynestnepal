import React from 'react';
// Note: If you don't use lucide-react, you can replace these with your own SVG icons
import { Brain, ShieldCheck, Phone, AlertTriangle, Key, Headphones, Award, Mail, MessageSquare } from 'lucide-react';

export default function DefenderServices() {
  const services = [
    {
      icon: <Brain className="w-6 h-6 text-blue-600" />,
      title: "Drive impact with AI",
      description: "Boost collaboration through AI Companion, included at no additional cost."
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-blue-600" />,
      title: "Improve meeting outcomes",
      description: "Increase meeting effectiveness with modern collaboration solutions and seamless workflows."
    },
    {
      icon: <Phone className="w-6 h-6 text-blue-600" />,
      title: "Work from anywhere",
      description: "Communicate and collaborate effortlessly across locations and devices."
    },
    {
      icon: <AlertTriangle className="w-6 h-6 text-blue-600" />,
      title: "Major broadcast networks",
      description: "Boost collaboration through AI Companion, included at no additional cost."
    },
    {
      icon: <Key className="w-6 h-6 text-blue-600" />,
      title: "All-in-one platform",
      description: "Increase meeting effectiveness with modern collaboration solutions and seamless workflows."
    },
    {
      icon: <Headphones className="w-6 h-6 text-blue-600" />,
      title: "All-in-one platform",
      description: "Communicate and collaborate effortlessly across locations and devices."
    },
    // The bottom row is partially faded out in image_b3e0c9.png, indicating additional hidden content
    {
      icon: <Award className="w-6 h-6 text-blue-600" />,
      title: "Certified Security",
      description: "Rest easy with global compliance standard features built right in.",
      isFaded: true
    },
    {
      icon: <Mail className="w-6 h-6 text-blue-600" />,
      title: "Integrated Mail & Calendar",
      description: "Streamline your day without shifting between separate applications.",
      isFaded: true
    },
    {
      icon: <MessageSquare className="w-6 h-6 text-blue-600" />,
      title: "Team Chat",
      description: "Keep momentum going between meetings with rich chat messaging features.",
      isFaded: true
    }
  ];

  return (
    <section className="w-full  py-16 px-4 sm:px-6 lg:px-8 flex flex-col items-center container">
      
      {/* Header Heading */}
      <h2 className="text-3xl font-bold text-center tracking-tight text-slate-900 sm:text-4xl mb-16">
        What's included in our Zoom Services?
      </h2>

      {/* Services Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-10  w-full">
        {services.map((service, index) => (
          <div 
            key={index} 
            className={`flex flex-col items-start text-left p-2 transition-all duration-300 ${
              service.isFaded ? 'opacity-25 pointer-events-none select-none select-none blur-[0.5px]' : 'opacity-100'
            }`}
          >
            {/* White Rounded Square Icon Wrapper */}
            <div className="flex items-center justify-center w-12 h-12 bg-white rounded-2xl shadow-sm border border-white/60 mb-5">
              {service.icon}
            </div>

            {/* Content */}
            <h3 className="text-xl font-semibold text-slate-900 tracking-wide mb-3">
              {service.title}
            </h3>
            <p className="text-slate-600 text-sm leading-relaxed max-w-[280px] sm:max-w-none">
              {service.description}
            </p>
          </div>
        ))}
      </div>

      {/* View More Button */}
      <div className="mt-12">
        <button className="rounded-xl border border-[#2A446F]  px-6 py-2.5 text-sm font-semibold text-[#2A446F] shadow-sm backdrop-blur-md  transition-all duration-200">
          View More
        </button>
      </div>

    </section>
  );
}