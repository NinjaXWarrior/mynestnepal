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

        <div ref={slutionssectionRef} className="space-y-2">
          {businessList?.map((item, index) => (
            <div
              key={index}
              ref={(el) => (sectionsRef.current[index] = el)}
              className={`w-full bg-white sticky lg:top-0 h-auto pt-8 lg:pt-16 ${index === 1 || index === 2 ? "box" : ""}`}
            >
              <div className=" mx-auto  flex flex-col lg:flex-row items-center gap-6 md:gap-9 lg:gap-20">
                <Image
                  quality={100}
                  width={600}
                  height={604}
                  src={item.image}
                  alt={item.tag}
                  className="w-full h-[250px] md:h-[300px] lg:w-[400px] lg:h-auto object-cover rounded-lg flex-shrink-0"
                />

                <div className="flex flex-col lg:gap-5 flex-1 min-w-0">
                  <p className="bg-[#E8F0FF] px-4 py-1 rounded-[52px] w-fit text-[14px] font-medium text-[#3174F0]">
                    {item.tag}
                  </p>
                  <p className="font-medium text-[28px] sm:text-[32px] lg:text-[36px] leading-[110%] xl:text-[38px] tracking-[-1px] text-left">
                    {item.title}
                  </p>
                  <p className="font-[400] text-[15px] sm:text-[16px] lg:text-[18px]   tracking-[0px] break-words whitespace-normal text-left">
                    {item.content}
                  </p>
                  <Link href={item.link} className="self-start w-full  mt-4">
                    <button
                      className="flex w-full justify-between items-center gap-4 group border-b-2 border-black py-2 lg:py-3 cursor-pointer"
                      role="button"
                    >
                      <p className="font-[400] text-[18px] sm:text-[20px] lg:text-[24px]">
                        Learn More
                      </p>
                      <ArrowRight className="group-hover:-translate-x-2 transition-transform duration-300" />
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