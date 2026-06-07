// "use client";

// import React from "react";
// import Slider from "react-slick";
// import "slick-carousel/slick/slick.css";
// import "slick-carousel/slick/slick-theme.css";
// import Image from "next/image";
// import { ChevronLeft } from "lucide-react";
// import { ChevronRight } from "lucide-react";
// import { useRef } from "react";
// import { dmsansfont } from "@/components/font/dmsans";

// const TestimonialsData = [
//   {
//     quote:
//       "Nest Nepal is one of the best web hosting companies in Nepal. We've relied on their services for months now, and they've containerly delivered speed, reliability, and affordability. If you're looking for reliable and affordable web hosting in Nepal, Nest Nepal is the name to trust.",
//     name: "Ashok K.C",
//     designation: "Founder of ABSSoft",
//     image: "/images/optimized/testimonials/ashok.jpeg",
//   },
//   {
//     quote:
//       "I've been using Nest Nepal as my web hosting provider in Nepal for quite a while now, and I must say, the experience has been exceptional. They've proven to be a reliable, affordable, and responsive web hosting company in Nepal, and I genuinely appreciate their dedication.",
//     name: "Sunil Yadav",
//     designation: "Founder of Bhojmandu",
//     image: "/images/optimized/testimonials/sunil.jpeg",
//   },
// ];

// const Testimonials = () => {
//   const testimonialsSlider = useRef(null);
//   var settings = {
//     dots: false,
//     infinite: true,
//     speed: 500,
//     slidesToShow: 1,
//     slidesToScroll: 1,
//     autoplay: false,
//     autoplaySpeed: 5000,
//     pauseOnHover: true,
//     adaptiveHeight: true,
//     arrows: false,
//   };

//   return (
//     <section
//       aria-labelledby="testimonials-heading"
//       className="container flex items-center justify-center my-12"
//     >
//       <h2 id="testimonials-heading" className="sr-only">
//         Customer Testimonials
//       </h2>
//       <div className="w-full relative">
//         <Slider {...settings} ref={testimonialsSlider}>
//           {TestimonialsData.map((item, index) => (
//             <div
//               key={index}
//               role="group"
//               aria-roledescription="slide"
//               aria-label={`${index + 1} of ${TestimonialsData.length}`}
//             >
//               <div className="grid md:grid-cols-7 gap-8 w-full min-h-[500px] md:max-h-[500px]">
//                 <div className="min-h-[500px] max-h-[500px] relative col-span-2 w-full rounded-2xl overflow-hidden hidden md:block">
//                   <Image
//                     src={item.image}
//                     alt={`Portrait of ${item.name}, ${item.designation}`}
//                     fill
//                     objectFit="cover"
//                   />
//                 </div>
//                 <div className="md:col-span-5 flex flex-col items-start justify-end p-10 relative">
//                   <div className="mb-10">
//                     <Image
//                       src={"/images/optimized/hero/tstqt.png"}
//                       alt=""
//                       width={60}
//                       height={60}
//                       aria-hidden="true"
//                       loading="lazy"
//                       fetchPriority="low"
//                     />
//                   </div>
//                   <blockquote
//                     className={`${dmsansfont} text-[20px] md:text-[28px] font-medium md:max-w-[800px] w-full md:line-clamp-5`}
//                   >
//                     {item.quote}
//                   </blockquote>
//                   <div
//                     className="my-10 w-full relative h-[1px]"
//                     aria-hidden="true"
//                   >
//                     <Image
//                       src={"/images/optimized/hero/tstln.png"}
//                       alt=""
//                       fill
//                       aria-hidden="true"
//                     />
//                   </div>
//                   <div className="relative w-full">
//                     <div className={`${dmsansfont} text-[19px] font-bold`}>
//                       {item.name}
//                     </div>
//                     <div className={`${dmsansfont} text-[18px] font-medium`}>
//                       {item.designation}
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </Slider>
//         <div className="absolute bottom-10 right-10 flex items-center justify-center gap-4">
//           <button
//             onClick={() => {
//               testimonialsSlider.current?.slickPrev();
//             }}
//             className="bg-[#F5F8FF] rounded-[50%] h-[45px] w-[45px] flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2 cursor-pointer"
//             aria-label="Previous testimonial"
//           >
//             <ChevronLeft size={24} color="#1818B3" aria-hidden="true" />
//           </button>
//           <button
//             onClick={() => {
//               testimonialsSlider.current?.slickNext();
//             }}
//             className="bg-[#F5F8FF] rounded-[50%] h-[45px] w-[45px] flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2 cursor-pointer"
//             aria-label="Next testimonial"
//           >
//             <ChevronRight size={24} color="#1818B3" aria-hidden="true" />
//           </button>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Testimonials;


import React from 'react'

export default function Testimonials() {
  return (
    <div>
      
    </div>
  )
}
