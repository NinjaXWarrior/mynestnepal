"use client";
import CustomButton from "@/components/reusables/CustomButton";
import Modal from "@/components/reusables/Modal";
import useEmblaCarousel from "embla-carousel-react";
import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import AutoScroll from "embla-carousel-auto-scroll";
import HoverButton from "@/components/ui/HoverButton";

const images = [
  "/images/optimized/about/one.jpeg",
  "/images/optimized/about/three.jpeg",
  "/images/optimized/about/four.jpeg",
  "/images/optimized/about/five.jpeg",
  "/revamp/about/boating.jpg",
  "/revamp/about/ladies.jpg",
  "/revamp/about/pokhara.jpg",
  "/revamp/about/pool.jpg",
  "/revamp/about/surendra.jpeg",
    "/revamp/about/pokhara.jpg",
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
      <section className="relative z-10 w-full pt-4  bg-white overflow-hidden ">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-80 text-center flex flex-col items-center">
          {/* Floating Elements */}

          {/* Left Testimonial Capsule */}
          <div className="hidden lg:flex absolute left-6 2xl:left-1 top-50 lg:top-55 2xl:top-30 bg-linear-to-tr from-[#1A326D] via-[#045DC3] to-[#286EF1] text-white text-sm 2xl:text-base px-4 lg:px-6 py-2 lg:py-3 rounded-full items-center gap-3 shadow-lg shadow-blue-500/20 z-20 animate-float-diagonal">
            Super fast and reliable!
          </div>

          {/* Right Badge Capsule */}
          <div className="hidden text-xs lg:text-base lg:inline-flex absolute right-12 lg:right-8 top-40 lg:top-48 bg-linear-to-tr from-[#1A326D] via-[#045DC3] to-[#286EF1] text-white px-4 lg:px-6 py-2 lg:py-3 rounded-full font-medium  shadow-lg shadow-blue-500/20 z-20 animate-float-diagonal-reverse">
            Tested & Trusted
          </div>

          {/* Floating Cursors */}
          <div className="absolute hidden lg:block top-34 left-45 lg:top-40 lg:left-55 2xl:left-55 2xl:top-25 not-only:text-[#3B82F6] animate-float-diagonal">
            <svg xmlns="http://www.w3.org/2000/svg" width="87" height="88" viewBox="0 0 87 88" fill="none">
  <g filter="url(#filter0_d_58238_15174)">
    <path fill-rule="evenodd" clip-rule="evenodd" d="M41.4042 52.1572C41.5939 53.5276 43.4728 53.7682 44.0016 52.4897L50.4628 36.867C50.8904 35.8331 49.9529 34.7552 48.8696 35.0353L32.268 39.3278C30.9319 39.6733 30.905 41.5607 32.2305 41.9442L39.4689 44.0386C39.9834 44.1875 40.3622 44.6252 40.4356 45.1558L41.4042 52.1572Z" fill="#286EF1"/>
    <path d="M39.7248 52.3896C40.1514 55.4732 44.379 56.0145 45.5687 53.1378L52.0299 37.5152C52.992 35.1887 50.8827 32.7634 48.4454 33.3936L31.8437 37.6861C28.8377 38.4633 28.7769 42.7101 31.7594 43.573L38.7863 45.6063L39.7248 52.3896Z" fill="url(#paint0_linear_58238_15174)" stroke="#286EF1" stroke-opacity="0.2" stroke-width="3.39133" stroke-miterlimit="16"/>
  </g>
  <defs>
    <filter id="filter0_d_58238_15174" x="3.44177" y="9.88988" width="74.9446" height="73.962" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
      <feFlood flood-opacity="0" result="BackgroundImageFix"/>
      <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
      <feOffset dy="2.71307"/>
      <feGaussianBlur stdDeviation="12.2088"/>
      <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0"/>
      <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_58238_15174"/>
      <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_58238_15174" result="shape"/>
    </filter>
    <linearGradient id="paint0_linear_58238_15174" x1="38.1245" y1="49.5291" x2="53.6994" y2="27.858" gradientUnits="userSpaceOnUse">
      <stop stop-color="#1A326D"/>
      <stop offset="1" stop-color="#045DC3"/>
    </linearGradient>
  </defs>
</svg>
          </div>

          <div className="absolute hidden lg:block top-24 right-35 lg:right-48 lg:top-30 text-[#3B82F6] z-10 animate-float-diagonal-reverse">
            <svg xmlns="http://www.w3.org/2000/svg" className="-rotate-100" width="87" height="88" viewBox="0 0 87 88" fill="none">
  <g filter="url(#filter0_d_58238_15174)">
    <path fill-rule="evenodd" clip-rule="evenodd" d="M41.4042 52.1572C41.5939 53.5276 43.4728 53.7682 44.0016 52.4897L50.4628 36.867C50.8904 35.8331 49.9529 34.7552 48.8696 35.0353L32.268 39.3278C30.9319 39.6733 30.905 41.5607 32.2305 41.9442L39.4689 44.0386C39.9834 44.1875 40.3622 44.6252 40.4356 45.1558L41.4042 52.1572Z" fill="#286EF1"/>
    <path d="M39.7248 52.3896C40.1514 55.4732 44.379 56.0145 45.5687 53.1378L52.0299 37.5152C52.992 35.1887 50.8827 32.7634 48.4454 33.3936L31.8437 37.6861C28.8377 38.4633 28.7769 42.7101 31.7594 43.573L38.7863 45.6063L39.7248 52.3896Z" fill="url(#paint0_linear_58238_15174)" stroke="#286EF1" stroke-opacity="0.2" stroke-width="3.39133" stroke-miterlimit="16"/>
  </g>
  <defs>
    <filter id="filter0_d_58238_15174" x="3.44177" y="9.88988" width="74.9446" height="73.962" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
      <feFlood flood-opacity="0" result="BackgroundImageFix"/>
      <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
      <feOffset dy="2.71307"/>
      <feGaussianBlur stdDeviation="12.2088"/>
      <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0"/>
      <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_58238_15174"/>
      <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_58238_15174" result="shape"/>
    </filter>
    <linearGradient id="paint0_linear_58238_15174" x1="38.1245" y1="49.5291" x2="53.6994" y2="27.858" gradientUnits="userSpaceOnUse">
      <stop stop-color="#1A326D"/>
      <stop offset="1" stop-color="#045DC3"/>
    </linearGradient>
  </defs>
</svg>
          </div>

          {/* Header Content */}
          <h1 className=" sm:max-w-md md:max-w-2xl lg:max-w-3xl z-25">
            Redefining Digital Standards, One Click at a Time
          </h1>

          <p className="mt-6 text-base md:text-lg text-[#202020] max-w-2xl leading-relaxed">
            Fueling your vision in the digital age, fast, secure, and
            future-ready web and cloud solutions from Nepal’s leading hosting
            provider.
          </p>

          <div className="mt-8 flex gap-4 items-center">
            <HoverButton type="button" className="bg-linear-to-tr from-[#1A326D] via-[#045DC3] to-[#286EF1]" onClick={() => setIsModalOpen(true)}>
              View Open Position
            </HoverButton>
              <HoverButton type="button" className="bg-[#D4E1FF] text-black rounded-full " onClick={() => setIsModalOpen(true)}>
              View Open Position
            </HoverButton>
          </div>
        </div>

        {/* Embla Slider */}
        <div className="relative mt-16 mb-10 select-none">
          
          <div className="group relative">
            <div ref={emblaRef} className="overflow-hidden relative ">
              <div className="flex gap-4 px-4">
                {slideItems.map((slide, idx) => (
                  <div
                    key={slide.id}
                    className="min-w-0 flex-[0_0_88%] sm:flex-[0_0_70%] md:flex-[0_0_56%] lg:flex-[0_0_25%] flex items-end"
                  >
                    <div className={`relative overflow-hidden w-full ${idx % 2 === 0 ? "h-[45vh] lg:h-[50vh]" : "h-[25vh] lg:h-[40vh]"}`}>
                      <img
                        src={slide.src}
                        alt={slide.alt}
                        className="w-full h-full rounded-sm overflow-hidden object-cover object-center pointer-events-none"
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
