"use client";

import Button from "@/components/reusables/Button";
import Modal from "@/components/reusables/Modal";
import { Check } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import "./NewHero.css";

export const GoogleWorkspaceWord = ({ className = " ", workspaceClassName = "workspace " , showWorkspace = true }) => (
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
    title: "Easy Setup & Customization",
  },
  {
    title: "Seamless Integration",
  },
  {
    title: "Multi Channel Communication",
  },
];
function NewHero() {
  const [isPhone, setIsPhone] = useState(false);
  const [showThumbnail, setShowThumbnail] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("gsuite");
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef(null);
  const isSeeking = useRef(false);

  const handlePlay = () => {
    setIsPlaying(true);
    videoRef.current?.play();
  };

  const handlePause = () => {
    if (!isSeeking.current) {
      setIsPlaying(false);
    }
  };

  useEffect(() => {
    if (window?.innerWidth <= 768) {
      setIsPhone(true);
    }
  }, []);

  return (
    <div className="relative ">

      <div className="absolute left-gradient top-[25%] -translate-x-[40%]"/>


      <div className="absolute right-0 right-gradient top-[25%] translate-x-[40%]"/>

      <Modal
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />
      <section className="  relative">

        <div className="relative z-3 h-full!   flex flex-col lg:flex-row gap-8  2xl:gap-14 container items-center py-4 sm:py-0    overflow-clip ">
          <div className="flex flex-col justify-center w-full lg:flex-1 gap-4">
            <span className="  bg-[#4385F324] px-4  py-1 rounded-full font-semibold w-fit">
              Google Workspace
            </span>
            <h1 className={"heading1 max-w-lg leading-[110%]! "}>
              Transform and Grow your Business with <GoogleWorkspaceWord />
            </h1>

            <p
              className={
                "text-[14px] md:text-[18px] leading-[150%] tracking-normal font-[400] max-w-lg 2xl:max-w-xl"
              }
            >
              Enhance Workflow Efficiency: Google Workspace for Seamless Collaboration and Productivity Boost in Every Business
            </p>

            <ul className=" space-y-4">
              {featureList.map((item, index) => (
                <li
                  key={index}
                  className="flex gap-x-1.5 items-center font-[400] text-[16px]  "
                >
                  <button className=" bg-[#4285f4] rounded-full text-white p-1 ">
                    <Check className="size-[12px]" />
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
                src="/revamp/google/hero.webp"
                alt="ellipse"
                width={700}
                height={700}
                className="lg:min-h-[400px]  object-contain lg:min-w-[650px]"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default NewHero;
