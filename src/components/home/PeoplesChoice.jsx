// "use client";

// // import { sourceserifprofont } from "../font/sourceserifpro";
// import Slider from "react-slick";
// import "slick-carousel/slick/slick.css";
// import "slick-carousel/slick/slick-theme.css";
// import styled from "styled-components";
// import { useRef } from "react";
// import { ArrowLeft, ArrowRight } from "lucide-react";
// import Link from "next/link";
// import { poppinsfont } from "../font/poppins";
// import { dmsansfont } from "../font/dmsans";

// function PeoplesChoice(children) {
//   var settings = {
//     dots: false,
//     infinite: true,
//     speed: 500,
//     slidesToShow: 4,
//     slidesToScroll: 1,
//     autoplay: true,
//     autoplaySpeed: 5000,
//     pauseOnHover: true,
//     adaptiveHeight: true,
//     arrows: false,
//     responsive: [
//       {
//         breakpoint: 1280,
//         settings: {
//           slidesToShow: 3,
//           slidesToScroll: 1,
//         },
//       },
//       {
//         breakpoint: 768,
//         settings: {
//           slidesToShow: 1,
//           slidesToScroll: 1,
//         },
//       },
//     ],
//   };

//   const ref = useRef(null);

//   const handleNextSlide = () => {
//     ref.current.slickNext();
//   };

//   const handlePrevSlide = () => {
//     ref.current.slickPrev();
//   };

//   const SliderWrap = styled.div`
//     .slick-slider {
//       -webkit-user-select: text;
//       -khtml-user-select: text;
//       -moz-user-select: text;
//       -ms-user-select: text;
//       user-select: text;
//       .slick-list {
//         .slick-track {
//           display: flex !important;
//           .slick-slide {
//             height: inherit !important;
//             background-color: #f5f7f8 !important;
//             padding: 2rem !important;
//             border-radius: 0.25rem !important;
//             margin-left: 1.25rem !important;
//             margin-right: 1.25rem !important;
//           }
//         }
//       }
//     }
//   `;

//   return (
//     <>
//       <section className="px-4 my-10 container mx-auto">
//         <p className={"text-center text-xl text-[#1d2a3b] font-[500] "+ poppinsfont}>
//           Tens of Five Star Ratings.{" "}
//           <span className="text-[#00b67a]">Every Day.</span>
//         </p>

//         <h2
//           className={
//             "text-center text-[#1D2A3B] font-bold text-4xl md:text-5xl mt-5 mb-12 " + poppinsfont
//           }
//         >
//           The Reason Behind{" "}
//           <span className="text-primaryBlue">People's Choice...</span>
//         </h2>

//         <SliderWrap>
//           <Slider {...settings} ref={ref}>
//             <div>
//               <img
//                 className="mx-auto sm:mx-0 h-[20px] w-[100px] object-contain "
//                 src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/8c15e762-1d8b-44d5-7612-27ce7d605500/public"
//                 alt="5-star-rating"
//                 loading="lazy"
//               />

//               <p className={"text-lg my-5 font-[300] "+ dmsansfont}>
//                 They have good hosting in Nepal as well as very responsive
//                 customer service. They provide wide variety and range of hosting
//                 plans curated according to customer requirement.
//               </p>

//               <div>
//                 <p className={"font-medium "+ poppinsfont}>Basanta Thapaliya</p>
//                 <p className={" "+ dmsansfont}>Nest Nepal Customer</p>
//               </div>
//             </div>
//             <div>
//               <img
//                 className="mx-auto sm:mx-0 h-[20px] w-[100px] object-contain "
//                 src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/8c15e762-1d8b-44d5-7612-27ce7d605500/public"
//                 alt="5-star-rating"
//                 loading="lazy"
//               />

//               <p className={"text-lg my-5 font-[300] "+ dmsansfont}>
//                 I have been using Nest Nepal as my hosting provider in Nepal for
//                 quite a while now and to my surprise the support team is always
//                 there even in the midnight to assist if anything goes out of
//                 track.
//               </p>

//               <div>
//                 <p className={"font-medium "+ poppinsfont}>Yuvraj Timalsina</p>
//                 <p className={" "+ dmsansfont}>Nest Nepal Customer</p>
//               </div>
//             </div>
//             <div>
//               <img
//                 className="mx-auto sm:mx-0 h-[20px] w-[100px] object-contain "
//                 src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/8c15e762-1d8b-44d5-7612-27ce7d605500/public"
//                 alt="5-star-rating"
//                 loading="lazy"
//               />

//               <p className="text-lg my-5 font-[300]">
//                 Nest Nepal is great at its work. Their hosting packages is ideal
//                 for any type of works. I have been using their hosting for a
//                 year and it's best web hosting in Nepal. Customer Support is
//                 also great.
//               </p>

//               <div>
//                 <p className="font-medium">Sulav Parajuli</p>
//                 <p>Nest Nepal Customer</p>
//               </div>
//             </div>
//             <div>
//               <img
//                 className="mx-auto sm:mx-0 h-[20px] w-[100px] object-contain "
//                 src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/8c15e762-1d8b-44d5-7612-27ce7d605500/public"
//                 alt="5-star-rating"
//                 loading="lazy"
//               />

//               <p className="text-lg my-5 font-[300]">
//                 NestNepal.com is one of the best web hosting in Nepal. They've
//                 been without fail being the affordable and quickest webhosting
//                 company around.
//               </p>

//               <div>
//                 <p className="font-medium">Dinesh Jung Rana</p>
//                 <p>Nest Nepal Customer</p>
//               </div>
//             </div>
//             <div>
//               <img
//                 className="mx-auto sm:mx-0 h-[20px] w-[100px] object-contain "
//                 src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/8c15e762-1d8b-44d5-7612-27ce7d605500/public"
//                 alt="5-star-rating"
//                 loading="lazy"
//               />

//               <p className="text-lg my-5 font-[300]">
//                 If you're looking for a top-notch web hosting provider in Nepal,
//                 then Nest Nepal is the right choice for you. They offer quality
//                 services and have the best 24/7 support team in the industry.
//               </p>

//               <div>
//                 <p className="font-medium">Kushal Timalsina</p>
//                 <p>Nest Nepal Customer</p>
//               </div>
//             </div>
//           </Slider>
//         </SliderWrap>

//         <div className="flex flex-col md:flex-row items-center justify-between mt-10 px-4">
//           <div>
//             <div className="hidden md:flex flex-col gap-4 w-full items-center justify-center">
//               <img
//                 src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/2a129794-477f-4fac-4e4f-5aead76f9300/public"
//                 alt="trustpilot"
//                 className="  h-full w-full "
//                 loading="lazy"
//               />

//               <img
//                 src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/8c15e762-1d8b-44d5-7612-27ce7d605500/public"
//                 alt="5 star rating"
//                 className="w-[150px] h-[28px] object-contain"
//                 loading="lazy"
//               />
//             </div>
//           </div>
//           <div className="text-center text-2xl font-['source_serif_pro'] text-[#1d2a3b] my-5">
//             Our customers rate us
//             <span className="font-bold"> Excellent</span>
//             <img
//               className="inline mx-1 w-[150px] h-[28px] object-contain"
//               src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/8c15e762-1d8b-44d5-7612-27ce7d605500/public"
//               alt="trustpilot"
//               loading="lazy"
//             />{" "}
//             with{" "}
//             <Link
//               href="https://www.trustpilot.com/review/nestnepal.com"
//               className="font-bold underline"
//             >
//               Trustscore 4.6
//             </Link>{" "}
//             out of 5
//           </div>
//           <div className="flex">
//             <button
//               className="flex items-center justify-center w-[55px] h-[55px] rounded-[50%] border-[2px] border-black hover:bg-black hover:text-white duration-300 transition-all ease-in-out"
//               onClick={() => {
//                 handlePrevSlide();
//               }}
//               aria-label="Previous slide"
//             >
//               <ArrowLeft />
//             </button>
//             <button
//               className="flex items-center justify-center w-[55px] h-[55px] rounded-[50%] border-[2px] border-black hover:bg-black hover:text-white duration-300 transition-all ease-in-out ms-6"
//               onClick={() => {
//                 handleNextSlide();
//               }}
//               aria-label="Next slide"
//             >
//               <ArrowRight />
//             </button>
//           </div>
//         </div>
//       </section>
//     </>
//   );
// }

// export default PeoplesChoice;
"use client";

import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import styled from "styled-components";
import { useRef } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Link from "next/link";
import { poppinsfont } from "../font/poppins";
import { dmsansfont } from "../font/dmsans";

function PeoplesChoice(children) {
  const testimonials = [
    {
      id: 1,
      name: "Fantech Nepal",
      role: "Nest Nepal Customer",
      text: "Nest Nepal provides the best ecommerce hosting in Nepal. Running multiple eCommerce sites without reliable hosting was always a tough task. So, we are amazed by Nest Nepal’s hosting after our recent cloud migration. We will say that Nest Nepal is one of the best web hosting companies in Nepal.",
    },
    {
      id: 2,
      name: "Sushant Raya",
      role: "Nest Nepal Customer",
      text: "Your best option for hosting in Nepal and more! I’ve been with Nest Nepal for several months now, and I couldn’t be happier. Their customer support is top-notch and ready to help. They also offer a variety of services, from domain registration in Nepal to website building tools, all at very competitive prices. A fantastic all-in-one digital solution.",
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
      text: "I recently chose Nest Nepal to host my website, and I am very satisfied with their service! From the seamless setup to their reliable uptime, Nest Nepal has exceeded my expectations. Whether you’re a business owner or running a personal blog, I highly recommend Nest Nepal for high-quality web hosting in Nepal.",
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
      text: "Amazing service from the team at Nest Nepal! I had an issue with my Microsoft Office 365 setup, and the support team helped me resolve it quickly. Highly recommended if you’re looking for the best place to buy Microsoft Office 365 in Nepal!",
    },
    {
      id: 11,
      name: "Alex Tamang",
      role: "Nest Nepal Customer",
      text: "The team at Nest Nepal helped me with my Zoom integration. The setup was quick and simple, and I’m very satisfied with their customer service. I’d recommend Nest Nepal for everyone searching for an affordable Zoom license & subscription in Nepal.",
    },
    {
      id: 12,
      name: "Yogesh Bahadur Singh",
      role: "Nest Nepal Customer",
      text: "I have been using Nest Nepal for 2 years, and I am quite satisfied with all of their services. The hosting performance has been fast and reliable, and the uptime is excellent. I highly recommend Nest Nepal for anyone looking for affordable and reliable web hosting in Nepal!",
    },
  ];

  const sliderSettings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    pauseOnHover: true,
    adaptiveHeight: true,
    arrows: false,
    responsive: [
      {
        breakpoint: 1280,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 768,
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
            margin-left: 0.75rem !important;
            margin-right: 0.75rem !important;
          }
        }
      }
    }
  `;

  return (
    <>
      <section className="px-4 my-10 container mx-auto">
        <p
          className={
            "text-center text-xl text-[#1d2a3b] font-[500] " + poppinsfont
          }
        >
          Tens of Five Star Ratings. <span className="">Every Day.</span>
        </p>

        <h2
          className={
            "text-center text-[#1D2A3B] font-bold text-4xl md:text-5xl mt-5 mb-12 " +
            poppinsfont
          }
        >
          The Reason Behind <span className="">People's Choice...</span>
        </h2>

        <SliderWrap>
          <Slider {...sliderSettings} ref={ref}>
            {testimonials.map((testimonial) => (
              <div key={testimonial.id}>
                <img
                  className="mx-auto sm:mx-0 h-[20px] w-[100px] object-contain"
                  src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/8c15e762-1d8b-44d5-7612-27ce7d605500/public"
                  alt="5-star-rating"
                  loading="lazy"
                />

                <p className={"text-lg my-5 font-[300] " + dmsansfont}>
                  {testimonial.text}
                </p>

                <div>
                  <p className={"font-medium " + poppinsfont}>
                    {testimonial.name}
                  </p>
                  <p className={" " + dmsansfont}>{testimonial.role}</p>
                </div>
              </div>
            ))}
          </Slider>
        </SliderWrap>

        <div className="flex flex-col md:flex-row items-center justify-between mt-10 px-4">
          <div>
            <div className="hidden md:flex flex-col gap-4 w-full items-center justify-center">
              <img
                src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/2a129794-477f-4fac-4e4f-5aead76f9300/public"
                alt="trustpilot"
                className="h-full w-full"
                loading="lazy"
              />

              <img
                src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/8c15e762-1d8b-44d5-7612-27ce7d605500/public"
                alt="5 star rating"
                className="w-[150px] h-[28px] object-contain"
                loading="lazy"
              />
            </div>
          </div>
          <div
            className={
              "text-center flex text-2xl font-['source_serif_pro'] text-[#1d2a3b] my-5 " +
              poppinsfont
            }
          >
            <p>
              Our customers rate us
              <span className="font-bold"> Excellent</span>
            </p>
            <img
              className="inline mx-1 w-[150px] h-[28px] object-contain"
              src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/8c15e762-1d8b-44d5-7612-27ce7d605500/public"
              alt="trustpilot"
              loading="lazy"
            />{" "}
            <span></span>
            <p
              // href="https://www.trustpilot.com/review/nestnepal.com"
              className=""
            >
              with <span className="font-bold">Trustscore 4.6</span> out of 5
            </p>
          </div>
          <div className="flex">
            <button
              className="flex items-center justify-center w-[55px] h-[55px] rounded-[50%] border-[2px] border-black hover:bg-black hover:text-white duration-300 transition-all ease-in-out cursor-pointer"
              onClick={() => {
                handlePrevSlide();
              }}
              aria-label="Previous slide"
            >
              <ArrowLeft />
            </button>
            <button
              className="flex items-center justify-center w-[55px] h-[55px] rounded-[50%] border-[2px] border-black hover:bg-black hover:text-white duration-300 transition-all ease-in-out ms-6 cursor-pointer"
              onClick={() => {
                handleNextSlide();
              }}
              aria-label="Next slide"
            >
              <ArrowRight />
            </button>
          </div>
        </div>
      </section>
    </>
  );
}

export default PeoplesChoice;