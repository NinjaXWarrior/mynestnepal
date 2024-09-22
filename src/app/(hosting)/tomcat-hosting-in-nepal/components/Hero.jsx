// import { sourceserifprofont } from "@/components/font/sourceserifpro";
// import Link from "next/link";
// import React from "react";

// function Hero() {
//   return (
//     <section class="pb-8 bg-[#F2F4F9] w-full">
//       <div class="container mx-auto sm:px-4 md:px-12 py-16 mb-auto lg:bg-[url('https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/0744890d-dfd4-4553-3459-fa417adf2700/public')] bg-center bg-no-repeat rounded">
//         <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-16 items-center">
//           <div>
//             <h1 class="uppercase font-bold text-[15] tracking-wider">
//               Tomcat Hosting in Nepal
//             </h1>
//             <p
//               class={
//                 "mt-4 mb-5 font-black text-3xl md:text-[40px] leading-[36px] md:leading-[48px] " +
//                 sourceserifprofont
//               }
//             >
//               Premier Tomcat Hosting Service in Nepal
//             </p>
//             <p class="font-bold text-2xl font-['source_serif_pro']">
//               As Affordable as <br />
//               <span class="text-4xl">Rs. 90/</span>mo
//             </p>
//             <Link href="#plans">
//               <button class=" py-3 text-lg capitalize font-medium border-2 border-black transition ease-in-out duration-300 my-8 px-5 hover:scale-105">
//                 host your Java app
//               </button>
//             </Link>
//             <ul class="list-disc pl-4">
//               <li>Experience incredible speed with Tomcat</li>
//               <li>Discover the robustness of Tomcat hosting</li>
//               <li>Enjoy the reliability of a 99.99% uptime guarantee</li>
//               <li>Rest easy with our 100% support assured</li>
//             </ul>
//           </div>
//           <div class="hidden lg:block"></div>
//           <div class="bg-white rounded p-4 md:p-8">
//             <p class="text-lg font-medium">
//               Pros of Tomcat Hosting from Nest Nepal:
//             </p>
//             <ul class="list-disc pl-8 mt-4 space-y-3">
//               <li>
//                 <span class="underline">Java Servlet and JSP Support</span>:
//                 Tomcat hosting is optimized for running Java Servlet and JSP
//                 applications.
//               </li>
//               <li>
//                 <span class="underline">Open Source</span>: Tomcat is an
//                 open-source application server that is free to use, making it a
//                 cost-effective hosting option.
//               </li>
//               <li>
//                 <span class="underline">Scalability</span>: Tomcat hosting is
//                 designed to be scalable, allowing you to easily add resources as
//                 your hosting needs grow.
//               </li>
//               <li>
//                 <span class="underline">Reliable Performance</span>: Tomcat
//                 hosting is known for its reliable performance, ensuring that
//                 your applications run smoothly and efficiently.
//               </li>
//             </ul>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

// export default Hero;

"use client";

import { poppinsfont } from "@/components/font/poppins";
import { sourceserifprofont } from "@/components/font/sourceserifpro";
import Modal from "@/components/reusables/Modal";
import { MoveUpRight } from "lucide-react";
import Link from "next/link";
import React from "react";
import { useState } from "react";

function Hero() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("cloud-hosting");

  return (
    <>
      <Modal
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />
      <section className="md:bg-[url('/images/tomcat/main.png')] bg-cover md:bg-contain bg-center bg-no-repeat px-4 lg:px-16 py-8 md:my-8 bg-[4F3F3F3]">
        <div className="flex flex-col items-center justify-start md:min-h-[60vh]">
          <h1
            class={
              "w-full mt-3 mb-3 font-[900] lg:text-[44px] md:text-[50px] sm:text-[45px] text-[32px] relative leading-[48px] non-italic text-[#363636] text-center max-w-[900px] " +
              sourceserifprofont
            }
          >
            Power Your Java Applications with Reliable and Scalable{" "}
            <span className="text-primaryBlue">Tomcat Hosting</span>
          </h1>
          <div className="flex flex-col items-center justify-center pb-4 md:pb-0">
            <div
              className={
                `text-[#707070] font-[400] text-[16px] text-center max-w-[600px] mt-6 md:mt-10 ` +
                poppinsfont
              }
            >
              We specialize in providing top-notch hosting solutions for Java
              applications powered by Apache Tomcat.
            </div>
            <div className="flex gap-5 mt-8 items-center justify-center">
              <div>
                <Link
                  href="#plans"
                  className={
                    "bg-primaryBlue hover:bg-secondaryBlue text-white border border-primaryBlue md:py-[12px] md:px-[24px] text-sm md:text-base py-[12px] px-[12px] font-[400] transition-all ease-in-out duration-300 " +
                    poppinsfont
                  }
                >
                  Get Started
                </Link>
              </div>
              <div>
                <button
                  onClick={() => {
                    setIsModalOpen(true);
                  }}
                  className={
                    "md:py-[12px] md:px-[24px] text-sm md:text-base py-[12px] px-[12px] font-[400] flex items-center justify-center text-[#3B3B3B] hover:border-[#3B3B3B] border border-transparent transition-all duration-300 ease-in-out " +
                    poppinsfont
                  }
                >
                  Get a quotation
                  <MoveUpRight className="ms-3" size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
    // <section class="px-4 lg:px-16 pt-16 pb-16 lg:pb-0 bg-[#FFEAA7] text-[#111111]">
    //   <div class="container mx-auto">
    //     <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-20 relative pb-9">
    //       <div>
    //         <div class="uppercase font-bold text-[15] tracking-wider">
    //           <h1 style={{ margin: "0;" }}>Django Hosting in Nepal</h1>| Managed
    //           Django Host - Nest Nepal
    //         </div>

    //         <p
    //           class={
    //             "mt-4 mb-5 font-black text-3xl md:text-[40px] leading-[36px] md:leading-[48px] " +
    //             sourceserifprofont
    //           }
    //         >
    //           Unleash the Power of Django Hosting for Your Business
    //         </p>
    //         <p class="font-bold text-2xl font-['source_serif_pro']">
    //           As Low as <br />
    //           <span class="text-4xl">Rs. 150/</span>mo
    //         </p>
    //         <Link href="#plans">
    //           <button class="px-8 py-4 text-lg capitalize font-medium g-[#63C9FA] bg-[#111111] hover:bg-[#111111] text-[#ffffff] transition ease-in-out duration-300 my-5">
    //             host your site
    //           </button>
    //         </Link>
    //         <ul class="list-disc pl-4">
    //           <li>Get blazing fast performance</li>
    //           <li>Witness the power of cloud</li>
    //           <li>99.99% uptime guarantee</li>
    //           <li>100% support assured</li>
    //         </ul>
    //       </div>
    //       <div class="hidden items-center lg:flex justify-center">
    //         <img
    //           src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/b2972271-a3e4-4ada-ac76-2c853dd64800/public"
    //           alt="hero"
    //           width="380px"
    //           class="absolute"
    //         />
    //       </div>
    //       <div class="text-black">
    //         <div class="hidden lg:block"></div>
    //         <div class="bg-white rounded p-4 md:p-8">
    //           <p class="text-lg font-medium">
    //             Pros of Python Hosting from Nest Nepal:
    //           </p>
    //           <ul class="list-disc pl-8 mt-4 space-y-3">
    //             <li>
    //               <span class="underline">Scalability</span>: Easily adjust to
    //               changing business needs with on-demand resources.
    //             </li>
    //             <li>
    //               <span class="underline">Cost-efficiency</span>: Lower costs
    //               compared to traditional on-premise hosting solutions.
    //             </li>
    //             <li>
    //               <span class="underline">Reliability</span>: High uptime and
    //               improved disaster recovery options.
    //             </li>
    //             <li>
    //               <span class="underline">Accessibility</span>: Access your data
    //               and applications from anywhere with an internet connection.
    //             </li>
    //           </ul>
    //         </div>
    //       </div>
    //     </div>
    //   </div>
    // </section>
  );
}

export default Hero;
