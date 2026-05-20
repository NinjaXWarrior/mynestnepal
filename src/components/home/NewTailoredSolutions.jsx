"use client";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useLayoutEffect, useRef } from "react";

const GrowBusiness = () => {
  const sectionsRef = useRef([]);
  const slutionssectionRef = useRef(null);
  useLayoutEffect(() => {
    // Only run animation if window width is 800px or above
    if (window.innerWidth < 800) return;

    ScrollTrigger.refresh();
    const ctx = gsap.context(() => {
      gsap.registerPlugin(ScrollTrigger);
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: slutionssectionRef.current,
          start: "top 0%",
          end: "+=200%",
          scrub: true,
        },
      });
      sectionsRef.current.forEach((section, index) => {
        if (index === 0 || index === 1) {
          timeline.fromTo(
            section,
            { filter: "brightness(1)" },
            { filter: "brightness(0.4)", ease: "linear", delay: 0.2 },
            "+=0",
          );
        }
      });
    });

    return () => ctx.revert();
  }, [sectionsRef, slutionssectionRef, ScrollTrigger]);
  return (
    <div className="relative  z-[1] pt-12   h-full ">
      <p className="bg-[#286EF124] mb-3 text-[#286EF1] text-center w-fit mx-auto px-4 py-1.5 rounded-[50px] text-[14px] font-bold tracking-[0%]">
        Work Smarter with Business Email
      </p>
      <h2 className="text-center px-5 font-semibold text-[32px] leading-[110%] sm:text-[44px] lg:text-[48px] tracking-[-1px] lg:leading-16 mx-auto w-full md:w-[80%] xl:w-max-w-3xl">
        From Startup to Success <br /> Let Nest Nepal Power Your Growth
      </h2>

      <div ref={slutionssectionRef} className="gap-[3rem] sm:gap-[2rem]">
        {businessList?.map((item, index) => (
          <div
            key={index}
            ref={(el) => (sectionsRef.current[index] = el)}
            className={`w-screen bg-white  lg:flex lg:flex-col justify-center items-center   lg:sticky lg:top-0 h-auto pt-[2rem] lg:pt-[4rem] ${index === 1 || index === 2 ? "box" : ""
              }`}
          >
            <div className="container flex-col flex md:flex-row items-center gap-4 md:gap-9 lg:gap-20 ">
              <Image
                quality={100}
                width={600}
                height={604}
                src={item.image}
                alt={item.tag}
                className="w-full h-[250px] md:w-[260px] lg:w-[400px] xl:w-[500px] sm:h-[350px] lg:h-auto object-cover sm:object-contain rounded-lg"
              />

              <div className="flex-1 flex flex-col gap-4 lg:gap-5">
                <p className="bg-[#E8F0FF] px-4 py-1 rounded-[52px] w-fit text-[14px] font-medium text-[#3174F0]">
                  {item.tag}
                </p>
                <p className="font-medium text-[32px] lg:text-[36px] leading-[110%]  xl:text-[48px]  tracking-[-1px] leading-[115%] 2xl:leading-16 text-left">
                  {item.title}
                </p>
                <p className="font-[400] text-[16px] lg:text-[18px] leading-6 tracking-[0px] text-left">
                  {item.content}
                </p>
                <Link href={item.link} className="self-start mt-auto w-full">
                  <button
                    className="flex flex-1  w-full group items-start justify-between border-b-2 border-black text-left py-3 lg:py-4 cursor-pointer"
                    role="button"
                  >
                    <p className="font-[400] lg:tracking-[-1px] text-[18px] sm:text-[20px] lg:text-[24px]">
                      Learn More
                    </p>
                    <ArrowRight className="group-hover:-translate-x-5 transition-all duration-300" />
                  </button>
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default GrowBusiness;

const businessList = [
  {
    tag: "Google Workspace",
    image: "/images/optimized/home/one.png",
    title: "Shape Your Vision with Google Workspace",
    content:
      "Collaborate seamlessly with Gmail, Docs, Drive, and Calendar. Keep your team productive and secure with Nest Nepal’s Google Workspace plans.",
    link: "/g-suite/#plans",
  },

  {
    tag: "Zoho Mail",
    image: "/images/optimized/home/two.png",
    title: "Streamline Communication with Zoho Mail",
    content:
      "Professional email, calendars, and collaboration tools to keep your business organized. Nest Nepal offers reliable, secure, and easy-to-manage communication for businesses in Nepal.",
    link: "/zoho-mail/#plans",
  },
  {
    tag: "Microsoft 365",
    image: "/images/optimized/home/three.png",
    title: "Boost Productivity with Microsoft 365",
    content:
      "Access Word, Excel, Teams, and Outlook anywhere, anytime. Nest Nepal brings you official Microsoft 365 plans with local support and billing in NPR.",
    link: "/microsoft-office-365/#plans",
  },
];
