
"use client"
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';
import { useEffect, useRef } from 'react';
import HoverButton from '../ui/HoverButton';

gsap.registerPlugin(ScrollTrigger)

const featuresData = [
  {
    title: 'Free Migration',
    description: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. ',
    imageSrc: '/revamp/google/whychoose3.webp',
    altText: 'Free migration chat and confirmation interface layout'
  },
  {
    title: 'NVMe SSD, Free SSL',
    description: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry.',
    imageSrc: '/revamp/google/whychoose3.webp',
    altText: 'Server rack with speed and uptime indicators'
  },
  {
    title: 'Local Payment',
    description: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. ',
    imageSrc: '/revamp/google/whychoose3.webp',
    altText: 'Local payment partner gateways like eSewa, fonepay, and khalti'
  },
  {
    title: 'Free Migration',
    description: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry.',
    imageSrc: '/revamp/google/whychoose3.webp',
    altText: 'Free migration chat and confirmation interface layout'
  },
  {
    title: 'NVMe SSD, Free SSL',
    description: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry.',
    imageSrc: '/revamp/google/whychoose3.webp',
    altText: 'Server rack with speed and uptime indicators'
  },
  {
    title: 'Local Payment',
    description: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. ',
    imageSrc: '/revamp/google/whychoose3.webp',

    altText: 'Local payment partner gateways like eSewa, fonepay, and khalti'
  }
];

export default function NewTailoredSolutions() {
  const parentRef = useRef();
  const cardsRef = useRef();

  useEffect(() => {
    // Only apply animations if screen width is greater than 1024px (lg breakpoint)
    if (window.innerWidth <= 1024) {
      return;
    }

    const ctx = gsap.context(() => {
      // Animation 1: Scale up effect
      gsap.fromTo(
        parentRef.current,
        { scale: 0.93, borderRadius: "16px" },
        {
          scale: 1,
          borderRadius: "0px",
          ease: "linear",
          scrollTrigger: {
            trigger: parentRef.current,
            start: "top 60%",
            end: "top 20%",
            scrub: 1,
            pin: false
          }
        }
      );

      // Animation 2: Horizontal scroll cards
      gsap.to(cardsRef.current, {
        x: "-75%",
        ease: "none",
        scrollTrigger: {
          trigger: parentRef.current,
          start: "top top",
          end: "+=200%",
          scrub: 1,
          pin: true
        }
      });
    });

    // Handle resize to clean up animations if screen becomes smaller
    const handleResize = () => {
      if (window.innerWidth <= 1024) {
        ctx.revert();
      }
    };

    window.addEventListener('resize', handleResize);

    return () => {
      ctx.revert();
      window.removeEventListener('resize', handleResize);
    };
  }, []);
  return (
    <section ref={parentRef} className=" mt-16 w-screen min-h-screen overflow-hidden mx-auto  bg-linear-to-br from-[#0c397a] via-[#082959] to-[#041635] text-white py-20 px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-center">

      {/* Header Section */}
      <div className="max-w-3xl w-full text-center mb-12 flex flex-col items-center">
        <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight mb-4 text-white!">
          Why work with Nest Nepal?
        </h2>
        <p className="text-white md:text-xl max-w-2xl leading-relaxed mb-6 ">
          Trusted by 25,000+ customers and powering 25,000+ websites, we drive business growth with reliable hosting, email, and security solutions.
        </p>

        {/* View All Button */}
        <HoverButton className=" flex! items-center! gap-2 bg-[#D4E1FF]! text-black! font-medium text-xs sm:text-sm px-6 py-2.5 rounded-full!  transition-colors duration-200 group shadow-md ">
          View All
          <svg
            className="w-3.5 h-3.5 inline-flex ml-2 -translate-y-0.5 transform transition-transform duration-200 "
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
          </svg>
        </HoverButton>
      </div>

      {/* Grid Container */}
      <div ref={cardsRef} className=" w-full flex flex-wrap lg:flex-nowrap lg:max-w-[85%] overflow-  gap-12 mt-4">
        {featuresData.map((feature, index) => (
          <div key={index} className="flex flex-col group w-fit lg:w-110 rounded-2xl bg-white shrink-0">

            {/* Visual Container (White Card) */}


            {/* Typography Content (Below Card) */}
            <div className="mt-5 p-6 text-black">
              <h3 className="text-xl font-semibold tracking-wide mb-2 ">
                {feature.title}
              </h3>
              <p className=" text-[16px] leading-relaxed  text-justify  ">
                {feature.description}
              </p>

              <div className="my-4">
                {[...Array(3)].map((_, index) => (
                  <li key={index} className='flex gap-2 items-center'><svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M14.0303 3.96967C14.3232 4.26256 14.3232 4.73744 14.0303 5.03033L7.67175 11.3889C7.30075 11.7599 6.69925 11.7599 6.32825 11.3889L3.46967 8.53033C3.17678 8.23744 3.17678 7.76256 3.46967 7.46967C3.76256 7.17678 4.23744 7.17678 4.53033 7.46967L7 9.93934L12.9697 3.96967C13.2626 3.67678 13.7374 3.67678 14.0303 3.96967Z" fill="#673DE6" />
                  </svg> Lorem ipsum dolor sit amet.</li>
                ))}
              </div>
            </div>

            <div className="h-60 flex items-center justify-center overflow-hidden relative transition-transform duration-300 group-hover:-translate-y-1">
              <div className="relative w-full h-full">
                <Image
                  src={feature.imageSrc}
                  alt={feature.altText}
                  fill
                  className="object-cover object-center"
                  sizes="(max-w-768px) 100vw, (max-w-1200px) 50vw, 33vw"
                />
              </div>
            </div>

          </div>
        ))}
      </div>

    </section>
  );
}