"use client";

import React from "react";
import { useEffect } from "react";
import { motion } from "framer-motion";
import { X } from "lucide-react";
import { poppinsfont } from "../font/poppins";
import { AnimatePresence } from "framer-motion";
import ReactSlider from "react-slider";
import "./Modal.css";

const Modal = ({ isModalOpen, setIsModalOpen, activeTab }) => {
  const [sliderValue, setSliderValue] = React.useState(0);

  useEffect(() => {
    const body = document.querySelector("html");

    if (isModalOpen) {
      body.classList.add("overflow-hidden");
    } else {
      body.classList.remove("overflow-hidden");
    }
  }, [isModalOpen]);

  return (
    <AnimatePresence>
      {isModalOpen && (
        <div>
          <div
            className="fixed top-0 left-0 right-0 bottom-0 bg-black bg-opacity-50 z-[9999]"
            onClick={() => setIsModalOpen(false)}
          ></div>
          <motion.div
            initial={{ x: 0, y: 0 }}
            animate={{ x: "-50%", y: "-50%" }}
            exit={{ x: 0, y: 0 }}
            transition={{ duration: 0.3 }}
            className="top-[50%] left-[50%] right-[auto] bottom-[auto] z-[99999] -translate-x-[50%] -translate-y-[50%] max-h-[85vh] shadow-md rounded-2xl overflow-hidden absolute bg-white max-w-[90%] md:max-w-[80%] p-8 md:px-20 md:py-10 w-full"
          >
            <div className="overflow-scroll max-h-[76vh]">
              <div className="flex items-center justify-center flex-col">
                <div className="w-full flex items-end justify-end mb-10">
                  <button onClick={() => setIsModalOpen(false)}>
                    <X />
                  </button>
                </div>
                <div>
                  <div
                    className={
                      "text-3xl md:text-5xl font-[600] text-[#1D2A3B] text-center " +
                      poppinsfont
                    }
                  >
                    Get a Quotation !
                  </div>
                  <div
                    className={
                      "text-[#7A7A7A] font-[400] text-[14px] md:text-[16px] text-center flex w-full items-center justify-center mt-4 " +
                      poppinsfont
                    }
                  >
                    <span className="max-w-[650px]">
                      Streamlined Solutions for Your Budget: Secure Accurate
                      Quotes with Confidence on Our Quotation Platform
                    </span>
                  </div>
                </div>
                <div className="w-full">
                  <div
                    className={
                      "rounded-[24px] bg-[#F4F4F4] py-2 px-2 mt-6 w-full shadow-md flex items-center justify-between gap-4 " +
                      poppinsfont
                    }
                  >
                    <button
                      className={
                        activeTab === "gsuite"
                          ? "text-[14px] w-full rounded-[24px] py-[10px] px-[12px] bg-white border-[1px] border-[#1919B3]"
                          : "text-[14px] w-full rounded-[24px] py-[10px] px-[12px]"
                      }
                    >
                      G Workspace
                    </button>
                    <button
                      className={
                        activeTab === "zoho"
                          ? "text-[14px] w-full rounded-[24px] py-[10px] px-[12px] bg-white border-[1px] border-[#1919B3]"
                          : "text-[14px] w-full rounded-[24px] py-[10px] px-[12px]"
                      }
                    >
                      Zoho Mail
                    </button>
                    <button
                      className={
                        activeTab === "microsoft"
                          ? "text-[14px] w-full rounded-[24px] py-[10px] px-[12px] bg-white border-[1px] border-[#1919B3]"
                          : "text-[14px] w-full rounded-[24px] py-[10px] px-[12px]"
                      }
                    >
                      Microsoft 365
                    </button>
                    <button
                      className={
                        activeTab === "web-hosting"
                          ? "text-[14px] w-full rounded-[24px] py-[10px] px-[12px] bg-white border-[1px] border-[#1919B3]"
                          : "text-[14px] w-full rounded-[24px] py-[10px] px-[12px]"
                      }
                    >
                      Web Hosting
                    </button>
                    <button
                      className={
                        activeTab === "reseller"
                          ? "text-[14px] w-full rounded-[24px] py-[10px] px-[12px] bg-white border-[1px] border-[#1919B3]"
                          : "text-[14px] w-full rounded-[24px] py-[10px] px-[12px]"
                      }
                    >
                      Reseller
                    </button>
                    <button
                      className={
                        activeTab === "nepal-vps"
                          ? "text-[14px] w-full rounded-[24px] py-[10px] px-[12px] bg-white border-[1px] border-[#1919B3]"
                          : "text-[14px] w-full rounded-[24px] py-[10px] px-[12px]"
                      }
                    >
                      Nepal VPS
                    </button>
                  </div>
                </div>

                <div className={"font-[500] text-2xl mt-10 " + poppinsfont}>
                  Lets Talk !
                </div>
                <div
                  className={
                    "font-[400] text-[#7A7A7A] mt-2 text-center text-[14px] md:text-base " +
                    poppinsfont
                  }
                >
                  Let's Talk: Your voice matters. Share ideas, ask questions,
                  and build connections with us!"
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 mt-6 w-full">
                  <div className="w-full flex flex-col items-center justify-center md:ps-10">
                    <div className="flex flex-col w-full">
                      <span
                        className={
                          "font-[500] text-[13px] text-[#1A1A1A] " + poppinsfont
                        }
                      >
                        Full Name*
                      </span>
                      <input
                        type="text"
                        className="text-[14px] border border-[#E6E6E6] focus-within:border-[#676767] focus-within:outline-none duration-300 transition-all ease-in-out py-[10px] px-[15px] rounded-[8px] mt-2"
                      />
                    </div>
                    <div className="flex flex-col w-full mt-4">
                      <span
                        className={
                          "font-[500] text-[13px] text-[#1A1A1A] " + poppinsfont
                        }
                      >
                        Phone Number
                      </span>
                      <input
                        type="number"
                        className="text-[14px] border border-[#E6E6E6] focus-within:border-[#676767] focus-within:outline-none duration-300 transition-all ease-in-out py-[10px] px-[15px] rounded-[8px] mt-2"
                      />
                    </div>
                    <div className="flex flex-col w-full mt-4">
                      <span
                        className={
                          "font-[500] text-[13px] text-[#1A1A1A] " + poppinsfont
                        }
                      >
                        Email*
                      </span>
                      <input
                        type="email"
                        className="border border-[#E6E6E6] focus-within:border-[#676767] focus-within:outline-none duration-300 transition-all ease-in-out py-[10px] px-[15px] rounded-[8px] mt-2"
                      />
                    </div>
                    <div className="flex flex-col w-full mt-4">
                      <span
                        className={
                          "font-[500] text-[13px] text-[#1A1A1A] " + poppinsfont
                        }
                      >
                        Company Name*
                      </span>
                      <input
                        type="text"
                        className="text-[14px] border border-[#E6E6E6] focus-within:border-[#676767] focus-within:outline-none duration-300 transition-all ease-in-out py-[10px] px-[15px] rounded-[8px] mt-2"
                      />
                    </div>
                    <div className="flex flex-col w-full mt-4">
                      <span
                        className={
                          "font-[500] text-[13px] text-[#1A1A1A] " + poppinsfont
                        }
                      >
                        Country / Region*
                      </span>
                      <input
                        type="text"
                        className="text-[14px] border border-[#E6E6E6] focus-within:border-[#676767] focus-within:outline-none duration-300 transition-all ease-in-out py-[10px] px-[15px] rounded-[8px] mt-2"
                      />
                    </div>
                    <div className="flex flex-col w-full mt-8">
                      <span
                        className={
                          "font-[500] text-[13px] text-[#1A1A1A] " + poppinsfont
                        }
                      >
                        For How many users would you like to get Google
                        Workspace ?
                      </span>
                      <ReactSlider
                        className="customSlider mt-4"
                        trackClassName="customSlider-track"
                        thumbClassName="customSlider-thumb"
                        defaultValue={0}
                        max={300}
                        onChange={(value) => setSliderValue(value)}
                        renderThumb={(props, state) => (
                          <div {...props}>
                            {state.valueNow > 0 && state.valueNow < 300 && (
                              <div className="absolute top-3 -left-1 text-[12px] text-[#4352eb] font-[500]">
                                {state.valueNow}
                              </div>
                            )}
                          </div>
                        )}
                      />
                      <div
                        className={
                          "w-full flex items-center justify-between mt-3 font-[400] text-[10px] text-[#7A7A7A] "
                        }
                      >
                        <div>0</div>
                        <div>300</div>
                      </div>
                    </div>
                    <div className="flex flex-row gap-6 w-full mt-10">
                      <div className="flex flex-col w-full">
                        <span
                          className={
                            "font-[500] text-[13px] text-[#1A1A1A] " +
                            poppinsfont
                          }
                        >
                          Would you like to migrate email from any other
                          Platform to Google Workspace?
                        </span>
                      </div>
                      <div className="flex flex-col w-full">
                        <span
                          className={
                            "font-[500] text-[13px] text-[#1A1A1A] " +
                            poppinsfont
                          }
                        >
                          Do you currently have the Google workspace
                          subscription for the Domain ?
                        </span>
                      </div>
                    </div>
                    <div className="flex flex-col w-full mt-10">
                      <button
                        className={
                          "bg-[#1A1A1A] text-white font-[500] text-[13px] py-[14px] px-[15px] rounded-[8px] " +
                          poppinsfont
                        }
                      >
                        Submit
                      </button>
                    </div>
                  </div>
                  <div className="w-full flex flex-col items-center justify-center">
                    dg
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default Modal;
