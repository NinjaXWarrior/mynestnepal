"use client";
import CustomButton from "@/components/reusables/CustomButton";
import Modal from "@/components/reusables/Modal";
import useEmblaCarousel from "embla-carousel-react";
import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import AutoScroll from "embla-carousel-auto-scroll";

const images = [
  "/images/optimized/about/one.jpeg",
  "/images/optimized/about/three.jpeg",
  "/images/optimized/about/four.jpeg",
  "/images/optimized/about/five.jpeg",
  "/images/optimized/about/23.jpeg",
  "/images/optimized/about/cup.jpeg",
  // "/images/optimized/about/about.png",
];

export default function HeroSection() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const cursorButtonRef = useRef(null);
  const cursorIconRef = useRef(null);
  const cursorRafRef = useRef(null);
  const cursorStateRef = useRef({
    x: 0,
    y: 0,
    isVisible: false,
    isRightSide: true,
  });

  const emblaOptions = useMemo(
    () => ({
      loop: true,
      align: "start",
      slidesToScroll: 1,
    }),
    [],
  );

  const [emblaRef, emblaApi] = useEmblaCarousel(emblaOptions, [
    AutoScroll({
      delay: 0,
      speed: 1,
      disableOnInteraction: false,
    }),
  ]);

  const slideItems = useMemo(
    () =>
      images.map((img, index) => ({
        id: img,
        src: img,
        alt: `Carousel ${index + 1}`,
      })),
    [],
  );

  useEffect(() => {
    return () => {
      if (cursorRafRef.current) {
        cancelAnimationFrame(cursorRafRef.current);
      }
    };
  }, []);

  const renderCursor = () => {
    const buttonElement = cursorButtonRef.current;
    const iconElement = cursorIconRef.current;

    if (!buttonElement || !iconElement) {
      return;
    }

    const { x, y, isVisible, isRightSide } = cursorStateRef.current;

    buttonElement.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
    buttonElement.style.opacity = isVisible ? "1" : "0";
    buttonElement.setAttribute(
      "aria-label",
      isRightSide ? "Next slide" : "Previous slide",
    );

    if (isRightSide) {
      iconElement.classList.remove("rotate-180");
      return;
    }

    iconElement.classList.add("rotate-180");
  };

  const scheduleCursorRender = () => {
    if (cursorRafRef.current) {
      return;
    }

    cursorRafRef.current = requestAnimationFrame(() => {
      renderCursor();
      cursorRafRef.current = null;
    });
  };

  return (
    <>
      <Modal isModalOpen={isModalOpen} setIsModalOpen={setIsModalOpen} />
      <section className="relative z-10 w-full pt-16 lg:pt-30  bg-white overflow-hidden ">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-80 text-center flex flex-col items-center">
          {/* Floating Elements */}

          {/* Left Testimonial Capsule */}
          <div className="hidden md:flex absolute left-6 2xl:left-1 top-50 lg:top-60 2xl:top-32 bg-[#2563EB] text-white text-sm 2xl:text-base px-4 lg:px-6 py-2 lg:py-3 rounded-full items-center gap-3 shadow-lg shadow-blue-500/20 z-20 animate-float-diagonal">
            <div className="bg-white text-blue-600 font-bold  w-8 h-8 flex text-xs lg:text-base items-center justify-center rounded-full">
              BK
            </div>
            <div className="text-left">
              <p className=" font-semibold text-xs lg:text-base leading-tight capitalize">
                sabina chaudhary
              </p>
              <p className=" text-blue-100  text-xs lg:text-base leading-tight">
                Super fast and reliable!
              </p>
            </div>
          </div>

          {/* Right Badge Capsule */}
          <div className="hidden text-xs lg:text-base md:inline-flex absolute right-12 lg:right-8 top-40 lg:top-48 bg-[#2563EB] text-white px-4 lg:px-6 py-2 lg:py-3 rounded-full font-medium  shadow-lg shadow-blue-500/20 z-20 animate-float-diagonal-reverse">
            Tested & Trusted
          </div>

          {/* Floating Cursors */}
          <div className="absolute hidden md:block top-34 left-50 lg:top-45 lg:left-70 2xl:left-66 2xl:top-16 not-only:text-[#3B82F6] animate-float-diagonal">
            <Image
              height={100}
              width={100}
              src="/images/optimized/about/elipse.svg"
              alt="float1"
              className="size-24 object-contain "
            />
            {/* <Navigation className="w-8 h-8 -rotate-30 fill-[#3B82F6] opacity-80" strokeWidth={1} /> */}
          </div>

          <div className="absolute hidden md:block top-24 right-35 lg:right-48 lg:top-30 text-[#3B82F6] z-10 animate-float-diagonal-reverse">
            <Image
              height={100}
              width={100}
              src="/images/optimized/about/elipse.svg"
              alt="float1"
              className="size-24 -rotate-100 object-contain "
            />
          </div>

          {/* Header Content */}
          <h1 className="heading1 sm:max-w-md md:max-w-2xl lg:max-w-4xl z-25">
            Redefining Digital Standards, One Click at a Time
          </h1>

          <p className="mt-6 text-base md:text-lg text-gray-600 max-w-2xl font-medium leading-relaxed">
            Fueling your vision in the digital age, fast, secure, and
            future-ready web and cloud solutions from Nepal’s leading hosting
            provider.
          </p>

          <div className="mt-8">
            <CustomButton type="button" onClick={() => setIsModalOpen(true)}>
              Contact Us
            </CustomButton>
          </div>
        </div>

        {/* Embla Slider */}
        <div className="relative mt-6 mb-10 select-none">
          <div className="absolute z-40 hidden md:block   pointer-events-none -top-5 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <svg
              width="2289"
              height="218"
              viewBox="0 0 2289 218"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-[130vw] "
            >
              <ellipse cx="1144.5" cy="109" rx="1144.5" ry="109" fill="white" />
            </svg>
          </div>
          <div className="absolute z-60  hidden md:block -bottom-5 left-1/2 -translate-x-1/2 translate-y-1/2">
            <svg
              width="2324"
              height="218"
              viewBox="0 0 2324 218"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-[130vw] "
            >
              <path
                d="M2323.6 151.281C2323.6 91.0822 1786.78 0 1154.69 0C522.598 0 0 91.0822 0 151.281C0 211.48 522.598 218 1154.69 218C1786.78 218 2323.6 211.48 2323.6 151.281Z"
                fill="white"
              />
            </svg>
          </div>

          <div className="group relative">
            <div ref={emblaRef} className="overflow-hidden relative ">
              <div className="flex gap-4 px-4">
                {slideItems.map((slide) => (
                  <div
                    key={slide.id}
                    className="min-w-0 flex-[0_0_88%] sm:flex-[0_0_70%] md:flex-[0_0_56%] lg:flex-[0_0_25%] "
                  >
                    <div className="relative aspect-300/280 lg:min-h-[70vh] w-full overflow-hidden bg-gray-100">
                      <img
                        src={slide.src}
                        alt={slide.alt}
                        className="h-full w-full object-cover object-center pointer-events-none"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
