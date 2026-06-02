"use client";
import LightRays from "@/components/reusables/LightRays";
import gsap from "gsap";
import { ChevronDown, ChevronUp } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

const Accordion = ({ accordionData }) => {
  const [openIndex, setOpenIndex] = useState(0);
  const imageContainerRef = useRef(null);
  const contentRefs = useRef([]);
  const barRefs = useRef([]);
  const rowRefs = useRef([]);
  const prevIndexRef = useRef(0);

  const animateBarToRowHeight = useCallback((barEl, rowEl) => {
    if (!barEl || !rowEl) return;
    const rowHeight = rowEl.getBoundingClientRect().height;
    gsap.to(barEl, {
      height: rowHeight,
      backgroundColor: "#fff",
      duration: 0.3,
      ease: "power2.inOut",
    });
  }, []);

  const toggleAccordion = useCallback(
    (index) => {
      if (index === openIndex) return;

      const currentContent = contentRefs.current[openIndex];
      if (currentContent) {
        gsap.to(currentContent, {
          height: 0,
          opacity: 0,
          duration: 0.3,
          ease: "power2.inOut",
          onComplete: () => {
            gsap.set(currentContent, { display: "none" });
          },
        });
      }

      const prevBar = barRefs.current[openIndex];
      if (prevBar) {
        gsap.to(prevBar, {
          height: 20,
          backgroundColor: "transparent",
          duration: 0.3,
          ease: "power2.inOut",
        });
      }

      const nextContent = contentRefs.current[index];
      if (nextContent) {
        gsap.set(nextContent, { display: "block", height: 0, opacity: 0 });
        gsap.to(nextContent, {
          height: "auto",
          opacity: 1,
          duration: 0.3,
          ease: "power2.inOut",
          onComplete: () => {
            animateBarToRowHeight(
              barRefs.current[index],
              rowRefs.current[index],
            );
          },
        });
      }

      const nextBar = barRefs.current[index];
      if (nextBar) {
        gsap.to(nextBar, {
          height: 80,
          backgroundColor: "#fff",
          duration: 0.3,
          ease: "power2.inOut",
        });
      }

      setOpenIndex(index);
    },
    [openIndex, animateBarToRowHeight],
  );

  useEffect(() => {
    if (prevIndexRef.current !== openIndex && prevIndexRef.current !== null) {
      gsap.fromTo(
        imageContainerRef.current,
        { x: -50, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.9,
          ease: "power2.out",
        },
      );
    }
    prevIndexRef.current = openIndex;
  }, [openIndex]);

  useEffect(() => {
    contentRefs.current.forEach((el, i) => {
      if (!el) return;
      if (i === 0) {
        gsap.set(el, { display: "block", height: "auto", opacity: 1 });
      } else {
        gsap.set(el, { display: "none", height: 0, opacity: 0 });
      }
    });
    barRefs.current.forEach((el, i) => {
      if (!el) return;
      if (i === 0) {
        const rowHeight =
          rowRefs.current[0]?.getBoundingClientRect().height || 80;
        gsap.set(el, { height: rowHeight, backgroundColor: "#4580FF" });
      } else {
        gsap.set(el, { height: 20, backgroundColor: "transparent" });
      }
    });
  }, []);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 lg:gap-10  items-start">
      {/* LEFT — Accordion */}
      <div className="flex flex-col justify-center text-white">
        <div className="space-y-3 md:space-y-6 lg:w-[96%]">
          {accordionData.map((item, index) => (
            <div
              onClick={() => toggleAccordion(index)}
              key={index}
              className="border-b border-gray-300 pb-3 md:pb-4 cursor-pointer"
            >
              <div className="flex items-stretch gap-5">
                <span
                  ref={(el) => (barRefs.current[index] = el)}
                  className="w-[3px] rounded-full  flex-shrink-0"
                />
                <div
                  className="flex-1"
                  ref={(el) => (rowRefs.current[index] = el)}
                >
                  <button
                    className="flex justify-between items-center w-full"
                    aria-expanded={openIndex === index}
                  >
                    <h3 className=" text-[18px] lg:text-[22px] leading-[100%] text-left ">
                      {item.title}
                    </h3>
                    <span className="ml-4 flex-shrink-0">
                      {openIndex === index ? (
                        <ChevronUp  size={24} />
                      ) : (
                        <ChevronDown  size={24} />
                      )}
                    </span>
                  </button>

                  <div
                    ref={(el) => (contentRefs.current[index] = el)}
                    className="overflow-hidden"
                    style={{ display: "none", height: 0, opacity: 0 }}
                  >
                    <p className="mt-4 font-[300] text-[14px] md:text-base leading-[130%]  max-w-2xl pr-5">
                      {item.content}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* RIGHT — Image */}
      <div className="flex justify-center items-start ">
        <div
          ref={imageContainerRef}
          className="relative w-full  h-[270px] sm:h-[300px] 2xl:h-[320px] rounded-2xl overflow-hidden"
        >
          <Image
            src={accordionData[openIndex].image}
            alt={accordionData[openIndex].title}
            fill
            className="object-contain  object-center ml-auto"
            sizes="(max-width: 768px) 100vw, 50vw"
            priority
          />
        </div>
      </div>
    </div>
  );
};


const TempData =    [
    {
      "label": "Featured solutions",
      "accordion": [
        {
          "title": "Cloud Productivity Suite",
          "content": "Access Word, Excel, PowerPoint, Outlook, and more from anywhere with cloud-powered Microsoft 365 apps for seamless productivity across devices.",
          "image": "/revamp/microsoft/research.avif"
        },
        {
          "title": "Collaboration & Communication",
          "content": "Enhance teamwork with Teams, SharePoint, and OneDrive integration for real-time collaboration, file sharing, and communication.",
          "image": "/revamp/microsoft/protect.avif"
        },
        {
          "title": "Advanced Security & Compliance",
          "content": " Protect sensitive business data with Office 365 enterprise security tools, compliance features, and identity management across your environment.",
          "image": "/revamp/microsoft/plans.avif"
        },
        {
          "title": "AI & Automation Tools",
          "content": "Leverage Microsoft 365 AI features like Editor, Designer, and Power Automate to streamline workflows and improve productivity.",
          "image": "/revamp/microsoft/planit.avif"
        }
      ]
    },
    {
      "label": "Office 365 Applications",
      "accordion": [
        {
          "title": "Microsoft Word",
          "content": "Create, edit, and share documents with Microsoft Word, advanced formatting, collaboration, and AI-assisted editing tools.",
          "image": "/images/ltsc/cora.png"
        },
        {
          "title": "Microsoft Excel",
          "content": "Analyze data, build complex spreadsheets, and visualize insights with Microsoft Excel formulas and AI enhancements.",
          "image": "/images/ltsc/cora.png"
        },
        {
          "title": "Microsoft PowerPoint",
          "content": "Design professional presentations with PowerPoint templates, design suggestions, and real-time collaboration features.",
          "image": "/images/ltsc/cora.png"
        },
        {
          "title": "Microsoft Outlook",
          "content": "Manage emails, calendars, and contacts efficiently with Microsoft Outlook, integrating AI tools to save time and prioritize tasks.",
          "image": "/images/ltsc/cora.png"
        }
      ]
    },
    {
      "label": "Collaboration & Productivity",
      "accordion": [
        {
          "title": "Microsoft Teams",
          "content": "Chat, host meetings, and collaborate on files in real time with Teams integration, enhancing productivity across your Office 365 environment.",
          "image": "/images/365/blue_office.png"
        },
        {
          "title": "OneDrive & SharePoint",
          "content": "Store, access, and share files securely across devices and teams with OneDrive and SharePoint for seamless teamwork.",
          "image": "/images/365/blue_office.png"
        },
        {
          "title": "Power Automate",
          "content": "Automate repetitive tasks and workflows with Power Automate to boost efficiency and reduce manual effort.",
          "image": "/images/365/blue_office.png"
        },
        {
          "title": "Planner & To Do",
          "content": "Organize tasks, track project progress, and manage priorities with Planner and To Do smart planning tools.",
          "image": "/images/ltsc/cora.png"
        }
      ]
    },
    {
      "label": "Office 365 Implementation Services",
      "accordion": [
        {
          "title": "Deployment & Setup",
          "content": "Implement Microsoft 365 deployment across your organization with proper configurations for secure and scalable usage.",
          "image": "/images/ltsc/cora.png"
        },
        {
          "title": "Workflow Integration",
          "content": "Integrate Office 365 apps into business workflows to improve efficiency, productivity, and collaboration.",
          "image": "/images/ltsc/cora.png"
        },
        {
          "title": "Security & Compliance",
          "content": " Ensure your Office 365 environment meets organizational security policies, data governance, and compliance standards.",
          "image": "/images/ltsc/cora.png"
        },
        {
          "title": "Training & Adoption Support",
          "content": "Provide hands-on Microsoft 365 training and adoption guidance to help employees maximize productivity using Office 365 tools.",
          "image": "/images/ltsc/cora.png"
        }
      ]
    }
  ]

const WhyLtsc = ({
  tabsData = TempData,
  title = " Here's a list of features that Bigin offers for your business:",
  customBg = true,
}) => {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section className="relative container rounded-3xl mb-10 text-white overflow-hidden">
      {customBg && (
        <div className="absolute zoho-hero-gradient inset-0 ">
        <LightRays
          raysOrigin="top-center"
          raysColor="#ffffff"
          raysSpeed={1}
          lightSpread={0.4}
          rayLength={4}
          followMouse={true}
          mouseInfluence={0.1}
          noiseAmount={0}
          distortion={ 0.1}
          className="custom-rays"
          pulsating={false}
          fadeDistance={0.6}
          saturation={1}
        />
      </div>
      )}

      <div className=" mp-4 z-20 sm:mp-8 lg:p-12 md:pb-20 relative">


        {/* Heading */}
        <div className="pb-16 ">
          <span className="bg-white/20 px-4 py-1.5 rounded-full">Solutions</span>
          <h2 className="text-white! mt-5">{title}</h2>
        </div>


        {/* Accordion — key={activeTab} resets accordion state cleanly on tab switch */}
        <Accordion
          key={activeTab}
          accordionData={tabsData[activeTab].accordion}
        />
      </div>
    </section>

  );
};

export default WhyLtsc;
