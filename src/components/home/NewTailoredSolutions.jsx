"use client";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";

const GrowBusiness = () => {
  const sectionsRef = useRef([]);
  const slutionssectionRef = useRef(null);
 
  return (
    <section className=" container">
      <div className="relative   z-[1] pt-12   h-full">
      <p className="bg-[#286EF124] mb-3 text-[#286EF1] text-center w-fit mx-auto px-4 py-1.5 rounded-[50px] text-[14px] font-bold tracking-[0%]">
        Work Smarter with Business Email
      </p>
      <h2 className="text-center px-5 font-semibold text-[32px] leading-[110%] sm:text-[44px] lg:text-[40px] tracking-[-1px] lg:leading-tight mx-auto w-full md:w-[80%] xl:w-max-w-3xl">
        From Startup to Success <br /> Let Nest Nepal Power Your Growth
      </h2>

      <div ref={slutionssectionRef} className="">
        {businessList?.map((item, index) => (
          <div
            key={index}
            ref={(el) => (sectionsRef.current[index] = el)}
            className={`w-screen bg-white  lg:grid grid-cols-4 lg:flex-col justify-center    lg:sticky lg:top-0 h-auto pt-8 lg:pt-[4rem] ${index === 1 || index === 2 ? "box" : ""
              }`}
          >
            <div className=" flex-col col-span-3 flex md:flex-row items-center gap-4 md:gap-9 bgb lg:gap-20 ">
              <Image
                quality={100}
                width={600}
                height={604}
                src={item.image}
                alt={item.tag}
                className="w-full h-[250px] shrink-0 md:w-[260px] bg-black! lg:w-[400px]  sm:h-[350px] lg:h-auto object-cover sm:object-cover rounded-lg"
              />

              <div className=" flex flex-col   lg:gap-5">
                <p className="bg-[#E8F0FF] px-4 py-1 rounded-[52px] w-fit text-[14px] font-medium text-[#3174F0]">
                  {item.tag}
                </p>
                <p className="font-medium text-[32px] lg:text-[36px] leading-[110%]  xl:text-[38px]  tracking-[-1px] leading-[115%] 2xl:leading-16 text-left">
                  {item.title}
                </p>
                <p className="font-[400] text-[16px] lg:text-[18px] leading-6 tracking-[0px] wrap-break-word! text-left">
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
    </section>
  );
};

export default GrowBusiness;

const businessList = [
  {
    tag: "Google Workspace",
    image: "/images/optimized/home/one.png",
    title: "Shape your vision with Google Workspace",
    content:
      "Collaborate seamlessly with Gmail, Docs, Drive, and Calendar. Keep your team productive and secure with Nest Nepal’s Google Workspace plans.",
    link: "/g-suite/#plans",
  },

  {
    tag: "Zoho Mail",
    image: "/images/optimized/home/two.png",
    title: "Streamline communication with Zoho Mail",
    content:
      "Professional email, calendars, and collaboration tools to keep your business organized. Nest Nepal offers reliable, secure, and easy-to-manage communication for businesses in Nepal.",
    link: "/zoho-mail/#plans",
  },
  {
    tag: "Microsoft 365",
    image: "/images/optimized/home/three.png",
    title: "Boost productivity with Microsoft 365",
    content:
      "Access Word, Excel, Teams, and Outlook anywhere, anytime. Nest Nepal brings you official Microsoft 365 plans with local support and billing in NPR.",
    link: "/microsoft-office-365/#plans",
  },
];