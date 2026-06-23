import HoverButton from '@/components/ui/HoverButton';
import React from 'react';

const EmailSection = () => {

  return (
    <section className="relative w-full  overflow-hidden flex items-center justify-center px-10 py-8"
      style={{ background: "linear-gradient(180deg, #FCEDC7 0%, #FFF8F3 129.06%)" }}>

      <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative">

        <div className="relative h-[400px] hidden lg:block">
          <video src={"/video/zoho.mp4"} autoPlay muted loop className='' />
        </div>

        <div className="flex flex-col items-start text-left z-10">
          <h2 className='text-[#202020] mb-4 text-2xl! sm:text-4xl! leading-tight'>
            Stay professional with email@yourdomain.com
          </h2>
          <p className="text-[#311F10] text-lg max-w-lg mb-4 leading-relaxed">
            Build strong brand authority with a custom domain email for your entire team. Unique, professional addresses give your company the direct visibility and authenticity needed to build trust with clients.
          </p>
          <HoverButton className="bg-[#0067FF] hover:bg-[#0067FF] text-white font-medium px-8 py-3 rounded-md shadow-lg transition-all active:scale-95">
            Get Started
          </HoverButton>
        </div>

      </div>

      <div className="absolute top-0 h-30 left-0 right-0 bg-linear-to-b from-[#F8F9FA] " />
      <div className="absolute bottom-0 h-30 left-0 right-0 bg-linear-to-t from-[#F8F9FA] " />

    </section>
  );
};

export default EmailSection;