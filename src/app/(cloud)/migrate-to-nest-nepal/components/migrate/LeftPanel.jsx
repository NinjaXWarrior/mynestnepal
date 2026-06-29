import React, { memo } from 'react';

const features = [
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
      </svg>
    ),
    title: 'Seamless Migration',
    desc: 'Our expert team handles your site migration with zero downtime',
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    title: 'Secure Process',
    desc: 'Your data is protected with enterprise-grade security measures',
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: '24/7 Support',
    desc: 'Our support team is available round the clock to assist you',
  },
];

const LeftPanel = memo(() => (
  <div className="lg:w-[45%] bg-radial from-[#045DC3] to-[#1A326D] text-white p-8 md:p-12 flex flex-col">
    <div className="mb-4">
      <span className="inline-block border border-blue-400/30 bg-white/10 text-sm font-medium px-4 py-1.5 rounded-full mb-6">
        With Minimum DownTime
      </span>
      <h3 className="text-3xl md:text-4xl font-bold leading-tight mb-4">
        Seamless Migration to Nest Nepal
      </h3>
      <p className="text-gray-200 leading-relaxed mb-8">
        Moving to a better hosting experience has never been easier! Let our experts handle the heavy lifting. Fill out the form and we'll migrate your website quickly.
      </p>
    </div>

    <div className="space-y-6 mt-4">
      {features.map((f) => (
        <div key={f.title} className="flex items-start gap-2">
          <svg className="w-5 h-5 m-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
      </svg>
          <div>
            <h3 className="font-semibold text-lg">{f.title}</h3>
            <p className="text-gray-200 text-sm">{f.desc}</p>
          </div>
        </div>
      ))}
    </div>
  </div>
));

LeftPanel.displayName = 'LeftPanel';
export default LeftPanel;
