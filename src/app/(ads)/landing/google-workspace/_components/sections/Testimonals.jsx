// "use client";
// import Image from "next/image";
// import { useMemo, useState } from "react";
// import useEmblaCarousel from "embla-carousel-react";
// import AutoScroll from "embla-carousel-auto-scroll";
// import ContactButton from "../ui/Button";
// import { ArrowUpRight } from "lucide-react";

// export default function Testimonals() {
//   const autoplay = useMemo(() => AutoScroll({ speed: 1.3 }), []);
//   const [emblaRef] = useEmblaCarousel({ loop: true }, [autoplay]);
//   const [showQuoteModal, setShowQuoteModal] = useState(false);

//   return (
//     <section className="bg-white px-4 sm:px-5 pb-8 sm:py-10 md:py-14 text-center">

//       <div className="max-w-6xl h-45 sm:h-80 lg:h-156 mx-auto relative rounded-xl max-h-[75vh]  overflow-hidden  border border-gray-200">
//         <iframe
//           src="https://drive.google.com/file/d/1cFZtJpPWTHRIpxgfEOXszr8uVIkJyPca/preview"
//           width="100%"
//           height="480"
//           allow="autoplay"
//           className="w-full h-full  "
//           style={{ border: 'none' }}
//           title="Nest Nepal Overview"
//         ></iframe>
//       </div>

//       <div className="block md:hidden">
//         <p className="mt-5 3xl:mt-10 text-base sm:text-lg md:text-xl text-gray-900 max-w-3xl mx-auto font-helvetica-display">
//           Everything Your Business Needs to Work Smarter. A complete Google Workspace setup done right by Nest Nepal.
//         </p>

//         <div className="mt-5 3xl:mt-10 flex flex-col  sm:flex-row max-w-lg mx-auto justify-center gap-4 sm:gap-5 md:gap-7">

//           <ContactButton
//             variant="green"
//             size="pill"
//             iconClassName="size-5!"
//             onClick={() => window.open("https://calendly.com/nestnepal-sales")}
//             className="px-5 py-2 text-sm sm:text-base md:text-lg min-w-[150px] sm:min-w-[170px] shadow-sm"
//           />

//           <div className="sm:hidden">
//             <ContactButton
//               variant="solidBlue"
//               size="big"
//               href="#contact"
//               iconSrc={null}
//               text={
//                 <div className="flex gap-2 items-center group">
//                   Get a quotation{" "}
//                   <span className="inline-block text-sm sm:text-base md:text-lg font-light translate-y-[-1px] leading-none">
//                     <ArrowUpRight className="group-hover:rotate-45 transition-all duration-300" />
//                   </span>
//                 </div>
//               }
//               className="px-5 py-2 text-sm sm:text-base md:text-lg min-w-[150px] sm:min-w-[170px] shadow-sm flex items-center justify-center gap-1.5 sm:gap-2"
//               onClick={() => null}
//             />
//           </div>
//           <div className="hidden sm:block">
//             <ContactButton
//               variant="solidBlue"
//               size="big"
//               href="#contact"
//               iconSrc={null}
//               text={
//                 <div className="flex gap-2 items-center group">
//                   Get a quotation{" "}
//                   <span className="inline-block text-sm sm:text-base md:text-lg font-light translate-y-[-1px] leading-none">
//                     <ArrowUpRight className="group-hover:rotate-45 transition-all duration-300" />
//                   </span>
//                 </div>
//               }
//               className="px-5 py-2 text-sm sm:text-base md:text-lg min-w-[150px] sm:min-w-[170px] shadow-sm flex items-center justify-center gap-1.5 sm:gap-2"
//               onClick={() => setShowQuoteModal(true)}
//             />
//           </div>
//         </div>

//       </div>

//       <p className="mt-4 sm:mt-5 text-sm sm:text-base text-gray-900">
//         Get a Free 30-Min Demo – See Our AI-Powered Solutions
//       </p>

//       <p className="mt-10 sm:mt-14 md:mt-20 text-base sm:text-lg md:text-xl text-gray-900 max-w-3xl mx-auto font-helvetica-display">
//         Trusted by 1,000+ Nepali businesses on their <br className="hidden sm:block" />
//         growth journey.
//         <span className="text-google-blue"> अब तपाईंको team तयार छ?</span>
//       </p>

//       <div className="md:hidden mt-8">
//         <div ref={emblaRef} className="overflow-hidden">
//           <div className="flex">
//             {[...Array(8)].map((_, index) => (
//               <div key={index} className="flex-none px-2 ">
//                 <Image
//                   src={`/ads/partners/${index + 1}.png`}
//                   alt={`Partner ${index + 1}`}
//                   width={600}
//                   height={200}
//                   className="mx-auto w-20 aspect-video object-contain rounded"
//                 />
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>

//       <div className="hidden md:grid mt-12  grid-cols-8 max-w-7xl mx-auto gap-6">
//         {[...Array(8)].map((_, index) => (
//           <Image
//             key={index}
//             src={`/ads/partners/${index + 1}.png`}
//             alt={`Customer Testimonials ${index + 1}`}
//             width={1200}
//             height={400}
//             className="w-[10vw] aspect-video object-contain"
//           />
//         ))}
//       </div>
//     </section>
//   );
// }
