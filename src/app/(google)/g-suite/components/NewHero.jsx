"use client";

import Button from "@/components/reusables/Button";
import Modal from "@/components/reusables/Modal";
import { Check } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import "./NewHero.css";

export const GoogleWorkspaceWord = ({ className = " ", workspaceClassName = "workspace ", showWorkspace = true }) => (
  <>
    <span className={className}>
      <span className="g">G</span>
      <span className="o">o</span>
      <span className="o2">o</span>
      <span className="g">g</span>
      <span className="l">l</span>
      <span className="e">e</span>
    </span>
    &nbsp;
    {showWorkspace && (
      <span className={workspaceClassName}>Workspace</span>
    )}
    &nbsp;
  </>
);

const featureList = [
  {
    title: "Real-time Collaboration",
  },
  {
    title: "Professional Business Email ",
  },
  {
    title: "Enhanced Data Protection ",
  },
];
function NewHero() {
  const [isPhone, setIsPhone] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("gsuite");

  useEffect(() => {
    if (window?.innerWidth <= 768) {
      setIsPhone(true);
    }
  }, []);

  return (
    <div className="relative n overflow-hidden">



      <Modal
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />
      <section className="  relative">


<div className="size-[25vh] lg:w-[30vw] lg:h-[45vh] rounded-full blur-[100px] bg-[linear-gradient(90deg,rgba(33,123,254,0.3)_5.18%,rgba(7,142,251,0.3)_31.68%,rgba(172,135,235,0.3)_54.88%,rgba(238,77,93,0.3)_96.92%)] absolute top-1/2 -translate-y-1/2 left-[-20%]"/>

<div className="w-[30vw] h-[45vh] rounded-full blur-[100px] bg-[linear-gradient(90deg,rgba(33,123,254,0.3)_5.18%,rgba(7,142,251,0.3)_31.68%,rgba(172,135,235,0.3)_54.88%,rgba(238,77,93,0.3)_96.92%)] absolute top-1/2  -translate-y-1/2 right-[-20%]"/>

        <div className="relative z-3 h-full!   flex flex-col lg:flex-row gap-8  2xl:gap-14 container items-center py-4 lg:py-0    overflow-clip ">
          <div className="flex flex-col justify-center w-full lg:flex-1 gap-4">
            <span className=" px-4  py-1 rounded-full font-semibold w-fit"
              style={{
                background: "linear-gradient(90deg, rgba(33, 123, 254, 0.30) -142.06%, rgba(7, 142, 251, 0.30) -12.46%, rgba(172, 135, 235, 0.30) 101%, rgba(238, 77, 93, 0.30) 306.6%), rgba(255, 255, 255, 0.48)"
              }}>
              Google Workspace
            </span>
            <h1 className={" lg:max-w-lg leading-[110%]! "}>
               Enhance Workplace Efficiency with   <GoogleWorkspaceWord /> <br className="hidden lg:block" /> in Nepal
            </h1>

            <p
              className={
                "text-[16px] sm:text-[18px] leading-[150%] tracking-normal font-normal max-w-lg 2xl:max-w-xl"
              }
            >
Experience seamless communication, secure cloud storage, and real-time collaboration with Google Workspace for businesses in Nepal. 
            </p>

            <ul className=" space-y-4">
              {featureList.map((item, index) => (
                <li
                  key={index}
                  className="flex gap-x-1.5 items-center font-normal text-[16px]  "
                >
                  <button className=" bg-[#4285f4] rounded-full text-white p-1 ">
                    <Check className="size-3" />
                  </button>

                  <span className="">{item.title}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-row mt-3 gap-3 sm:gap-6">
              <Button
                className="bg-[#4285f4]  text-white  "
                aria-label="Check available plans"
                variant="default"
                href="#plans"
              >
                Check Plans
              </Button>

              <Button
                aria-label="Get a quotation"
                className=" "
                variant="outline"
                onClick={() => setIsModalOpen(true)}
              >
                Get a quotation
              </Button>
            </div>
          </div>
          <div className="hidden lg:flex items-center lg:w-[55%] relative">

            <div className="mx-auto">
              <Image
                src="https://res.cloudinary.com/dltfmxs9j/image/upload/v1782019024/googleworkspace_xm0q3j.webp"
                alt="ellipse"
                width={700}
                height={700}
                loading="eager"
                className="lg:min-h-100  object-contain lg:min-w-162.5"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default NewHero;
