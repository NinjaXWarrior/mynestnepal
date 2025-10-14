"use client";

import { useRef, useState, useEffect } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Link from "next/link";
import { poppinsfont } from "../font/poppins";
import { dmsansfont } from "../font/dmsans";

function PeoplesChoice() {
  const testimonials = [
    {
      id: 1,
      name: "Fantech Nepal",
      role: "Nest Nepal Customer",
      text: "Nest Nepal provides the best ecommerce hosting in Nepal. Running multiple eCommerce sites without reliable hosting was always a tough task. So, we are amazed by Nest Nepal's hosting after our recent cloud migration. We will say that Nest Nepal is one of the best web hosting companies in Nepal.",
    },
    {
      id: 2,
      name: "Sushant Raya",
      role: "Nest Nepal Customer",
      text: "Your best option for hosting in Nepal and more! I've been with Nest Nepal for several months now, and I couldn't be happier. Their customer support is top-notch and ready to help. They also offer a variety of services, from domain registration in Nepal to website building tools, all at very competitive prices. A fantastic all-in-one digital solution.",
    },
    {
      id: 3,
      name: "Bishnu Subedi",
      role: "Nest Nepal Customer",
      text: "I have great experience cloud hosting with Nest Nepal. They offer good hosting services in Nepal and globally at the best price. They also offer other services as well like Zoom, CRM in Nepal, and many more. So, I can recommend Nest Nepal for all types of hosting in Nepal and other digital services.",
    },
    {
      id: 4,
      name: "Victor Lasle",
      role: "Nest Nepal Customer",
      text: "I recently used Nest Nepal VPS for my global website hosting needs, and I am extremely satisfied with the service! The uptime has been flawless and my site loads quickly. Their customer support team is responsive & knowledgeable as well. Highly recommend Nest Nepal for anyone looking for reliable and affordable hosting in Nepal as well as globally.",
    },
    {
      id: 5,
      name: "Bijesh Amatya",
      role: "Nest Nepal Customer",
      text: "Nest Nepal is one of the best domain registration, hosting and Google Workspace providers in Nepal we ever have the opportunity to work with. Their customer support is very responsive and lightning quick. For these reasons and many more, we would recommend Nest Nepal for hosting in Nepal, as well as for other business solutions.",
    },
    {
      id: 6,
      name: "Sabina Chaudhary",
      role: "Nest Nepal Customer",
      text: "I recently chose Nest Nepal to host my website, and I am very satisfied with their service! From the seamless setup to their reliable uptime, Nest Nepal has exceeded my expectations. Whether you're a business owner or running a personal blog, I highly recommend Nest Nepal for high-quality web hosting in Nepal.",
    },
    {
      id: 7,
      name: "Yogesh Bahadur Singh",
      role: "Nest Nepal Customer",
      text: "I have been using Nest Nepal for years, and I am quite satisfied with their services. The hosting performance has been fast and reliable everytime. Their customer support has been responsive and helpful as well. I highly recommend Nest Nepal for anyone looking for affordable and reliable web hosting in Nepal!",
    },
    {
      id: 8,
      name: "Bikram Bohara",
      role: "Nest Nepal Customer",
      text: "Nest Nepal provides excellent hosting in Nepal with reliable uptime and fast server performance. Their customer support team is very responsive and helpful. The pricing is reasonable, and they offer a variety of hosting solutions suited for businesses of all sizes. Highly recommended for everyone!",
    },
    {
      id: 9,
      name: "Ajar Shrestha",
      role: "Nest Nepal Customer",
      text: "Been a satisfied customer of Nest Nepal for a few years now. I have been using their Google Workspace and Wordpress hosting service. They have been quick to solve my issues and are always ready to provide good service from their side. Do recommend them!",
    },
    {
      id: 10,
      name: "Raju Rai",
      role: "Nest Nepal Customer",
      text: "Amazing service from the team at Nest Nepal! I had an issue with my Microsoft Office 365 setup, and the support team helped me resolve it quickly. Highly recommended if you're looking for the best place to buy Microsoft Office 365 in Nepal!",
    },
    {
      id: 11,
      name: "Alex Tamang",
      role: "Nest Nepal Customer",
      text: "The team at Nest Nepal helped me with my Zoom integration. The setup was quick and simple, and I'm very satisfied with their customer service. I'd recommend Nest Nepal for everyone searching for an affordable Zoom license & subscription in Nepal.",
    },
    {
      id: 12,
      name: "Yogesh Bahadur Singh",
      role: "Nest Nepal Customer",
      text: "I have been using Nest Nepal for 2 years, and I am quite satisfied with all of their services. The hosting performance has been fast and reliable, and the uptime is excellent. I highly recommend Nest Nepal for anyone looking for affordable and reliable web hosting in Nepal!",
    },
  ];

  const ref = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [cardsPerView, setCardsPerView] = useState(4);

  // Calculate cards per view based on screen size
  useEffect(() => {
    const updateCardsPerView = () => {
      const width = window.innerWidth;
      if (width < 768) {
        setCardsPerView(1);
      } else if (width < 1024) {
        setCardsPerView(2);
      } else if (width < 1280) {
        setCardsPerView(3);
      } else {
        setCardsPerView(4);
      }
    };

    updateCardsPerView();
    window.addEventListener("resize", updateCardsPerView);
    return () => window.removeEventListener("resize", updateCardsPerView);
  }, []);

  const scrollToSlide = (index) => {
    if (ref.current) {
      const card = ref.current.children[0];
      const cardWidth = card.offsetWidth + 24; // card width + margin
      ref.current.scrollTo({
        left: cardWidth * index,
        behavior: "smooth",
      });
      setCurrentIndex(index);
    }
  };

  const handleNextSlide = () => {
    const maxIndex = testimonials.length - cardsPerView;
    const nextIndex = currentIndex >= maxIndex ? 0 : currentIndex + 1;
    scrollToSlide(nextIndex);
  };

  const handlePrevSlide = () => {
    const maxIndex = testimonials.length - cardsPerView;
    const prevIndex = currentIndex <= 0 ? maxIndex : currentIndex - 1;
    scrollToSlide(prevIndex);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      handleNextSlide();
    }, 4000);

    return () => clearInterval(interval);
  }, [currentIndex, cardsPerView]);

  return (
    <>
      <section className="px-4 md:px-6 my-10 container mx-auto">
        <div className="text-center mb-8 md:mb-12">
          <p
            className={`text-center text-lg md:text-xl text-[#1d2a3b] font-[500] ${poppinsfont}`}
          >
            Tens of Five Star Ratings.{" "}
            <span className="">Every Day.</span>
          </p>

          <h2
            className={`text-center text-[#1D2A3B] font-bold text-3xl md:text-4xl lg:text-5xl mt-4 md:mt-5 ${poppinsfont}`}
          >
            The Reason Behind{" "}
            <span className="">People's Choice...</span>
          </h2>
        </div>

        {/* Testimonials Scroll Container */}
        <div className="relative">
          <div
            ref={ref}
            className="flex overflow-x-auto scrollbar-hide snap-x snap-mandatory gap-6 pb-4"
            style={{
              scrollbarWidth: "none",
              msOverflowStyle: "none",
            }}
          >
            {testimonials.map((testimonial) => (
              <div
                key={testimonial.id}
                className="flex-shrink-0 w-full md:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] xl:w-[calc(25%-18px)] snap-start"
              >
                <div className="bg-[#f5f7f8] p-6 md:p-8 rounded-lg h-full flex flex-col">
                  <img
                    className="mx-auto md:mx-0 h-[18px] md:h-[20px] w-[90px] md:w-[100px] object-contain"
                    src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/8c15e762-1d8b-44d5-7612-27ce7d605500/public"
                    alt="5-star-rating"
                    loading="lazy"
                  />

                  <p
                    className={`text-base md:text-lg my-4 md:my-5 font-[300] leading-relaxed flex-grow ${dmsansfont}`}
                  >
                    {testimonial.text}
                  </p>

                  <div className="mt-auto">
                    <p
                      className={`font-medium text-sm md:text-base ${poppinsfont}`}
                    >
                      {testimonial.name}
                    </p>
                    <p className={`text-sm md:text-base ${dmsansfont}`}>
                      {testimonial.role}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Scroll bar indicator */}
          <div className="flex justify-center mt-6 gap-2">
            {Array.from({ length: testimonials.length - cardsPerView + 1 }).map(
              (_, index) => (
                <button
                  key={index}
                  onClick={() => scrollToSlide(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentIndex ? "bg-primaryBlue" : "bg-gray-300"
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              )
            )}
          </div>
        </div>

        {/* Bottom Section */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6 md:gap-8 mt-8 md:mt-12 px-2 md:px-4">
          {/* Trust Logos - Hidden on mobile, visible on md and up */}
          <div className="hidden md:flex flex-col gap-3 lg:gap-4 items-center justify-center lg:w-1/4">
            <img
              src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/2a129794-477f-4fac-4e4f-5aead76f9300/public"
              alt="trustpilot"
              className="h-auto w-[120px] lg:w-[140px]"
              loading="lazy"
            />
            <img
              src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/8c15e762-1d8b-44d5-7612-27ce7d605500/public"
              alt="5 star rating"
              className="w-[120px] lg:w-[150px] h-[22px] lg:h-[28px] object-contain"
              loading="lazy"
            />
          </div>

          {/* Rating Text - Responsive layout */}
          <div className="text-center lg:text-center lg:w-2/4">
            <div
              className={`flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 text-lg md:text-xl lg:text-2xl text-[#1d2a3b] ${poppinsfont}`}
            >
              <span>Our customers rate us</span>
              <span className="font-bold">Excellent</span>
              <img
                className="inline-block w-[100px] sm:w-[120px] md:w-[150px] h-[18px] sm:h-[22px] md:h-[28px] object-contain mx-1"
                src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/8c15e762-1d8b-44d5-7612-27ce7d605500/public"
                alt="trustpilot"
                loading="lazy"
              />
              <span>with</span>
            </div>
            <div
              className={`text-lg md:text-xl lg:text-2xl font-bold ${poppinsfont}`}
            >
              <Link
                href="https://www.trustpilot.com/review/nestnepal.com"
                className=""
              >
                Trustscore 4.6 out of 5
              </Link>
            </div>
          </div>

          <div className="flex justify-center lg:justify-end lg:w-1/4 gap-4 md:gap-6">
            <button
              className="flex items-center justify-center w-[45px] h-[45px] md:w-[55px] md:h-[55px] rounded-[50%] border-[2px] border-black hover:bg-black hover:text-white duration-300 transition-all ease-in-out cursor-pointer"
              onClick={handlePrevSlide}
              aria-label="Previous slide"
            >
              <ArrowLeft className="w-5 h-5 md:w-6 md:h-6" />
            </button>
            <button
              className="flex items-center justify-center w-[45px] h-[45px] md:w-[55px] md:h-[55px] rounded-[50%] border-[2px] border-black hover:bg-black hover:text-white duration-300 transition-all ease-in-out cursor-pointer"
              onClick={handleNextSlide}
              aria-label="Next slide"
            >
              <ArrowRight className="w-5 h-5 md:w-6 md:h-6" />
            </button>
          </div>
        </div>

        <div className="flex md:hidden flex-col gap-3 items-center justify-center mt-6">
          <img
            src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/2a129794-477f-4fac-4e4f-5aead76f9300/public"
            alt="trustpilot"
            className="h-auto w-[100px]"
            loading="lazy"
          />
          <img
            src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/8c15e762-1d8b-44d5-7612-27ce7d605500/public"
            alt="5 star rating"
            className="w-[100px] h-[18px] object-contain"
            loading="lazy"
          />
        </div>
      </section>

      <style jsx>{`
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </>
  );
}

export default PeoplesChoice;
