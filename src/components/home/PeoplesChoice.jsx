"use client";

import Autoplay from "embla-carousel-autoplay";
import useEmblaCarousel from "embla-carousel-react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

function StarRating({ count }) {
  const totalStars = 5;
  const filledCount = Math.floor(count ?? 0);

  return (
    <div className="flex gap-[4px] ">
      {Array.from({ length: totalStars })?.map((_, i) => (
        <span
          key={i}
          className={`text-[24px] ${i < filledCount ? "text-[#FFC107]" : "text-gray-300"}`}
        >
          ★
        </span>
      ))}
    </div>
  );
}

function Avatar({ image, name }) {
  const hasValidImage = image && !image.endsWith("/");

  if (hasValidImage) {
    return (
      <Image
        className="w-full h-full object-cover rounded-full size-[46px]"
        src={image}
        alt={name}
        width={46}
        height={46}
      />
    );
  }

  return (
    <div className="w-full h-full flex items-center justify-center rounded-full bg-black text-white font-semibold uppercase text-sm">
      {name?.charAt(0)}
    </div>
  );
}

const testimonials = [
  {
    id: 1,
    name: "WebX Nepal",
    image: "/images/optimized/user/newuser1.png",
    role: "Nest Nepal Customer",
    star: 5,
    text: "Our website traffic keeps increasing, and Nest Nepal’s hosting keeps up without a hassle. With SSD cloud speed, free website migrations, daily backups, and 24/7 Nepal-based support, running our site has become completely stress-free. We never have to worry about downtime, and their team is always ready to help, making it feel like we have our own IT department.",
  },
  {
    id: 2,
    name: "Raju Maharjan",
    role: "Nest Nepal Customer",
    image: "/images/optimized/user/user1.png",
    star: 5,
    text: "We recently hopped to Nest Nepal for domain registration along with SSL service , the pricing was very optimal. The prompt support very appreciable coupled with highly technical experts. We are very grateful. Thank you Nest Nepal",
  },
  {
    id: 3,
    name: "Rajan Rai",
    role: "Nest Nepal Customer",
    image: "/images/optimized/user/user4.png",
    star: 4,
    text: "NestNepal provides exceptional service with reliable hosting and great customer support. I am fully satisfied with their performance, speed, and uptime. Highly recommended for anyone seeking quality web hosting solutions in Nepal!",
  },
  {
    id: 4,
    name: "Sadichhya Pradhanang",
    role: "Nest Nepal Customer",
    image: "/images/optimized/user/user3.png",
    star: 5,
    text: "They have an excellent support team that always addresses issues promptly and professionally. They know their system well, and even when problems arise, they acknowledge them and work efficiently to find a solution. I hope their service continues to remain this good and keeps getting even better.",
  },
  {
    id: 5,
    name: "Suraj Thakuri",
    role: "Nest Nepal Customer",
    image: "/images/optimized/user/user2.png",
    star: 4,
    text: "Great Support and Quick Solutions! I recently faced an issue with my website, and the team at Nest Nepal was extremely quick and helpful in resolving it. Their support team responded promptly, provided clear guidance, and ensured everything was fixed smoothly. I truly appreciate their efficiency and excellent service. Highly recommended!",
  },
];

function PeoplesChoice({
  bgColor = "white",
  trustedText = "rgba(40, 110, 241, 1)",
  trustedBg = "rgba(40, 110, 241, 0.14)",
  list = testimonials,
  title = (
    <>
      They succeeded online - <br /> Now it’s your turn
    </>
  ),
  tag = "Why Thousands Trust Nest Nepal",
  padding = "py-[2rem] lg:py-[4rem]",
}) {
  const autoplayPlugin = useRef(
    Autoplay({ delay: 4000, stopOnInteraction: false, stopOnMouseEnter: false }),
  );

  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      loop: true,
      align: "center",
      slidesToScroll: 1,
      breakpoints: {
        "(min-width: 1280px)": { slidesToScroll: 1 },
      },
    },
    [autoplayPlugin.current],
  );

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [scrollSnaps, setScrollSnaps] = useState([]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    setScrollSnaps(emblaApi.scrollSnapList());
    emblaApi.on("select", onSelect);
    onSelect();
    return () => emblaApi.off("select", onSelect);
  }, [emblaApi, onSelect]);

  const scrollTo = useCallback(
    (index) => emblaApi && emblaApi.scrollTo(index),
    [emblaApi],
  );

  const scrollPrev = useCallback(
    () => emblaApi && emblaApi.scrollPrev(),
    [emblaApi],
  );

  const scrollNext = useCallback(
    () => emblaApi && emblaApi.scrollNext(),
    [emblaApi],
  );

  return (
    <section
      className={`px-5 ${padding}`}
      style={{ background: bgColor }}
    >
      {/* Header */}
      <div className="mb-12 md:mb-14 max-w-5xl mx-auto">
        <p
          className="font-bold text-[14px] mb-5 rounded-full leading-6 px-5 py-1 w-fit mx-auto"
          style={{ background: trustedBg, color: trustedText }}
        >
          {tag}
        </p>
        <h3 className="font-semibold  text-[28px] sm:text-[32px] md:text-[40px] lg:text-[48px] max-w-2xl text-center leading-tight md:-tracking-[1.5px]  mx-auto">
          {title}
        </h3>
        <div className="mx-auto hidden md:flex gap-2 font-medium items-center justify-center mt-5">
          <p>Excellent</p>
          <Image
            alt="stars"
            height={200}
            width={200}
            src="/images/optimized/home/reviews.png"
            className="object-contain mb-px h-5 w-auto"
          />
          <p>300+</p>
          <a href="https://www.google.com/search?sxsrf=ANbL-n4ygjLU5bRyu3-iqcCXtsbS_hx5Sg:1777019497904&si=AL3DRZEsmMGCryMMFSHJ3StBhOdZ2-6yYkXd_doETEE1OR-qORiOi8bGTQtkp4drLfX2It18s-vMMYEzqMW2G25mT4R2xriXLkk1Kzs1tL3fLKcV1ko-Q8uaf645alVdsGH5iWEkp8Ez&q=Nest+Nepal+Reviews&cshid=1777019504625244" className="underline" target="blank">reviews on</a>
          <Image
            alt="trustpilot"
            height={20}
            width={80}
            src="/images/optimized/user/google.png"
            className="object-contain size-4.25 md:size-6"
          />



        </div>
      </div>
      {/* Embla Carousel */}
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex gap-4 px-4">
          {list?.map((testimonial) => (
            <div
              key={testimonial.id}
              className="shrink-0 w-full md:w-[calc((100%-1rem)/2)] lg:w-[calc((100%-4rem)/3)] pb-2 min-[2560px]:w-[calc((100%-3rem)/4)]"
            >
              <div className="bg-white border rounded-xl border-gray-200 p-6 h-full flex flex-col">
                <section className=" flex justify-between gap-3 items-center mb-3.5 ">
                  <div className="flex gap-4 items-center">
                    <div className="size-[2.8rem] shrink-0">
                      <Avatar
                        image={testimonial.image}
                        name={testimonial.name}
                      />
                    </div>
                    <div>
                      <p className="font-medium text-[16px]">
                        {testimonial.name}
                      </p>
                      <p className="text-[16px] text-gray-500">
                        {testimonial.role}
                      </p>
                    </div>
                  </div>
                  <Image
                    alt="stars"
                    height={42}
                    width={42}
                    src="/images/optimized/user/google.png"
                    className="object-contain w-[42px] h-auto"
                  />
                </section>

                <StarRating count={testimonial.star} />
                <p className="text-base md:text-[18px] mt-5 text-[#1D1E20] md:mt-9 font-normal tracking-normal flex-grow">
                  {testimonial.text}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default PeoplesChoice;
