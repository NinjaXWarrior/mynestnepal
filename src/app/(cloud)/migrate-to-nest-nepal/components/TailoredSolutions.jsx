"use client";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { memo, useEffect, useRef, useState } from "react";

gsap.registerPlugin(ScrollTrigger);

// ------------------- Default Data -------------------
const defaultFeatures = [
  {
    title: "Free site Migration",
    description:
      "We move your existing files and databases to our servers safely with zero platform downtime.",
    imageSrc: "/temp/one.png",
    altText: "Free migration chat and confirmation interface layout",
  },
  {
    title: " Elastic Scalability on Demand",
    description:
      "Instantly upgrade your CPU cores, RAM, and storage space parameters as your traffic grows.",
    imageSrc: "/temp/two.png",
    altText: "Server rack with speed and uptime indicators",
  },
  {
    title: " Local Payment Support",
    description:
      "Pay for all your resources in Nepalese Rupees using eSewa, Khalti, Fonepay, or bank transfer.",
    imageSrc: "/temp/three.png",
    altText: "Local payment partner gateways like eSewa, fonepay, and khalti",
  },
  {
    title: "Automated Daily Backups",
    description:
      "Our system backs up your cloud files and databases every single day for safe restoration.",
    imageSrc: "/temp/one.png",
    altText: "Free migration chat and confirmation interface layout",
  },
  {
    title: "14 Day Money-back Guarantee",
    description:
      "Get a full refund within two weeks if our technical features do not meet your standards.",
    imageSrc: "/temp/two.png",
    altText: "Server rack with speed and uptime indicators",
  },
  {
    title: "24/7 Technical Assistance",
    description:
      "Access our experienced regional engineering team anytime through phone, chat, or tickets.",
    imageSrc: "/temp/three.png",
    altText: "Local payment partner gateways like eSewa, fonepay, and khalti",
  },
];

// ---------- Memoised Card Component ----------
const FeatureCard = memo(function FeatureCard({
  feature,
  isGridView,
  cardClassName,
  imageWrapperClassName,
  imageClassName,
}) {
  return (
    <div
      className={`flex flex-col group rounded-2xl overflow-hidden bg-white ${!isGridView ? "shrink-0 w-[85vw] md:w-[55vw] lg:w-[38vw] snap-center" : ""
        } ${cardClassName ?? ""}`}
    >
      {/* Image container */}


      {/* Text content */}
      <div className="mb-5 p-6 text-black">
        <h3 className="text-xl font-semibold tracking-wide mb-2">
          {feature.title}
        </h3>
        <p className="text-[16px] leading-relaxed text-justify">
          {feature.description}
        </p>
      </div>

      <div
        className={`h-60 flex items-center translate-y-3 justify-center overflow-hidden relative transition-transform duration-300  ${imageWrapperClassName ?? ""}`}
      >
        <div className="relative w-full h-full">
          <Image
            src={feature.imageSrc}
            alt={feature.altText}
            fill
            className={`object-contain object-center ${imageClassName ?? ""}`}
            sizes="(max-width: 768px) 85vw, (max-width: 1200px) 55vw, 38vw"
          />
        </div>
      </div>
    </div>
  );
});

// ------------- Main Reusable Component -------------
export default function TailoredSolutions({
  // Data props
  features = defaultFeatures,
  heading = "Why Choose Nest Nepal?",
  subheading = "Trusted by 20,000+ customers and powering 25,000+ websites, we drive business growth with reliable hosting, email, and security solutions.",

  // Layout & style overrides
  sectionClassName = " bg-linear-to-b from-[#F8F9FA] to-white",
  gridClassName = "",
  cardClassName = "",
  imageWrapperClassName = "",
  imageClassName = "",

  // Toggle button
  showViewToggle = true,
  buttonTextGridView = "View Carousel",
  buttonTextCarouselView = "View All",
  buttonClassName = "",
}) {
  const [isGridView, setIsGridView] = useState(true); // default to grid
  const tailorParentRef = useRef(null);
  const gsapContextRef = useRef(null);


  // GSAP scale animation – only when NOT in grid view & on desktop
  useEffect(() => {
    const shouldAnimate = window.innerWidth > 1000;
    if (!shouldAnimate || !tailorParentRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        tailorParentRef.current,
        { scale: 0.93, borderRadius: "16px" },
        {
          scale: 1,
          borderRadius: "0px",
          ease: "linear",
          scrollTrigger: {
            trigger: tailorParentRef.current,
            start: "top 60%",
            end: "top 5%",
            scrub: 1,
          },
        }
      );
    }, tailorParentRef);

    gsapContextRef.current = ctx;

    // Cleanup on resize (if screen becomes small) or on next toggle
    const handleResize = () => {
      if (window.innerWidth <= 1000 && gsapContextRef.current) {
        gsapContextRef.current.revert();
        gsapContextRef.current = null;
      }
    };

    window.addEventListener("resize", handleResize);

    return () => {
      if (gsapContextRef.current) {
        gsapContextRef.current.revert();
        gsapContextRef.current = null;
      }
      window.removeEventListener("resize", handleResize);
    };
  }, [isGridView]);

  return (
    <section
      className={`max-w-screen overflow-hidden min-h-screen ${sectionClassName}`}
    >
      <div
        ref={tailorParentRef}
        className="relative  overflow-hidden mx-auto bg-[radial-gradient(186.47%_128.92%_at_50%_50%,#0953A8_0%,#042142_100%)] text-white py-20 px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-center"
        style={{ zIndex: 10, isolation: "isolate" }}
      >
        {/* Header */}
        <div className="max-w-3xl w-full text-center mb-12 flex flex-col items-center">
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight mb-4 text-white!">
            {heading}
          </h2>
          <p className="text-white md:text-xl max-w-2xl leading-relaxed mb-6">
            {subheading}
          </p>

        </div>

        {/* Cards Container */}
        <div
          className={`w-full mt-4 container mx-auto ${isGridView
              ? `grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 ${gridClassName}`
              : "flex overflow-x-auto snap-x snap-mandatory gap-12 pb-4 scrollbar-hide"
            }`}
        >
          {features.map((feature, index) => (
            <FeatureCard
              key={feature.altText + index} // ensure stable key
              feature={feature}
              isGridView={isGridView}
              cardClassName={cardClassName}
              imageWrapperClassName={imageWrapperClassName}
              imageClassName={imageClassName}
            />
          ))}
        </div>
      </div>
    </section>
  );
}