"use client";

import Button from "@/components/reusables/Button";
import Modal from "@/components/reusables/Modal";
import { Check } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

export const GoogleWorkspaceWord = ({ className = " ", workspaceClassName = "workspace " }) => (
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
    <span className={workspaceClassName}>Workspace</span>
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
    <div className="relative min-h-[95vh]">
      <div className="absolute inset-0 ">
        <div className="h-full w-full relative">
          <Image src="/images/optimized/g-suite/bg.svg" alt="hero background" fill className="object-cover" />
        </div>
      </div>
      <Modal
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />
      <section className="  relative">
        {/* <Image
          className=" absolute z-[1] left-0 top-0 object-contain h-auto w-[332px]"
          src="/images/google_partners/left_gradient.png"
          height={570}
          width={648}
          alt="gradeint left"
        />
        <Image
          className=" absolute z-[1] right-0 top-8 object-contain h-auto w-[332px]"
          src="/images/google_partners/right_gradient.png"
          height={446}
          width={532}
          alt="gradient left"
        /> */}
        <div className="relative z-3 h-full!  lg:min-h-[90vh] flex flex-col lg:flex-row gap-8  2xl:gap-14 container items-center py-8    overflow-clip ">
          <div className="flex flex-col justify-center w-full lg:flex-1 gap-4">
            <span className="  bg-white/20  py-1 rounded-full font-semibold w-fit">
              Google Workspace
            </span>
            <h1 className={"heading1 max-w-lg "}>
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
            <div className="flex gap-4 items-center gap-4 z-[2]">
              <div className=" bg-white rounded-xl flex-1 ">
                <div className="shadow-lg hidden lg:flex flex-col justify-between items-center h-full overflow-hidden rounded-lg min-h-[250px] xl:min-h-[300px] px-2">
                  <Image
                    width={200}
                    height={200}
                    alt="google title"
                    src="/images/optimized/g-suite/googletitle.png"
                    className="bg-cover pt-4"
                  />
                  <Image
                    width={420}
                    height={480}
                    alt="google hero girl"
                    src="/images/optimized/g-suite/googlegirl.png"
                    className="bg-cover"
                  />
                </div>
              </div>
              <div className="w-[70%] grid grid-rows-2 gap-4">
                <div className="bg-white grid grid-cols-2 shadow-lg items-center rounded-lg">
                  <div className="flex flex-col items-start justify-center p-4">
                    <h2
                      className={
                        "text-[#0B0B0B] font-semibold text-xl pb-1 "
                      }
                    >
                      Google Mail
                    </h2>
                    <p
                      className={
                        " text-sm text-[#595858] mt-1 leading-5 "
                      }
                    >
                      Fast, secure, and intelligent email for seamless
                      communication.
                    </p>
                  </div>
                  <div className="flex items-center justify-evenly">
                    <Image
                      src="/images/optimized/g-suite/googlemail.svg"
                      width={250}
                      height={250}
                      alt="google email"
                    />
                  </div>
                </div>
                <section className="grid grid-cols-10 gap-4">
                  <div className="col-span-7 grid grid-cols-2 bg-white shadow-lg rounded-lg items-center justify-center">
                    <div className="flex flex-col items-start justify-center px-4 py-4">
                      <h2
                        className={
                          "text-[#0B0B0B]  text-xl pb-1 "
                        }
                      >
                        Book an{" "}
                        <span className="font-[700] text-xl">Appointment</span>
                      </h2>
                      <p
                        className={
                          " text-xs text-[#595858] mt-1 leading-[120%] "
                        }
                      >
                        Speak with our experts about your goals.
                      </p>
                      <div className="mt-3">

                        <Button
                          aria-label="Schedule a session now"
                          onClick={() => setIsModalOpen(true)}
                          className="text-white bg-[#2C77F4]"
                          variant=""
                          size="md"
                        >
                          Schedule Now
                        </Button>
                      </div>
                    </div>
                    <div className="hidden xl:flex items-center justify-center ">
                      <Image
                        src="/images/optimized/g-suite/logo.png"
                        height={100}
                        width={100}
                        alt="logo"
                      />
                    </div>
                  </div>
                  <div className="bg-white items-center justify-end h-full rounded-lg shadow-xl col-span-3 flex w-full pl-2.5">
                    <Image
                      src="/images/optimized/g-suite/gemini.png"
                      height={138}
                      width={156}
                      alt="gemini"
                    />
                  </div>
                </section>
              </div>
            </div>
            <div className="absolute z-[1] left-[50%] -translate-x-[50%] top-[50%] -translate-y-[50%]">
              <Image
                src="/images/optimized/g-suite/rainbowbg.svg"
                alt="ellipse"
                width={700}
                height={700}
                className="min-h-[700px] min-w-[650px]"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default NewHero;
