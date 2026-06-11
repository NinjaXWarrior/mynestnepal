import React from 'react';

const EmailSection = () => {
 
  return (
    <section className="relative w-full min-h-[628px] overflow-hidden flex items-center justify-center px-10"
      style={{ background: "linear-gradient(180deg, #FCEDC7 0%, #FFF8F3 129.06%);" }}>

      <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative">

        <div className="relative h-[400px] hidden lg:block">
{/* in this section video is rendered */}
         
        </div>

        {/* Right Side: Text Content */}
        <div className="flex flex-col items-start text-left z-10">
          <h2 className='text-[#202020] mb-4 leading-tight'>
           Stay professional with email@yourdomain.com
          </h2>
          <p className="text-[#311F10] text-lg max-w-lg mb-4 leading-relaxed">
           Build strong brand authority with a custom domain email for your entire team. Unique, professional addresses give your company the direct visibility and authenticity needed to build trust with clients.
          </p>
          <button className="bg-[#0067FF] hover:bg-blue-700 text-white font-medium px-8 py-3 rounded-md shadow-lg transition-all active:scale-95">
            Get Started
          </button>
        </div>

      </div>

      {/* Decorative Blur Backgrounds */}
      <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-orange-200/30 rounded-full blur-3xl -z-10" />
    </section>
  );
};

export default EmailSection;