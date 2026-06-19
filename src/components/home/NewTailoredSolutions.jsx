"use client";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { useEffect, useRef, useState, useCallback, memo } from "react";
import HoverButton from "../ui/HoverButton";

gsap.registerPlugin(ScrollTrigger);

// ------------------- Default Data -------------------
const defaultFeatures = [
  {
    title: "Free Migration",
    description:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
    imageSrc: "/revamp/home/cloudhosting.png",
    altText: "Free migration chat and confirmation interface layout",
  },
  {
    title: "NVMe SSD, Free SSL",
    description:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
    imageSrc: "/revamp/home/cloudhosting.png",
    altText: "Server rack with speed and uptime indicators",
  },
  {
    title: "Local Payment",
    description:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
    imageSrc: "/revamp/home/cloudhosting.png",
    altText: "Local payment partner gateways like eSewa, fonepay, and khalti",
  },
  {
    title: "Free Migration",
    description:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
    imageSrc: "/revamp/home/cloudhosting.png",
    altText: "Free migration chat and confirmation interface layout",
  },
  {
    title: "NVMe SSD, Free SSL",
    description:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
    imageSrc: "/revamp/home/cloudhosting.png",
    altText: "Server rack with speed and uptime indicators",
  },
  {
    title: "Local Payment",
    description:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
    imageSrc: "/revamp/home/cloudhosting.png",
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
      className={`flex flex-col group rounded-2xl bg-white ${
        !isGridView ? "shrink-0 w-[85vw] md:w-[55vw] lg:w-[38vw] snap-center" : ""
      } ${cardClassName ?? ""}`}
    >
      {/* Image container */}
      <div
        className={`h-60 flex items-center justify-center overflow-hidden relative transition-transform duration-300 group-hover:-translate-y-1 ${
          imageWrapperClassName ?? ""
        }`}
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

      {/* Text content */}
      <div className="mt-5 p-6 text-black">
        <h3 className="text-xl font-semibold tracking-wide mb-2">
          {feature.title}
        </h3>
        <p className="text-[16px] leading-relaxed text-justify">
          {feature.description}
        </p>
      </div>
    </div>
  );
});

// ------------- Main Reusable Component -------------
export default function TailoredSolutions({
  // Data props
  features = defaultFeatures,
  heading = "Why work with Nest Nepal?",
  subheading = "Trusted by 25,000+ customers and powering 25,000+ websites, we drive business growth with reliable hosting, email, and security solutions.",

  // Layout & style overrides
  sectionClassName = "",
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
  const parentRef = useRef(null);
  const gsapContextRef = useRef(null);

  // Toggle handler (memoised)
  const handleViewToggle = useCallback(() => {
    setIsGridView((prev) => {
      const nextGrid = !prev;

      if (nextGrid === false) {
        // Switching to carousel: stop all GSAP animations
        if (gsapContextRef.current) {
          gsapContextRef.current.revert();
          gsapContextRef.current = null;
        }
      }
      // Switching to grid: animations will be reinitialised by the effect
      return nextGrid;
    });
  }, []);

  // GSAP scale animation – only when NOT in grid view & on desktop
  useEffect(() => {
    const shouldAnimate = window.innerWidth > 1000 && !isGridView;
    if (!shouldAnimate || !parentRef.current) return;

    const ctx = gsap.context(() => {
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
          },
        }
      );
    }, parentRef);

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
        ref={parentRef}
        className="relative mt-16 overflow-hidden mx-auto bg-[radial-gradient(186.47%_128.92%_at_50%_50%,#0953A8_0%,#042142_100%)] text-white py-20 px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-center"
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

          {showViewToggle && (
            <HoverButton
              onClick={handleViewToggle}
              className={`flex! items-center! gap-2 bg-[#D4E1FF]! text-black! font-medium text-xs sm:text-sm px-6 py-2.5 rounded-full! transition-colors duration-200 group shadow-md ${buttonClassName}`}
            >
              {isGridView ? buttonTextGridView : buttonTextCarouselView}
              <svg
                className="w-3.5 h-3.5 inline-flex ml-2 -translate-y-0.5 transform transition-transform duration-200"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25"
                />
              </svg>
            </HoverButton>
          )}
        </div>

        {/* Cards Container */}
        <div
          className={`w-full mt-4 container mx-auto ${
            isGridView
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