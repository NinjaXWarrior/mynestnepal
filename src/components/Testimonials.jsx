"use client";

import TestimonialsData from "./TestimonialsData.json";

import "./Testimonials.css";
import Link from "next/link";
import { sourceserifprofont } from "./font/sourceserifpro";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import styled from "styled-components";
import onWheelSlider from "@/lib/plansScroll";
import { useRef } from "react";

function Testimonials() {
  const sliderRef = useRef(null);

  var settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 5000,
    pauseOnHover: true,
    adaptiveHeight: true,
    arrows: false,
  };

  const SliderWrap = styled.div`
    .slick-slider {
      -webkit-user-select: text;
      -khtml-user-select: text;
      -moz-user-select: text;
      -ms-user-select: text;
      user-select: text;
      .slick-list {
        .slick-track {
          display: flex !important;
          .slick-slide {
            height: inherit !important;
            display: flex !important;
            align-items: center !important;
            justify-content: center !important;
          }
        }
      }
    }
  `;

  return (
    <section class="px-4 lg:px-16 py-16 bg-[#D7E9FD]">
      <div class="container mx-auto">
        <div class="lg:flex gap-20 lg:gap-28 items-center">
          <div class="lg:w-1/2 mb-16 lg:mb-0">
            <p class="font-[500] mb-4 text-lg uppercase tracking-wider">
              testimonials and reviews
            </p>

            <h2
              class={
                "mb-5 font-[700] text-[#1D2A3B] text-4xl md:text-6xl leading-[42px] md:leading-[72px] " +
                sourceserifprofont
              }
            >
              What Clients are Saying about us
            </h2>

            <p class="font-[500] mb-5 text-[18px]">
              Don't just take our word for it, here is what some of our
              customers have to say
            </p>

            <Link
              href="https://www.trustpilot.com/review/nestnepal.com"
              target="_blank"
              class="text-[16px] text-[#1D4191] font-[500] capitalize underline underline-offset-4 flex items-center gap-2 mt-5 w-fit"
            >
              check trustpilot{" "}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="1.5"
                stroke="currentColor"
                class="w-6 h-6"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3"
                ></path>
              </svg>
            </Link>
          </div>
          <div
            className="lg:w-1/2"
            onMouseOver={() => {
              const html = document.querySelector("html");
              html.style.overscrollBehaviorX = "none";

              const body = document.querySelector("body");
              body.style.overscrollBehaviorX = "none";

              if (window?.safari) {
                history.pushState(null, null, location.href);
                window.onpopstate = function () {
                  history.go(1);
                };
              }
            }}
            onMouseOut={() => {
              const html = document.querySelector("html");
              html.style.overscrollBehaviorX = "auto";

              const body = document.querySelector("body");
              body.style.overscrollBehaviorX = "auto";
            }}
          >
            <SliderWrap
              className="w-full"
              onWheel={(e) => onWheelSlider(e, sliderRef)}
            >
              <Slider {...settings} ref={sliderRef}>
                {TestimonialsData.map((data, index) => (
                  <div
                    className="p-3 md:p-5 overflow-hidden relative flex items-center content-center"
                    key={index}
                  >
                    <div class="space-y-5 lg:space-y-10">
                      <p class="text-[18px] md:leading-8 leading-8 font-[400] text-black">
                        {data.testimonial}
                      </p>

                      <div class="flex items-center gap-[12px]">
                        <img
                          loading="lazy"
                          src={data.avatar}
                          alt="reviewer"
                          width="60px"
                          height="60px"
                          class="rounded-full"
                        />

                        <div>
                          <p class="font-semibold font-['source_serif_pro'] text-xl md:text-2xl">
                            {data.name}
                          </p>
                          <p class="md:text-lg">{data.designation}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </Slider>
            </SliderWrap>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
