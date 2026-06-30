"use client";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { memo, useEffect, useRef, useState } from "react";

gsap.registerPlugin(ScrollTrigger);

// ------------------- Default Data -------------------
const defaultFeatures = [
  {
    title: "Instant Server Deployment",
    description:
      "Upon completion of your payment transaction, our automated configuration system will set up, configure, and fully activate your international virtual private server.",
    imageSrc:
      "https://res.cloudinary.com/dltfmxs9j/image/upload/v1782462483/migration_ouxn9e.webp",
    altText: "Free migration chat and confirmation interface layout",
    imageClassName: "w-[380px] h-[220px] object-contain drop-shadow-2xl",
  },
  {
    title: "High-Speed Network",
    description:
      "Experience our ultra-fast internet infrastructure architecture, which provides a high-speed connection that enables fast data transfers and minimal global network lag.",
    imageSrc:
      "https://res.cloudinary.com/dltfmxs9j/image/upload/v1782462484/secure_dtxdht.webp",
    altText: "Server rack with speed and uptime indicators",
    imageClassName: " h-full w-full object-left object-cover",
  },
  {
    title: "Local Payment Options",
    description:
      "Pay for your enterprise global hosting in Nepalese Rupees easily using popular digital wallets like eSewa, Khalti, Fonepay, or direct local corporate bank transfers.",
    imageSrc: "/revamp/home/tailored/payments.webp",
    altText: "Local payment partner gateways like eSewa, fonepay, and khalti",
    imageClassName: "w-[350px]  h-[170px] object-contain",
    imageText: "Payment Methods",
  },
  {
    title: "99.9% Reliable Uptime",
    description:
      "Get the advantage of our 99.9% network uptime guarantee, ensuring that your virtual private servers and major business systems operate continuously without interruptions.",
    imageSrc:
      "https://res.cloudinary.com/dltfmxs9j/image/upload/v1782462483/backups_y83cby.webp",
    altText: "Free migration chat and confirmation interface layout",
    imageClassName:
      "object-contain object-top w-[340px] mx-8 mb-4 drop-shadow-2xl",
  },
  {
    title: "On-Demand Resource Scaling",
    description:
      "Instantly scale your server RAM allocations, processing cores, and NVMe SSD storage space directly inside your dashboard to handle sudden enterprise user traffic spikes.",
    imageSrc:
      "https://res.cloudinary.com/dltfmxs9j/image/upload/v1782462484/moeyback_i6fz1j.webp",
    altText: "Server rack with speed and uptime indicators",
    imageClassName:
      "object-contain w-[280px] -translate-y-12 drop-shadow-2xl  ",
  },
  {
    title: "24/7 Local Support",
    description:
      "Receive reliable 24/7 help from qualified local hosting experts via live chat, telephone, or support tickets to resolve technical issues fast and to get professional advice.",
    imageSrc: "/revamp/contact/livechat.webp",
    altText: "Local payment partner gateways like eSewa, fonepay, and khalti",
    imageClassName:
      "object-contain w-[95%] object-left object-cover rounded-lg  overflow-hidden m-2",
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
      className={`flex flex-col group  rounded-2xl overflow-hidden bg-white ${
        !isGridView
          ? "shrink-0 w-[85vw] md:w-[55vw] lg:w-[38vw] snap-center"
          : ""
      } ${cardClassName ?? ""}`}
    >
      {/* Image container */}

      {/* Text content */}
      <div className=" p-6 xl:p-8 text-black ">
        <h3 className="text-2xl font-semibold tracking-wide mb-2">
          {feature.title}
        </h3>
        <p className="text-[16px] text-[#222225] leading-relaxed text-justify">
          {feature.description}
        </p>
      </div>

      <div
        className={`h-60  flex flex-col  items-center    overflow- relative   ${imageWrapperClassName ?? ""}`}
      >
        {feature.imageText && (
          <p className="text-black text-xl font-medium text-left w-full px-6 xl:px-8">
            {feature.imageText}
          </p>
        )}
        <Image
          src={feature.imageSrc}
          alt={feature.altText}
          title={feature.altText}
          aria-label={feature.altText}
          height={360}
          width={360}
          loading="lazy"
          className={` ${imageClassName ?? ""} b`}
          sizes="(max-width: 768px) 85vw, (max-width: 1200px) 55vw, 380px"
        />
      </div>
    </div>
  );
});

// ------------- Main Reusable Component -------------
export default function TailoredSolutions({
  // Data props
  features = defaultFeatures,
  heading = " Why Choose Nest Nepal for International VPS Hosting?",
  subheading = "Trusted by 20,000+ customers and powering 25,000+ websites, we drive business growth with reliable hosting, email, and security solutions.",

  // Layout & style overrides
  sectionClassName = "",
  gridClassName = "",
  cardClassName = "",
  imageWrapperClassName = "",
  imageClassName = "",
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
        { scale: 0.93, clipPath: "inset(0% round 16px)" },
        {
          scale: 1,
          clipPath: "inset(0% round 0px)",
          ease: "linear",
          scrollTrigger: {
            trigger: tailorParentRef.current,
            start: "top 50%",
            end: "top top",
            scrub: 0.8,
          },
        },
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
      ref={tailorParentRef}
      className={`max-w-screen overflow-hidden mt-6 h-full min-h-screen ${sectionClassName}`}
    >
      <div
        className="relative  overflow-hidden mx-auto bg-[linear-gradient(116deg,#1A326D_28.88%,#045DC3_98.12%)] text-white py-20 px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-center"
        style={{ zIndex: 10, isolation: "isolate" }}
      >
        {/* Header */}
        <div className="max-w-3xl w-full text-center mb-5 sm:mb-12 flex flex-col items-center">
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight mb-4 text-white!">
            {heading}
          </h2>
          <p className="text-white md:text-xl max-w-2xl leading-relaxed mb-6">
            {subheading}
          </p>
        </div>

        {/* Cards Container */}
        <div
          className={`w-full mt-4 container px-0! lg:px-4! mx-auto ${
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
              imageClassName={feature.imageClassName}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
