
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
  const gsapContextRef = useRef(null);

  // Handle view toggle between horizontal scroll and grid layout
  const handleViewToggle = () => {
    if (!isGridView) {
      // Save current scroll position before reverting animations
      const currentScrollY = window.scrollY;
      
      // Switching to grid view: stop animations
      if (gsapContextRef.current) {
        gsapContextRef.current.revert();
        gsapContextRef.current = null;
      }
      
      // Restore scroll position after revert to prevent page jump
      window.scrollTo(0, currentScrollY);
      
      setIsGridView(true);
    } else {
      // Switching back to horizontal view: set state to false
      // Animations will reinitialize via useEffect
      setIsGridView(false);
    }
  };

  useEffect(() => {
    // Viewport check: only initialize animations on desktop (> 1000px)
    if (window.innerWidth <= 1000) {
      return;
    }

    // Skip animation initialization if in grid view mode
    if (isGridView) {
      return;
    }

    // Add null checks for refs before creating animations
    if (!parentRef.current || !cardsRef.current) {
      console.warn('NewTailoredSolutions: Refs not attached, skipping animation');
      return;
    }

    // Create GSAP context scoped to parentRef for proper cleanup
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

    }, parentRef); // Scope context to parentRef

    // Store context in ref for later access in toggle and resize handlers
    gsapContextRef.current = ctx;

    // Handle resize to clean up animations if screen becomes smaller
    const handleResize = () => {
      if (window.innerWidth <= 1000) {
        if (gsapContextRef.current) {
          gsapContextRef.current.revert();
          gsapContextRef.current = null;
        }
      }
    };

    window.addEventListener('resize', handleResize);

    return () => {
      if (gsapContextRef.current) {
        gsapContextRef.current.revert();
        gsapContextRef.current = null;
      }
      window.removeEventListener('resize', handleResize);
    };
  }, [isGridView]);
  return (
    <section 
      ref={parentRef} 
      className="relative mt-16 w-screen min-h-screen overflow-hidden mx-auto bg-[radial-gradient(186.47%_128.92%_at_50%_50%,#0953A8_0%,#042142_100%)] text-white py-20 px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-center"
      style={{ zIndex: 10, isolation: 'isolate' }}
    >

      {/* Header Section */}
      <div className="max-w-3xl w-full text-center mb-12 flex flex-col items-center">
        <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight mb-4 text-white!">
          Why work with Nest Nepal?
        </h2>
        <p className="text-white md:text-xl max-w-2xl leading-relaxed mb-6 ">
          Trusted by 25,000+ customers and powering 25,000+ websites, we drive business growth with reliable hosting, email, and security solutions.
        </p>

        {/* View All Button */}
        <HoverButton 
          onClick={handleViewToggle}
          className=" flex! items-center! gap-2 bg-[#D4E1FF]! text-black! font-medium text-xs sm:text-sm px-6 py-2.5 rounded-full!  transition-colors duration-200 group shadow-md "
        >
          {isGridView ? "View Carousel" : "View All"}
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
      <div ref={cardsRef} className={"w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 mt-4 container mx-auto"

      }>
        {featuresData.map((feature, index) => (
          <div key={index} className={`flex flex-col group rounded-2xl bg-white ${!isGridView ? 'shrink-0 w-fit ' : ''}`}>

            {/* Visual Container (White Card) */}


            {/* Typography Content (Below Card) */}
            <div className="mt-5 p-6 text-black">
              <h3 className="text-xl font-semibold tracking-wide mb-2 ">
                {feature.title}
              </h3>
              <p className=" text-[16px] leading-relaxed  text-justify  ">
                {feature.description}
              </p>


            </div>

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