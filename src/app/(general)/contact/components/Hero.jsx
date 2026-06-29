import HeroBlurBg from '@/components/reusables/HeroBlurBg';
import HoverButton from '@/components/ui/HoverButton';
import Image from 'next/image';

const HeroSection = () => {
  const floatingElements = [
    { id: 1, type: 'image', src: '/revamp/contact/amani.png', top: '10%', left: '22%', duration: '4s', delay: '0s' },
    { id: 2, type: 'image', src: '/revamp/contact/surendra.png', top: '32%', left: '10%', duration: '5.5s', delay: '-1.5s', label: 'Surendra@yourdomain.com' },
    { id: 3, type: 'icon', src: '/revamp/contact/msg.png', top: '65%', left: '16%', duration: '3.8s', delay: '-0.7s', bg: 'bg-[#8ba3b5]' },
    { id: 4, type: 'image', src: '/revamp/contact/subash.png', top: '78%', left: '30%', duration: '6s', delay: '-2.8s', label: 'subash@org.co' },
    { id: 5, type: 'image', src: '/revamp/contact/sneha.png', top: '82%', right: '40%', duration: '4.5s', delay: '-1.1s', label: 'help@company.com' },
    { id: 6, type: 'icon', src: '/revamp/contact/mail.png', top: '15%', right: '22%', duration: '5s', delay: '-3.2s', bg: 'bg-[#1da1f2]' },
    { id: 7, type: 'image', src: '/revamp/contact/katappa.png', top: '38%', right: '12%', duration: '3.5s', delay: '-0.4s' },
    { id: 8, type: 'image', src: '/revamp/contact/mohit.png', top: '72%', right: '20%', duration: '5.2s', delay: '-2.1s', label: 'admin@mail.com' },
  ];

  return (
    <section className="relative w-full lg:min-h-[80vh] flex items-center justify-center max-w-screen overflow-hidden  pt-6 mb-12">
   <HeroBlurBg color="#045DC3" />
      <div className="hidden lg:block absolute inset-0 pointer-events-none">
        {floatingElements.map((el) => (
          <div
            key={el.id}
            className="absolute flex flex-col items-center gap-2 animate-float"
            style={{
              top: el.top,
              left: el.left,
              right: el.right,
              animationDuration: el.duration,
              animationDelay: el.delay,
            }}
          >
            {el.label && (
              <span className="text-xs font-medium text-gray-800 bg-white/90 px-2 py-0.5 rounded-md whitespace-nowrap">
                {el.label}
              </span>
            )}

            <Image
              height={250}
              width={250}
              src={el.src}
              alt="User Avatar"
              className="w-16 h-16 2xl:size-25 rounded-full object-cover shadow-xl border-2 border-white pointer-events-auto"
            />
          </div>
        ))}
      </div>

      <div className="relative z-10 max-w-4xl px-4 text-center flex flex-col items-center">
        <h1 className=" mb-6">
          Round-the-Clock Assistance, <br className="hidden sm:block" /> Just For You!
        </h1>

        <p className="sm:text-lg text-[#202020] mb-10 max-w-2xl leading-relaxed">
          Fueling Your Vision In The Digital Age, Fast, Secure, And Future-Ready Web And Cloud Solutions From Nepal's Leading Hosting Provider.
        </p>

        <div className="flex  gap-4 w-full  justify-center items-center">
          <HoverButton className="px-8 py-3.5 bg-[#173a7c] text-white rounded-lg font-medium hover:bg-blue-900 transition-colors  w-auto">
            View Openings
          </HoverButton>
          <HoverButton className="px-8 py-3.5 bg-[#dbeafe] text-[#173a7c] rounded-lg font-medium hover:bg-blue-200 transition-colors  w-auto">
            About Us
          </HoverButton>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
