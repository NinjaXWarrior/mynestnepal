"use client";

import { sourceserifprofont } from "../font/sourceserifpro";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import styled from "styled-components";
import { useRef } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Link from "next/link";

function PeoplesChoice(children) {
  var settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 5000,
    pauseOnHover: true,
    adaptiveHeight: true,
    arrows: false,
    responsive: [
      {
        breakpoint: 1280, // tablet breakpoint
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 768, // tablet breakpoint
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };

  const ref = useRef(null);

  const handleNextSlide = () => {
    ref.current.slickNext();
  };

  const handlePrevSlide = () => {
    ref.current.slickPrev();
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
            background-color: #f5f7f8 !important;
            padding: 2rem !important;
            border-radius: 0.25rem !important;
            margin-left: 1.25rem !important;
            margin-right: 1.25rem !important;
          }
        }
      }
    }
  `;

  return (
    <>
      <section class="px-4 my-10 container mx-auto">
        <p class="text-center text-xl text-[#1d2a3b] font-[500]">
          Tens of Five Star Ratings.{" "}
          <span class="text-[#00b67a]">Every Day.</span>
        </p>

        <h3
          class={
            "text-center text-[#1D2A3B] font-bold text-4xl md:text-6xl mt-5 mb-12 " +
            sourceserifprofont
          }
        >
          The Reason Behind <span className="text-primaryBlue">People's Choice...</span>
        </h3>

        <SliderWrap>
          <Slider {...settings} ref={ref}>
            <div>
              <img
                class="mx-auto sm:mx-0"
                loading="lazy"
                src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/8c15e762-1d8b-44d5-7612-27ce7d605500/public"
                alt="5-star-rating"
                width="100px"
              />

              <p class="text-lg my-5 font-[300]">
                They have good hosting in Nepal as well as very responsive
                customer service. They provide wide variety and range of hosting
                plans curated according to customer requirement.
              </p>

              <div>
                <p class="font-medium">Basanta Thapaliya</p>
                <p>Nest Nepal Customer</p>
              </div>
            </div>
            <div>
              <img
                class="mx-auto sm:mx-0"
                loading="lazy"
                src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/8c15e762-1d8b-44d5-7612-27ce7d605500/public"
                alt="5-star-rating"
                width="100px"
              />

              <p class="text-lg my-5 font-[300]">
                I have been using Nest Nepal as my hosting provider in Nepal for
                quite a while now and to my surprise the support team is always
                there even in the midnight to assist if anything goes out of
                track.
              </p>

              <div>
                <p class="font-medium">Yuvraj Timalsina</p>
                <p>Nest Nepal Customer</p>
              </div>
            </div>
            <div>
              <img
                class="mx-auto sm:mx-0"
                loading="lazy"
                src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/8c15e762-1d8b-44d5-7612-27ce7d605500/public"
                alt="5-star-rating"
                width="100px"
              />

              <p class="text-lg my-5 font-[300]">
                Nest Nepal is great at its work. Their hosting packages is ideal
                for any type of works. I have been using their hosting for a
                year and it's best web hosting in Nepal. Customer Support is
                also great.
              </p>

              <div>
                <p class="font-medium">Sulav Parajuli</p>
                <p>Nest Nepal Customer</p>
              </div>
            </div>
            <div>
              <img
                class="mx-auto sm:mx-0"
                loading="lazy"
                src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/8c15e762-1d8b-44d5-7612-27ce7d605500/public"
                alt="5-star-rating"
                width="100px"
              />

              <p class="text-lg my-5 font-[300]">
                NestNepal.com is one of the best web hosting in Nepal. They've
                been without fail being the affordable and quickest webhosting
                company around.
              </p>

              <div>
                <p class="font-medium">Dinesh Jung Rana</p>
                <p>Nest Nepal Customer</p>
              </div>
            </div>
            <div>
              <img
                class="mx-auto sm:mx-0"
                loading="lazy"
                src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/8c15e762-1d8b-44d5-7612-27ce7d605500/public"
                alt="5-star-rating"
                width="100px"
              />

              <p class="text-lg my-5 font-[300]">
                If you're looking for a top-notch web hosting provider in Nepal,
                then Nest Nepal is the right choice for you. They offer quality
                services and have the best 24/7 support team in the industry.
              </p>

              <div>
                <p class="font-medium">Kushal Timalsina</p>
                <p>Nest Nepal Customer</p>
              </div>
            </div>
          </Slider>
        </SliderWrap>

        <div className="flex flex-col md:flex-row items-center justify-between mt-10 px-4">
          <div>
            <div class="hidden md:flex flex-col gap-4 w-full items-center justify-center">
              <img
                loading="lazy"
                src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/2a129794-477f-4fac-4e4f-5aead76f9300/public"
                alt="trustpilot"
                width="150px"
              />

              <img
                loading="lazy"
                src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/8c15e762-1d8b-44d5-7612-27ce7d605500/public"
                alt="5 star rating"
                width="150px"
              />
            </div>
          </div>
          <div class="text-center text-2xl font-['source_serif_pro'] text-[#1d2a3b] my-5">
            Our customers rate us
            <span class="font-bold"> Excellent</span>
            <img
              class="inline mx-1"
              loading="lazy"
              src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/8c15e762-1d8b-44d5-7612-27ce7d605500/public"
              alt="trustpilot"
              width="150px"
            />{" "}
            with{" "}
            <Link
              href="https://www.trustpilot.com/review/nestnepal.com"
              class="font-bold underline"
            >
              Trustscore 4.6
            </Link>{" "}
            out of 5
          </div>
          <div className="flex">
            <button
              className="flex items-center justify-center w-[55px] h-[55px] rounded-[50%] border-[2px] border-black hover:bg-black hover:text-white duration-300 transition-all ease-in-out"
              onClick={() => {
                handlePrevSlide();
              }}
            >
              <ArrowLeft />
            </button>
            <button
              className="flex items-center justify-center w-[55px] h-[55px] rounded-[50%] border-[2px] border-black hover:bg-black hover:text-white duration-300 transition-all ease-in-out ms-6"
              onClick={() => {
                handleNextSlide();
              }}
            >
              <ArrowRight />
            </button>
          </div>
        </div>
        {/* 
        <button
          onClick={() => {
            handleNextSlide();
          }}
        >
          next
        </button>
        <button
          onClick={() => {
            handlePrevSlide();
          }}
        >
          prev
        </button> */}

        {/* <div class="swiper">
          <div class="swiper-wrapper">
            <div class="text-center sm:text-left grid sm:grid-cols-2 lg:grid-cols-4 gap-4 2xl:gap-8 swiper-slide">
              <div class="bg-[#f5f7f8] p-8 rounded">
                <img
                  class="mx-auto sm:mx-0"
                  loading="lazy"
                  src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/8c15e762-1d8b-44d5-7612-27ce7d605500/public"
                  alt="5-star-rating"
                  width="100px"
                />

                <p class="text-2xl my-5">
                  Really love the service and the customer service. The best web
                  hosting in Nepal.
                </p>

                <div>
                  <p class="font-medium">Shanti Thapa</p>
                  <p>Nest Nepal Customer</p>
                </div>
              </div>

              <div class="bg-[#f5f7f8] p-8 rounded swiper-slide">
                <img
                  class="mx-auto sm:mx-0"
                  loading="lazy"
                  src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/8c15e762-1d8b-44d5-7612-27ce7d605500/public"
                  alt="5-star-rating"
                  width="100px"
                />

                <p class="text-2xl my-5">
                  The Nest Nepal team is responsive and proactive for support.
                </p>

                <div>
                  <p class="font-medium">Kshitiz Rai</p>
                  <p>Nest Nepal Customer</p>
                </div>
              </div>
              <div class="bg-[#f5f7f8] p-8 rounded">
                <img
                  class="mx-auto sm:mx-0"
                  loading="lazy"
                  src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/8c15e762-1d8b-44d5-7612-27ce7d605500/public"
                  alt="5-star-rating"
                  width="100px"
                />

                <p class="text-2xl my-5">
                  Best Web hosting in Nepal, I am using this for few months and
                  I am satisfied.
                </p>

                <div>
                  <p class="font-medium">Subas Kandel</p>
                  <p>Nest Nepal Customer</p>
                </div>
              </div>
              <div class="bg-[#f5f7f8] p-8 rounded">
                <img
                  class="mx-auto sm:mx-0"
                  loading="lazy"
                  src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/8c15e762-1d8b-44d5-7612-27ce7d605500/public"
                  alt="5-star-rating"
                  width="100px"
                />

                <p class="text-2xl my-5">
                  Their support team is awesome. I have got a swift support.
                </p>

                <div>
                  <p class="font-medium">Milan Maharjan</p>
                  <p>Nest Nepal Customer</p>
                </div>
              </div>
            </div>
          </div>
        </div> */}
        {/* <div class="flex my-16 w-full">
          <div class="flex flex-col gap-4 w-full items-center justify-center">
            <img
              loading="lazy"
              src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/2a129794-477f-4fac-4e4f-5aead76f9300/public"
              alt="trustpilot"
              width="150px"
            />

            <img
              loading="lazy"
              src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/8c15e762-1d8b-44d5-7612-27ce7d605500/public"
              alt="5 star rating"
              width="150px"
            />
          </div>
        </div> */}
      </section>
    </>
  );
}

export default PeoplesChoice;
