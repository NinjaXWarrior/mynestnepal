"use client";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import AutoScroll from "embla-carousel-auto-scroll";

const logos = [
  {
    src: "/images/optimized/trusted/tl1.png",
    alt: "Government of Nepal logo",
    className: "lg:py-8",
  },
  {
    src: "/images/optimized/trusted/logo2.png",
    alt: "CAN logo",
    className: "py-4 lg:py-8",
  },
  {
    src: "/images/optimized/trusted/logo3.png",
    alt: "Bizbazar",
  },
  {
    src: "/images/optimized/trusted/logo4.png",
    alt: "Chaudhary Group",
    className: "py-2",
  },
  { src: "/images/optimized/trusted/logo5.png", alt: "Nagarik logo" },
  { src: "/images/optimized/trusted/logo6.png", alt: "IMS Group logo" },
  {
    src: "/images/optimized/trusted/logo7.png",
    alt: "DHI happier logo",
    className: "py-4 lg:py-8",
  },
];

const TrustedBy = ({ bgColor = "", showBorder = true }) => {
  const [emblaRef] = useEmblaCarousel({ loop: true }, [
    AutoScroll({ speed: 1, stopOnInteraction: false, stopOnMouseEnter: true }),
  ]);

  const validLogos = logos.filter((logo) => logo?.src && logo?.alt);

  return (
    <section className={`${bgColor}`}>
      <div className=" p-2 lg:p-4 pt-4 container">
        {showBorder && (
          <div className="h-0.5 w-full mb-3 lg:mb-0 bg-linear-to-r from-gray-50/50 via-gray-200 to-gray-50/50" />
        )}
        <div className=" flex justify-center">
          <div className="w-full lg:divide-x-2 divide-[#36415331] flex flex-col lg:flex-row items-center">
            <div
              className={
                " lg:max-w-52 text-center lg:text-left lg:mr-5 xl:pr-4 font-medium text-[18px] 2xl:text-xl text-black w-full leading-[120%] "
              }
            >
              Trusted by Leading Brands
            </div>
            {/* mobile */}
            <div className="lg:hidden  overflow-hidden" ref={emblaRef}>
              <div className="flex items-center">
                {validLogos.map(({ src, alt, className }, index) => (
                  <div
                    className={`${index < 2 ? "flex-[0_0_20%] sm:flex-[0_0_40%] md:flex-[0_0_30%]" : "flex-[0_0_40%] md:flex-[0_0_20%]"} min-w-0 px-2 sm:px-4`}
                    key={`${src}-${index}`}
                  >
                    <div
                      className={`relative flex items-center justify-center ${index < 2 ? "h-20" : "h-15"}`}
                    >
                      <Image
                        width={200}
                        height={100}
                        className={`object-contain pointer-events-none h-full w-full ${className || ""}`}
                        src={src}
                        alt={alt}
                        title={alt}
                        aria-label={alt}
                        loading="lazy"
                        quality={55}
                        sizes={
                          index < 2
                            ? "(max-width: 1024px) 20vw, 10vw"
                            : "(max-width: 1024px) 40vw, 10vw"
                        }
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* desktop */}
            <div className="hidden lg:flex items-center justify-between gap-x-8 w-full">
              {validLogos.map(({ src, alt, className }, index) => (
                <div
                  className={`shrink-0 relative flex items-center justify-center ${index < 2 ? "h-32" : "h-24"}`}
                  key={src}
                >
                  <Image
                    width={500}
                    height={500}
                    className={`object-contain pointer-events-none h-full ${index < 2 ? "w-[10vw]" : "w-[7vw]"} ${className || ""}`}
                    src={src}
                    alt={alt}
                    title={alt}
                    aria-label={alt}
                    loading="lazy"
                    quality={55}
                    sizes={index < 2 ? "10vw" : "7vw"}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
        {showBorder && (
          <div className="h-0.5 w-full bg-linear-to-r from-gray-50/50 via-gray-200 to-gray-50/50" />
        )}
      </div>
    </section>
  );
};

export default TrustedBy;
