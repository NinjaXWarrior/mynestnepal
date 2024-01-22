"use client";

import Image from "next/image";
import React from "react";
import "./styles.css";

import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import styled from "styled-components";
import { useRef } from "react";

const TrustedBy = () => {
  var settings = {
    dots: false,
    infinite: true,
    speed: 4000,
    cssEase: "linear",
    slidesToShow: 5,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 0,
    pauseOnHover: true,
    pauseOnFocus: true,
    adaptiveHeight: true,
    arrows: false,
    responsive: [
      {
        breakpoint: 768, // tablet breakpoint
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        },
      },
    ],
  };

  const ref = useRef(null);

  const SliderWrap = styled.div`
    .slick-slider {
      .slick-list {
        overflow: hidden !important;
        .slick-track {
          display: flex !important;
          .slick-slide {
            height: inherit !important;
            display: flex !important;
            align-items: center !important;
            justify-content: center !important;

            div {
              div {
                display: flex !important;
                align-items: center !important;
                justify-content: center !important;
              }
            }
          }
        }
      }
    }
  `;

  return (
    <div>
      <div className="container pt-56 lg:pt-36 pb-10">
        <div className="flex flex-row flex-wrap items-center justify-center">
          <div className="basis-full md:basis-1/6 flex flex-row items-end justify-around pe-6">
            <di className="flex flex-col items-center justify-center font-[500] text-[20px]">
              Trusted by the Best Clientele List
            </di>
            <div className="hidden md:block">
              <Image
                src="/images/home/trust-line.png"
                width={7}
                height={7}
                alt="border"
              />
            </div>
          </div>
          <div className="basis-full md:basis-5/6 ps-8 mt-10 md:mt-0 md:w-5/6 w-full h-[120px]">
            <SliderWrap>
              <Slider {...settings}>
                <div className="max-h-[120px] grayscale hover:grayscale-0 duration-300 transition-all ease-in-out">
                  <Image
                    src="/images/trusted/18.png"
                    height={120}
                    width={120}
                  />
                </div>

                <div className="max-h-[120px] grayscale hover:grayscale-0 duration-300 transition-all ease-in-out">
                  <Image src="/images/trusted/2.png" height={120} width={120} />
                </div>

                <div className="max-h-[120px] grayscale hover:grayscale-0 duration-300 transition-all ease-in-out">
                  <Image src="/images/trusted/3.png" height={120} width={120} />
                </div>

                <div className="max-h-[120px] grayscale hover:grayscale-0 duration-300 transition-all ease-in-out">
                  <Image src="/images/trusted/1.png" height={100} width={100} />
                </div>

                <div className="max-h-[120px] grayscale hover:grayscale-0 duration-300 transition-all ease-in-out">
                  <Image src="/images/trusted/4.png" height={120} width={120} />
                </div>

                <div className="max-h-[120px] grayscale hover:grayscale-0 duration-300 transition-all ease-in-out">
                  <Image
                    src="/images/trusted/17.png"
                    height={120}
                    width={120}
                  />
                </div>

                <div className="max-h-[120px] grayscale hover:grayscale-0 duration-300 transition-all ease-in-out">
                  <Image src="/images/trusted/8.png" height={120} width={120} />
                </div>

                <div className="max-h-[120px] grayscale hover:grayscale-0 duration-300 transition-all ease-in-out">
                  <Image src="/images/trusted/5.png" height={100} width={100} />
                </div>

                <div className="max-h-[120px] grayscale hover:grayscale-0 duration-300 transition-all ease-in-out">
                  <Image
                    src="/images/trusted/14.png"
                    height={120}
                    width={120}
                  />
                </div>

                <div className="max-h-[120px] grayscale hover:grayscale-0 duration-300 transition-all ease-in-out">
                  <Image
                    src="/images/trusted/11.png"
                    height={100}
                    width={100}
                  />
                </div>
                <div className="max-h-[120px] grayscale hover:grayscale-0 duration-300 transition-all ease-in-out">
                  <Image
                    src="/images/trusted/12.png"
                    height={120}
                    width={120}
                  />
                </div>
                <div className="max-h-[120px] grayscale hover:grayscale-0 duration-300 transition-all ease-in-out">
                  <Image
                    src="/images/trusted/13.png"
                    height={120}
                    width={120}
                  />
                </div>
                <div className="max-h-[120px] grayscale hover:grayscale-0 duration-300 transition-all ease-in-out">
                  <Image
                    src="/images/trusted/20.png"
                    height={100}
                    width={100}
                  />
                </div>

                <div className="max-h-[120px] grayscale hover:grayscale-0 duration-300 transition-all ease-in-out">
                  <Image src="/images/trusted/7.png" height={120} width={120} />
                </div>

                <div className="max-h-[120px] grayscale hover:grayscale-0 duration-300 transition-all ease-in-out">
                  <Image src="/images/trusted/9.png" height={120} width={120} />
                </div>
              </Slider>
            </SliderWrap>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrustedBy;
