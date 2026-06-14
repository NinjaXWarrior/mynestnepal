
"use client"
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import HoverButton from '../ui/HoverButton';

gsap.registerPlugin(ScrollTrigger)

const featuresData = [
  {
    title: 'Free Migration',
    description: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. ',
    imageSrc: '/revamp/home/cloudhosting.png',
    altText: 'Free migration chat and confirmation interface layout'
  },
  {
    title: 'NVMe SSD, Free SSL',
    description: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry.',
    imageSrc: '/revamp/home/cloudhosting.png',
    altText: 'Server rack with speed and uptime indicators'
  },
  {
    title: 'Local Payment',
    description: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. ',
    imageSrc: '/revamp/home/cloudhosting.png',
    altText: 'Local payment partner gateways like eSewa, fonepay, and khalti'
  },
  {
    title: 'Free Migration',
    description: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry.',
    imageSrc: '/revamp/home/cloudhosting.png',
    altText: 'Free migration chat and confirmation interface layout'
  },
  {
    title: 'NVMe SSD, Free SSL',
    description: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry.',
    imageSrc: '/revamp/home/cloudhosting.png',
    altText: 'Server rack with speed and uptime indicators'
  },
  {
    title: 'Local Payment',
    description: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. ',
    imageSrc: '/revamp/home/cloudhosting.png',

    altText: 'Local payment partner gateways like eSewa, fonepay, and khalti'
  }
];

export default function NewTailoredSolutions() {
  const [isGridView, setIsGridView] = useState(false);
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
              <p className=" text-[16px] leading-relaxed  text-justify  ">
                {feature.description}
              </p>


            </div>

            <div className="h-60 flex items-center justify-center overflow-hidden relative transition-transform duration-300 group-hover:-translate-y-1">
            <div className="h-60 flex items-center justify-center overflow-hidden relative transition-transform duration-300 group-hover:-translate-y-1">
              <div className="relative w-full h-full">
                <Image
                  src={feature.imageSrc}
                  alt={feature.altText}
                  fill
                  className="object-contain object-center"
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