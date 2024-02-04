"use client";

import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import { sourceserifprofont } from "@/components/font/sourceserifpro";
import Modal from "@/components/reusables/Modal";
import { AnimatePresence } from "framer-motion";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const BestPlan = () => {
  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const [activeProduct, setActiveProduct] = React.useState(null);

  const [activeTab, setActiveTab] = React.useState("gsuite");
  const [currentOrder, setCurrentOrder] = React.useState(0);
  const [previousOrder, setPreviousOrder] = React.useState(0);

  const updatePreviousOrder = () => {
    setPreviousOrder(currentOrder);
  };

  return (
    <>
      <Modal
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        customProduct={activeProduct}
      />

      <div
        id="plans"
        className="bg-[#F1F1FF] py-10 h-full xl:h-[760px] flex items-start justify-center overflow-hidden"
      >
        <div className="container">
          <div className="w-full flex md:items-center md:justify-center items-start justify-center flex-col">
            <div
              className={
                "font-[700] text-[40px] text-[#242424] " + sourceserifprofont
              }
            >
              Find the Best <span className="text-primaryBlue">Plans</span> that
              suits your <span className="text-primaryBlue">business</span>.
            </div>
            <div
              className={
                "text-[#393939] font-[500] text-[18px] mt-2 " + poppinsfont
              }
            >
              Whether you’re just starting your business or ready to level up,
              there is a plan for you.
            </div>
            <div className="md:max-w-[100%] w-full mt-4">
              <div
                className={
                  "rounded-[24px] bg-[#F7F7F7] py-2 px-2 mt-6 w-full shadow-md grid grid-col-1 md:grid-cols-7 items-center justify-between gap-4 " +
                  poppinsfont
                }
              >
                <button
                  onClick={() => {
                    updatePreviousOrder();
                    setActiveTab("gsuite");
                    setActiveProduct(null);
                    setCurrentOrder(1);
                  }}
                  className={
                    activeTab === "gsuite"
                      ? "text-[14px] flex items-center justify-center gap-2 w-full rounded-[24px] py-[10px] px-[12px] bg-white border-[1px] border-[#1919B3]"
                      : "text-[14px] flex items-center justify-start md:justify-center gap-2 w-full rounded-[24px] py-[10px] px-[12px] text-start md:text-center"
                  }
                >
                  Google Workspace
                </button>
                <button
                  onClick={() => {
                    updatePreviousOrder();
                    setActiveTab("zoho");
                    setActiveProduct(null);
                    setCurrentOrder(2);
                  }}
                  className={
                    activeTab === "zoho"
                      ? "text-[14px] flex items-center justify-center gap-2 w-full rounded-[24px] py-[10px] px-[12px] bg-white border-[1px] border-[#1919B3]"
                      : "text-[14px] flex items-center justify-start md:justify-center gap-2 w-full rounded-[24px] py-[10px] px-[12px] text-start md:text-center"
                  }
                >
                  Zoho Workspace
                </button>
                <button
                  onClick={() => {
                    updatePreviousOrder();
                    setActiveTab("microsoft");
                    setActiveProduct(null);
                    setCurrentOrder(3);
                  }}
                  className={
                    activeTab === "microsoft"
                      ? "text-[14px] flex items-center justify-center gap-2 w-full rounded-[24px] py-[10px] px-[12px] bg-white border-[1px] border-[#1919B3]"
                      : "text-[14px] flex items-center justify-start md:justify-center gap-2 w-full rounded-[24px] py-[10px] px-[12px] text-start md:text-center"
                  }
                >
                  MS Office 365
                </button>
                <button
                  className={
                    activeTab === "web-hosting"
                      ? "text-[14px] flex items-center justify-center gap-2 w-full rounded-[24px] py-[10px] px-[12px] bg-white border-[1px] border-[#1919B3]"
                      : "text-[14px] flex items-center justify-start md:justify-center gap-2 w-full rounded-[24px] py-[10px] px-[12px] text-start md:text-center"
                  }
                  onClick={() => {
                    updatePreviousOrder();
                    setActiveTab("web-hosting");
                    setActiveProduct(null);
                    setCurrentOrder(4);
                  }}
                >
                  Web Hosting
                </button>
                <button
                  className={
                    activeTab === "ecommerce-hosting"
                      ? "text-[14px] flex items-center justify-center gap-2 w-full rounded-[24px] py-[10px] px-[12px] bg-white border-[1px] border-[#1919B3]"
                      : "text-[14px] flex items-center justify-start md:justify-center gap-2 w-full rounded-[24px] py-[10px] px-[12px] text-start md:text-center"
                  }
                  onClick={() => {
                    updatePreviousOrder();
                    setActiveTab("ecommerce-hosting");
                    setActiveProduct(null);
                    setCurrentOrder(5);
                  }}
                >
                  Ecommerce Hosting
                </button>
                <button
                  className={
                    activeTab === "cloud-hosting"
                      ? "text-[14px] flex items-center justify-center gap-2 w-full rounded-[24px] py-[10px] px-[12px] bg-white border-[1px] border-[#1919B3]"
                      : "text-[14px] flex items-center justify-start md:justify-center gap-2 w-full rounded-[24px] py-[10px] px-[12px] text-start md:text-center"
                  }
                  onClick={() => {
                    updatePreviousOrder();
                    setActiveTab("cloud-hosting");
                    setActiveProduct(null);
                    setCurrentOrder(6);
                  }}
                >
                  Cloud Hosting
                </button>
                <button
                  className={
                    activeTab === "nepal-vps"
                      ? "text-[14px] flex items-center justify-center gap-2 w-full rounded-[24px] py-[10px] px-[12px] bg-white border-[1px] border-[#1919B3]"
                      : "text-[14px] flex items-center justify-start md:justify-center gap-2 w-full rounded-[24px] py-[10px] px-[12px] text-start md:text-center"
                  }
                  onClick={() => {
                    updatePreviousOrder();
                    setActiveTab("nepal-vps");
                    setActiveProduct(null);
                    setCurrentOrder(7);
                  }}
                >
                  VPS Hosting
                </button>
              </div>
            </div>
            <AnimatePresence>
              {activeTab === "gsuite" && (
                <motion.div
                  key={"gsuite"}
                  initial={previousOrder > 1 ? { x: "-100vw" } : { x: "100vw" }}
                  animate={{ x: 0 }}
                  transition={{ duration: 0.25, origin: 1 }}
                  className="mt-16 w-full"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 w-full">
                    <div className="w-full flex flex-col items-start justify-center md:ps-12 md:mt-0 mt-12 order-3 md:order-1">
                      <div
                        className={
                          "text-[40px] font-[700] text-primaryBlue " +
                          sourceserifprofont
                        }
                      >
                        Google’s Business Starter.
                      </div>
                      <div className="mt-8 flex flex-col items-start justify-center gap-4">
                        <div className="flex items-center justify-start gap-3">
                          <Image
                            src="/images/gsuite/i1.png"
                            width={24}
                            height={24}
                          />
                          <div className={"font-[400] " + poppinsfont}>
                            <b>30 GB</b> Cloud Storage
                          </div>
                        </div>
                        <div className="flex items-center justify-start gap-3">
                          <Image
                            src="/images/gsuite/i2.png"
                            width={24}
                            height={24}
                          />
                          <div className={"font-[400] " + poppinsfont}>
                            Secured & Personalized <b>Gmail</b>
                          </div>
                        </div>
                        <div className="flex items-center justify-start gap-3">
                          <Image
                            src="/images/gsuite/i10.png"
                            width={24}
                            height={24}
                          />
                          <div className={"font-[400] " + poppinsfont}>
                            Enhanced <b>Security & Admin</b> Control
                          </div>
                        </div>
                        <div className="flex items-center justify-start gap-3">
                          <Image
                            src="/images/gsuite/i6.png"
                            width={24}
                            height={24}
                          />
                          <div className={"font-[400] " + poppinsfont}>
                            Documents with <b>Google Docs.</b>
                          </div>
                        </div>
                        <div className="flex items-center justify-start gap-3">
                          <Image
                            src="/images/gsuite/i4.png"
                            width={24}
                            height={24}
                          />
                          <div className={"font-[400] " + poppinsfont}>
                            HD Video Calls <b>(250 Users)</b>
                          </div>
                        </div>
                      </div>
                      <div className="mt-12">
                        <div
                          onClick={() => {
                            window.scrollTo(0, 0);
                            setActiveProduct(0);
                            setIsModalOpen(true);
                          }}
                          className={
                            "py-[12px] px-[40px] bg-primaryBlue text-white font-[500] cursor-pointer " +
                            poppinsfont
                          }
                        >
                          Get A Quote
                        </div>
                      </div>
                    </div>
                    <div className="w-full flex items-center justify-start md:justify-end md:pe-12 md:order-2">
                      <div className="relative">
                        <Image
                          src="/images/business/bp1.png"
                          width={520}
                          height={420}
                        />
                        <div className="bg-white absolute bottom-28 -left-32 py-3 px-4 rounded-[8px] items-center justify-start gap-2 hidden md:flex">
                          <Image
                            src="/images/gsuite/i10.png"
                            width={30}
                            height={30}
                          />
                          <div className="flex flex-col items-start justify-center">
                            <div
                              className={
                                "font-[500] text-[12px] " + poppinsfont
                              }
                            >
                              Enhanced
                            </div>
                            <div
                              className={
                                "font-[300] text-[10px] " + poppinsfont
                              }
                            >
                              Security & Control
                            </div>
                          </div>
                        </div>
                        <div className="bg-white absolute bottom-10 -left-28 py-3 px-4 rounded-[8px] items-center justify-start gap-2 hidden md:flex">
                          <Image
                            src="/images/gsuite/i11.png"
                            width={30}
                            height={30}
                          />
                          <div className="flex flex-col items-start justify-center">
                            <div
                              className={
                                "font-[500] text-[12px] " + poppinsfont
                              }
                            >
                              Standard
                            </div>
                            <div
                              className={
                                "font-[300] text-[10px] " + poppinsfont
                              }
                            >
                              Endpoint Management
                            </div>
                          </div>
                        </div>
                        <div>
                          <span
                            className={
                              "font-[700] text-[40px] md:text-[48px] text-white absolute left-28 md:left-32 bottom-14 md:bottom-16 " +
                              montserratfont
                            }
                          >
                            <span className="text-[30px] font-[400]">रू. </span>
                            499
                            <span className="text-[16px] font-[400]">/mo</span>
                          </span>
                          <span
                            className={
                              "font-[500] text-[12px] md:text-[14px] text-[#30C296] absolute left-28 md:left-32 bottom-10 md:bottom-12 " +
                              poppinsfont
                            }
                          >
                            with a 1 year term(25% Saving)
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
              {activeTab === "zoho" && (
                <motion.div
                  key={"zoho"}
                  initial={
                    previousOrder === 2
                      ? { y: "100vh" }
                      : previousOrder > 2
                      ? { x: "-100vw" }
                      : { x: "100vw" }
                  }
                  animate={{ x: 0, y: 0 }}
                  transition={{ duration: 0.25, origin: 1 }}
                  className="mt-12 w-full"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 w-full">
                    <div className="w-full flex flex-col items-start justify-center md:ps-12 md:mt-0 mt-12 order-3 md:order-1">
                      <div
                        className={
                          "text-[40px] font-[700] text-primaryBlue " +
                          sourceserifprofont
                        }
                      >
                        ZOHO’S Mail Lite.
                      </div>
                      <div className="mt-8 flex flex-col items-start justify-center gap-4">
                        <div className="flex items-center justify-start gap-3">
                          <Image
                            src="/images/zoho/i1.png"
                            width={24}
                            height={24}
                          />
                          <div className={"font-[400] " + poppinsfont}>
                            <b>5 GB</b> mail storage per user.
                          </div>
                        </div>
                        <div className="flex items-center justify-start gap-3">
                          <Image
                            src="/images/zoho/i2.png"
                            width={24}
                            height={24}
                          />
                          <div className={"font-[400] " + poppinsfont}>
                            <b>Zoho Mail</b> app for iOS & Android
                          </div>
                        </div>
                        <div className="flex items-center justify-start gap-3">
                          <Image
                            src="/images/zoho/i3.png"
                            width={24}
                            height={24}
                          />
                          <div className={"font-[400] " + poppinsfont}>
                            Streamlined Mobile apps for Team{" "}
                            <b>collaboration</b>
                          </div>
                        </div>
                        <div className="flex items-center justify-start gap-3">
                          <Image
                            src="/images/zoho/i4.png"
                            width={24}
                            height={24}
                          />
                          <div className={"font-[400] " + poppinsfont}>
                            <b>Web </b>Based <b>Mail</b>
                          </div>
                        </div>
                        <div className="flex items-center justify-start gap-3">
                          <Image
                            src="/images/zoho/i5.png"
                            width={24}
                            height={24}
                          />
                          <div className={"font-[400] " + poppinsfont}>
                            <b>Free</b> Migration Tool
                          </div>
                        </div>
                      </div>
                      <div className="mt-12">
                        <div
                          onClick={() => {
                            window.scrollTo(0, 0);
                            setActiveProduct(0);
                            setIsModalOpen(true);
                          }}
                          className={
                            "py-[12px] px-[40px] bg-primaryBlue text-white font-[500] " +
                            poppinsfont
                          }
                        >
                          Get A Quote
                        </div>
                      </div>
                    </div>
                    <div className="w-full flex items-center justify-start md:justify-end md:pe-12 md:order-2">
                      <div className="relative">
                        <Image
                          src="/images/business/bp2.png"
                          width={520}
                          height={420}
                        />
                        <div className="bg-white absolute bottom-28 -left-32 py-3 px-4 rounded-[8px] items-center justify-start gap-2 hidden md:flex">
                          <Image
                            src="/images/gsuite/i10.png"
                            width={30}
                            height={30}
                          />
                          <div className="flex flex-col items-start justify-center">
                            <div
                              className={
                                "font-[500] text-[12px] " + poppinsfont
                              }
                            >
                              Enhanced
                            </div>
                            <div
                              className={
                                "font-[300] text-[10px] " + poppinsfont
                              }
                            >
                              Security & Control
                            </div>
                          </div>
                        </div>
                        <div className="bg-white absolute bottom-10 -left-28 py-3 px-4 rounded-[8px] items-center justify-start gap-2 hidden md:flex">
                          <Image
                            src="/images/gsuite/i11.png"
                            width={30}
                            height={30}
                          />
                          <div className="flex flex-col items-start justify-center">
                            <div
                              className={
                                "font-[500] text-[12px] " + poppinsfont
                              }
                            >
                              Standard
                            </div>
                            <div
                              className={
                                "font-[300] text-[10px] " + poppinsfont
                              }
                            >
                              Endpoint Management
                            </div>
                          </div>
                        </div>
                        <div>
                          <span
                            className={
                              "font-[700] text-[40px] md:text-[48px] text-white absolute left-28 md:left-32 bottom-14 md:bottom-16 " +
                              montserratfont
                            }
                          >
                            <span className="text-[30px] font-[400]">रू. </span>
                            199
                            <span className="text-[16px] font-[400]">/mo</span>
                          </span>
                          <span
                            className={
                              "font-[500] text-[12px] md:text-[14px] text-[#30C296] absolute left-28 md:left-32 bottom-10 md:bottom-12 " +
                              poppinsfont
                            }
                          >
                            with a 1 year term(25% Saving)
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
              {activeTab === "microsoft" && (
                <motion.div
                  key={"microsoft"}
                  initial={
                    previousOrder === 3
                      ? { y: "100vh" }
                      : previousOrder > 3
                      ? { x: "-100vw" }
                      : { x: "100vw" }
                  }
                  animate={{ x: 0, y: 0 }}
                  transition={{ duration: 0.25, origin: 1 }}
                  className="mt-12 w-full"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 w-full">
                    <div className="w-full flex flex-col items-start justify-center md:ps-12 md:mt-0 mt-12 order-3 md:order-1">
                      <div
                        className={
                          "text-[40px] font-[700] text-primaryBlue " +
                          sourceserifprofont
                        }
                      >
                        Microsoft 365 Business Premium.
                      </div>
                      <div className="mt-8 flex flex-col items-start justify-center gap-4">
                        <div className="flex items-center justify-start gap-3">
                          <Image
                            src="/images/microsoft/ic1.png"
                            width={24}
                            height={24}
                          />
                          <div className={"font-[400] " + poppinsfont}>
                            <b>1 TB</b> of cloud storage per user.
                          </div>
                        </div>
                        <div className="flex items-center justify-start gap-3">
                          <Image
                            src="/images/microsoft/ic2.png"
                            width={24}
                            height={24}
                          />
                          <div className={"font-[400] " + poppinsfont}>
                            <b>Web and Mobile</b> versions of Microsoft 365 apps
                            only.
                          </div>
                        </div>
                        <div className="flex items-center justify-start gap-3">
                          <Image
                            src="/images/microsoft/ic3.png"
                            width={24}
                            height={24}
                          />
                          <div className={"font-[400] " + poppinsfont}>
                            <b>Standard security</b>
                          </div>
                        </div>
                        <div className="flex items-center justify-start gap-3">
                          <Image
                            src="/images/microsoft/ic4.png"
                            width={24}
                            height={24}
                          />
                          <div className={"font-[400] " + poppinsfont}>
                            <b>Anytime </b>phone and web support.
                          </div>
                        </div>
                        <div className="flex items-center justify-start gap-3">
                          <Image
                            src="/images/microsoft/ic5.png"
                            width={24}
                            height={24}
                          />
                          <div className={"font-[400] " + poppinsfont}>
                            Chat, call, meet up to <b>300 attendees</b>
                          </div>
                        </div>
                      </div>
                      <div className="mt-12">
                        <div
                          onClick={() => {
                            window.scrollTo(0, 0);
                            setActiveProduct(2);
                            setIsModalOpen(true);
                          }}
                          className={
                            "py-[12px] px-[40px] bg-primaryBlue text-white font-[500] " +
                            poppinsfont
                          }
                        >
                          Get A Quote
                        </div>
                      </div>
                    </div>
                    <div className="w-full flex items-center justify-start md:justify-end md:pe-12 md:order-2">
                      <div className="relative">
                        <Image
                          src="/images/business/bp3.png"
                          width={520}
                          height={420}
                        />
                        <div className="bg-white absolute bottom-28 -left-32 py-3 px-4 rounded-[8px] items-center justify-start gap-2 hidden md:flex">
                          <Image
                            src="/images/microsoft/ic6.png"
                            width={30}
                            height={30}
                          />
                          <div className="flex flex-col items-start justify-center">
                            <div
                              className={
                                "font-[500] text-[12px] " + poppinsfont
                              }
                            >
                              Access & Data
                            </div>
                            <div
                              className={
                                "font-[300] text-[10px] " + poppinsfont
                              }
                            >
                              Control{" "}
                            </div>
                          </div>
                        </div>
                        <div className="bg-white absolute bottom-10 -left-28 py-3 px-4 rounded-[8px] items-center justify-start gap-2 hidden md:flex">
                          <Image
                            src="/images/microsoft/ic7.png"
                            width={30}
                            height={30}
                          />
                          <div className="flex flex-col items-start justify-center">
                            <div
                              className={
                                "font-[500] text-[12px] " + poppinsfont
                              }
                            >
                              Advanced
                            </div>
                            <div
                              className={
                                "font-[300] text-[10px] " + poppinsfont
                              }
                            >
                              Security featuress
                            </div>
                          </div>
                        </div>
                        <div>
                          <span
                            className={
                              "font-[700] text-[40px] md:text-[48px] text-white absolute left-28 md:left-32 bottom-14 md:bottom-16 " +
                              montserratfont
                            }
                          >
                            <span className="text-[30px] font-[400]">रू. </span>
                            X,XXX
                            <span className="text-[16px] font-[400]">/mo</span>
                          </span>
                          <span
                            className={
                              "font-[500] text-[12px] md:text-[14px] text-[#30C296] absolute left-28 md:left-32 bottom-10 md:bottom-12 " +
                              poppinsfont
                            }
                          >
                            Receive Quotation in Your Mail
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
              {activeTab === "web-hosting" && (
                <motion.div
                  key={"web-hosting"}
                  initial={
                    previousOrder === 4
                      ? { y: "100vh" }
                      : previousOrder > 4
                      ? { x: "-100vw" }
                      : { x: "100vw" }
                  }
                  animate={{ x: 0, y: 0 }}
                  transition={{ duration: 0.25, origin: 1 }}
                  className="mt-12 w-full"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 w-full">
                    <div className="w-full flex flex-col items-start justify-center md:ps-12 md:mt-0 mt-12 order-3 md:order-1">
                      <div
                        className={
                          "text-[40px] font-[700] text-primaryBlue " +
                          sourceserifprofont
                        }
                      >
                        Web Pro for Hosting.
                      </div>
                      <div className="mt-8 flex flex-col items-start justify-center gap-4">
                        <div className="flex items-center justify-start gap-3">
                          <Image
                            src="/images/web-hosting/i1.png"
                            width={24}
                            height={24}
                          />
                          <div className={"font-[400] " + poppinsfont}>
                            <b>Free</b> Domain.
                          </div>
                        </div>
                        <div className="flex items-center justify-start gap-3">
                          <Image
                            src="/images/web-hosting/i2.png"
                            width={24}
                            height={24}
                          />
                          <div className={"font-[400] " + poppinsfont}>
                            <b>Unlimited</b> emails.
                          </div>
                        </div>
                        <div className="flex items-center justify-start gap-3">
                          <Image
                            src="/images/web-hosting/i3.png"
                            width={24}
                            height={24}
                          />
                          <div className={"font-[400] " + poppinsfont}>
                            <b>Unlimited</b> SSD Storage.
                          </div>
                        </div>
                        <div className="flex items-center justify-start gap-3">
                          <Image
                            src="/images/web-hosting/i4.png"
                            width={24}
                            height={24}
                          />
                          <div className={"font-[400] " + poppinsfont}>
                            <b>Free or (Paid) SSL Certificate </b>: (Rs.4,499.00
                            /yr value).
                          </div>
                        </div>
                        <div className="flex items-center justify-start gap-3">
                          <Image
                            src="/images/web-hosting/i5.png"
                            width={24}
                            height={24}
                          />
                          <div className={"font-[400] " + poppinsfont}>
                            <b>Unlimited </b>Hosting
                          </div>
                        </div>
                      </div>
                      <div className="mt-12">
                        <div
                          onClick={() => {
                            window.scrollTo(0, 0);
                            setActiveProduct(2);
                            setIsModalOpen(true);
                          }}
                          className={
                            "py-[12px] px-[40px] bg-primaryBlue text-white font-[500] " +
                            poppinsfont
                          }
                        >
                          Get A Quote
                        </div>
                      </div>
                    </div>
                    <div className="w-full flex items-center justify-start md:justify-end md:pe-12 md:order-2">
                      <div className="relative">
                        <Image
                          src="/images/business/bp4.png"
                          width={520}
                          height={420}
                        />
                        <div className="bg-white absolute bottom-28 -left-32 py-3 px-4 rounded-[8px] items-center justify-start gap-2 hidden md:flex">
                          <Image
                            src="/images/web-hosting/i6.png"
                            width={30}
                            height={30}
                          />
                          <div className="flex flex-col items-start justify-center">
                            <div
                              className={
                                "font-[500] text-[12px] " + poppinsfont
                              }
                            >
                              Free
                            </div>
                            <div
                              className={
                                "font-[300] text-[10px] " + poppinsfont
                              }
                            >
                              Migration Support
                            </div>
                          </div>
                        </div>
                        <div className="bg-white absolute bottom-10 -left-28 py-3 px-4 rounded-[8px] items-center justify-start gap-2 hidden md:flex">
                          <Image
                            src="/images/web-hosting/i7.png"
                            width={30}
                            height={30}
                          />
                          <div className="flex flex-col items-start justify-center">
                            <div
                              className={
                                "font-[500] text-[12px] " + poppinsfont
                              }
                            >
                              24/7
                            </div>
                            <div
                              className={
                                "font-[300] text-[10px] " + poppinsfont
                              }
                            >
                              Support Available
                            </div>
                          </div>
                        </div>
                        <div>
                          <span
                            className={
                              "font-[700] text-[40px] md:text-[48px] text-white absolute left-28 md:left-32 bottom-14 md:bottom-16 " +
                              montserratfont
                            }
                          >
                            <span className="text-[30px] font-[400]">रू. </span>
                            270
                            <span className="text-[16px] font-[400]">/mo</span>
                          </span>
                          <span
                            className={
                              "font-[500] text-[12px] md:text-[14px] text-[#30C296] absolute left-28 md:left-32 bottom-10 md:bottom-12 " +
                              poppinsfont
                            }
                          >
                            with a 3 year term(70% Saving)
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
              {/* {activeTab === "reseller-hosting" && (
              <motion.div
                key={"reseller-hosting"}
                initial={previousOrder >= 5 ? { x: "-100vw" } : { x: "100vw" }}
                animate={{ x: 0 }}
                transition={{ duration: 0.25, origin: 1 }}
                className="mt-12 w-full"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 w-full">
                  <div className="w-full flex flex-col items-start justify-center md:ps-12 md:mt-0 mt-12 order-3 md:order-1">
                    <div
                      className={
                        "text-[40px] font-[700] text-primaryBlue " +
                        sourceserifprofont
                      }
                    >
                      Your own branding made easy.
                    </div>
                    <div className="mt-8 flex flex-col items-start justify-center gap-4">
                      <div className="flex items-center justify-start gap-3">
                        <Image
                          src="/images/reseller-hosting/ic1.png"
                          width={24}
                          height={24}
                        />
                        <div className={"font-[400] " + poppinsfont}>
                          <b>100 cPanel</b> Accounts.
                        </div>
                      </div>
                      <div className="flex items-center justify-start gap-3">
                        <Image
                          src="/images/web-hosting/i2.png"
                          width={24}
                          height={24}
                        />
                        <div className={"font-[400] " + poppinsfont}>
                          <b>Unlimited</b> Email Accounts.
                        </div>
                      </div>
                      <div className="flex items-center justify-start gap-3">
                        <Image
                          src="/images/web-hosting/i3.png"
                          width={24}
                          height={24}
                        />
                        <div className={"font-[400] " + poppinsfont}>
                          <b>Unlimited</b> SSD Storage.
                        </div>
                      </div>
                      <div className="flex items-center justify-start gap-3">
                        <Image
                          src="/images/web-hosting/i4.png"
                          width={24}
                          height={24}
                        />
                        <div className={"font-[400] " + poppinsfont}>
                          <b>Unlimited </b> SSL Certificate.
                        </div>
                      </div>
                      <div className="flex items-center justify-start gap-3">
                        <Image
                          src="/images/reseller-hosting/ic2.png"
                          width={24}
                          height={24}
                        />
                        <div className={"font-[400] " + poppinsfont}>
                          <b>Unlimited </b>Websites.
                        </div>
                      </div>
                    </div>
                    <div className="mt-8">
                      <div
                        className={
                          "py-[12px] px-[40px] bg-primaryBlue text-white font-[500] " +
                          poppinsfont
                        }
                      >
                        Get A Quote
                      </div>
                    </div>
                  </div>
                  <div className="w-full flex items-center justify-start md:justify-end md:pe-12 md:order-2">
                    <div className="relative">
                      <Image
                        src="/images/business/bp5.png"
                        width={520}
                        height={420}
                      />
                      <div className="bg-white absolute bottom-28 -left-32 py-3 px-4 rounded-[8px] items-center justify-start gap-2 hidden md:flex">
                        <Image
                          src="/images/web-hosting/i6.png"
                          width={30}
                          height={30}
                        />
                        <div className="flex flex-col items-start justify-center">
                          <div
                            className={"font-[500] text-[12px] " + poppinsfont}
                          >
                            Free
                          </div>
                          <div
                            className={"font-[300] text-[10px] " + poppinsfont}
                          >
                            Migration Support
                          </div>
                        </div>
                      </div>
                      <div className="bg-white absolute bottom-10 -left-28 py-3 px-4 rounded-[8px] items-center justify-start gap-2 hidden md:flex">
                        <Image
                          src="/images/web-hosting/i7.png"
                          width={30}
                          height={30}
                        />
                        <div className="flex flex-col items-start justify-center">
                          <div
                            className={"font-[500] text-[12px] " + poppinsfont}
                          >
                            24/7
                          </div>
                          <div
                            className={"font-[300] text-[10px] " + poppinsfont}
                          >
                            Support Available
                          </div>
                        </div>
                      </div>
                      <div>
                        <span
                          className={
                            "font-[700] text-[40px] md:text-[48px] text-white absolute left-28 md:left-32 bottom-14 md:bottom-16 " +
                            montserratfont
                          }
                        >
                          <span className="text-[30px] font-[400]">रू. </span>
                          2,099
                          <span className="text-[16px] font-[400]">/mo</span>
                        </span>
                        <span
                          className={
                            "font-[500] text-[12px] md:text-[14px] text-[#30C296] absolute left-28 md:left-32 bottom-10 md:bottom-12 " +
                            poppinsfont
                          }
                        >
                          with a 1 year term(25% Saving)
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )} */}
              {activeTab === "ecommerce-hosting" && (
                <motion.div
                  key={"ecommerce-hosting"}
                  initial={
                    previousOrder === 5
                      ? { y: "100vh" }
                      : previousOrder > 5
                      ? { x: "-100vw" }
                      : { x: "100vw" }
                  }
                  animate={{ x: 0, y: 0 }}
                  transition={{ duration: 0.25, origin: 1 }}
                  className="mt-12 w-full"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 w-full">
                    <div className="w-full flex flex-col items-start justify-center md:ps-12 md:mt-0 mt-12 order-3 md:order-1">
                      <div
                        className={
                          "text-[40px] font-[700] text-primaryBlue " +
                          sourceserifprofont
                        }
                      >
                        Ecommerce Extreme Hosting.
                      </div>
                      <div className="mt-8 flex flex-col items-start justify-center gap-4">
                        <div className="flex items-center justify-start gap-3">
                          <Image
                            src="/images/web-hosting/i1.png"
                            width={24}
                            height={24}
                          />
                          <div className={"font-[400] " + poppinsfont}>
                            <b>Free</b> .com/.net/.org Domain.
                          </div>
                        </div>
                        <div className="flex items-center justify-start gap-3">
                          <Image
                            src="/images/reseller-hosting/ic2.png"
                            width={24}
                            height={24}
                          />
                          <div className={"font-[400] " + poppinsfont}>
                            <b>Free</b> Website Migration.
                          </div>
                        </div>
                        <div className="flex items-center justify-start gap-3">
                          <Image
                            src="/images/web-hosting/i3.png"
                            width={24}
                            height={24}
                          />
                          <div className={"font-[400] " + poppinsfont}>
                            <b>4 GB</b> Dedicated LVE RAM.
                          </div>
                        </div>
                        <div className="flex items-center justify-start gap-3">
                          <Image
                            src="/images/web-hosting/i4.png"
                            width={24}
                            height={24}
                          />
                          <div className={"font-[400] " + poppinsfont}>
                            <b>Free or (Paid) SSL Certificate </b>: (Rs.4,499.00
                            /yr value).
                          </div>
                        </div>
                        <div className="flex items-center justify-start gap-3">
                          <Image
                            src="/images/ecom/i1.png"
                            width={24}
                            height={24}
                          />
                          <div className={"font-[400] " + poppinsfont}>
                            Unmetered Bandwidth, nvme SSD & Databases..
                          </div>
                        </div>
                      </div>
                      <div className="mt-12">
                        <div
                          onClick={() => {
                            window.scrollTo(0, 0);
                            setActiveProduct(1);
                            setIsModalOpen(true);
                          }}
                          className={
                            "py-[12px] px-[40px] bg-primaryBlue text-white font-[500] " +
                            poppinsfont
                          }
                        >
                          Get A Quote
                        </div>
                      </div>
                    </div>
                    <div className="w-full flex items-center justify-start md:justify-end md:pe-12 md:order-2">
                      <div className="relative">
                        <Image
                          src="/images/business/bp6.png"
                          width={520}
                          height={420}
                        />
                        <div className="bg-white absolute bottom-28 -left-32 py-3 px-4 rounded-[8px] items-center justify-start gap-2 hidden md:flex">
                          <Image
                            src="/images/web-hosting/i6.png"
                            width={30}
                            height={30}
                          />
                          <div className="flex flex-col items-start justify-center">
                            <div
                              className={
                                "font-[500] text-[12px] " + poppinsfont
                              }
                            >
                              Free
                            </div>
                            <div
                              className={
                                "font-[300] text-[10px] " + poppinsfont
                              }
                            >
                              Migration Support
                            </div>
                          </div>
                        </div>
                        <div className="bg-white absolute bottom-10 -left-28 py-3 px-4 rounded-[8px] items-center justify-start gap-2 hidden md:flex">
                          <Image
                            src="/images/web-hosting/i7.png"
                            width={30}
                            height={30}
                          />
                          <div className="flex flex-col items-start justify-center">
                            <div
                              className={
                                "font-[500] text-[12px] " + poppinsfont
                              }
                            >
                              24/7
                            </div>
                            <div
                              className={
                                "font-[300] text-[10px] " + poppinsfont
                              }
                            >
                              Support Available
                            </div>
                          </div>
                        </div>
                        <div>
                          <span
                            className={
                              "font-[700] text-[40px] md:text-[48px] text-white absolute left-28 md:left-32 bottom-14 md:bottom-16 " +
                              montserratfont
                            }
                          >
                            <span className="text-[30px] font-[400]">रू. </span>
                            2,099
                            <span className="text-[16px] font-[400]">/mo</span>
                          </span>
                          <span
                            className={
                              "font-[500] text-[12px] md:text-[14px] text-[#30C296] absolute left-28 md:left-32 bottom-10 md:bottom-12 " +
                              poppinsfont
                            }
                          >
                            best value for the price available
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
              {/* {activeTab === "wordpress-hosting" && (
              <motion.div
                key={"wordpress-hosting"}
                initial={
                  previousOrder === 6
                    ? { y: "100vh" }
                    : previousOrder > 6
                    ? { x: "-100vw" }
                    : { x: "100vw" }
                }
                animate={{ x: 0, y: 0 }}
                transition={{ duration: 0.25, origin: 1 }}
                className="mt-12 w-full"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 w-full">
                  <div className="w-full flex flex-col items-start justify-center md:ps-12 md:mt-0 mt-12 order-3 md:order-1">
                    <div
                      className={
                        "text-[40px] font-[700] text-primaryBlue " +
                        sourceserifprofont
                      }
                    >
                      Wordpress Ideal Hosting.
                    </div>
                    <div className="mt-8 flex flex-col items-start justify-center gap-4">
                      <div className="flex items-center justify-start gap-3">
                        <Image
                          src="/images/web-hosting/i1.png"
                          width={24}
                          height={24}
                        />
                        <div className={"font-[400] " + poppinsfont}>
                          <b>Free</b> .com/.net/.org Domain.
                        </div>
                      </div>
                      <div className="flex items-center justify-start gap-3">
                        <Image
                          src="/images/wordpress/i1.png"
                          width={24}
                          height={24}
                        />
                        <div className={"font-[400] " + poppinsfont}>
                          <b>Unlimited</b> Databases & Email Accounts.
                        </div>
                      </div>
                      <div className="flex items-center justify-start gap-3">
                        <Image
                          src="/images/ecom/i1.png"
                          width={24}
                          height={24}
                        />
                        <div className={"font-[400] " + poppinsfont}>
                          <b>Lite Speed</b> Web Server.
                        </div>
                      </div>
                      <div className="flex items-center justify-start gap-3">
                        <Image
                          src="/images/reseller-hosting/ic2.png"
                          width={24}
                          height={24}
                        />
                        <div className={"font-[400] " + poppinsfont}>
                          <b>Unlimited</b> Websites.
                        </div>
                      </div>
                      <div className="flex items-center justify-start gap-3">
                        <Image
                          src="/images/wordpress/i2.png"
                          width={24}
                          height={24}
                        />
                        <div className={"font-[400] " + poppinsfont}>
                          Daily Automated <b>Backups.</b>
                        </div>
                      </div>
                    </div>
                    <div className="mt-12">
                      <Link
                        href="https://myaccount.nestwebhost.com/store/wordpress-cloud-hosting/wordpress-ideal?billingcycle=triennially"
                        className={
                          "py-[12px] px-[40px] bg-primaryBlue text-white font-[500] " +
                          poppinsfont
                        }
                      >
                        Get A Quote
                      </Link>
                    </div>
                  </div>
                  <div className="w-full flex items-center justify-start md:justify-end md:pe-12 md:order-2">
                    <div className="relative">
                      <Image
                        src="/images/business/bp7.png"
                        width={520}
                        height={420}
                      />
                      <div className="bg-white absolute bottom-28 -left-32 py-3 px-4 rounded-[8px] items-center justify-start gap-2 hidden md:flex">
                        <Image
                          src="/images/wordpress/i3.png"
                          width={30}
                          height={30}
                        />
                        <div className="flex flex-col items-start justify-center">
                          <div
                            className={"font-[500] text-[12px] " + poppinsfont}
                          >
                            99.99 %
                          </div>
                          <div
                            className={"font-[300] text-[10px] " + poppinsfont}
                          >
                            Uptime Gurantee
                          </div>
                        </div>
                      </div>
                      <div className="bg-white absolute bottom-10 -left-28 py-3 px-4 rounded-[8px] items-center justify-start gap-2 hidden md:flex">
                        <Image
                          src="/images/web-hosting/i7.png"
                          width={30}
                          height={30}
                        />
                        <div className="flex flex-col items-start justify-center">
                          <div
                            className={"font-[500] text-[12px] " + poppinsfont}
                          >
                            24/7
                          </div>
                          <div
                            className={"font-[300] text-[10px] " + poppinsfont}
                          >
                            Support Available
                          </div>
                        </div>
                      </div>
                      <div>
                        <span
                          className={
                            "font-[700] text-[40px] md:text-[48px] text-white absolute left-28 md:left-32 bottom-14 md:bottom-16 " +
                            montserratfont
                          }
                        >
                          <span className="text-[30px] font-[400]">रू. </span>
                          390
                          <span className="text-[16px] font-[400]">/mo</span>
                        </span>
                        <span
                          className={
                            "font-[500] text-[12px] md:text-[14px] text-[#30C296] absolute left-28 md:left-32 bottom-10 md:bottom-12 " +
                            poppinsfont
                          }
                        >
                          with a 1 year term(25% Saving)
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )} */}
              {activeTab === "cloud-hosting" && (
                <motion.div
                  key={"cloud-hosting"}
                  initial={
                    previousOrder === 6
                      ? { y: "100vh" }
                      : previousOrder > 6
                      ? { x: "-100vw" }
                      : { x: "100vw" }
                  }
                  animate={{ x: 0, y: 0 }}
                  transition={{ duration: 0.25, origin: 1 }}
                  className="mt-12 w-full"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 w-full">
                    <div className="w-full flex flex-col items-start justify-center md:ps-12 md:mt-0 mt-12 order-3 md:order-1">
                      <div
                        className={
                          "text-[40px] font-[700] text-primaryBlue " +
                          sourceserifprofont
                        }
                      >
                        Cloud Babbal Hosting.
                      </div>
                      <div className="mt-8 flex flex-col items-start justify-center gap-4">
                        <div className="flex items-center justify-start gap-3">
                          <Image
                            src="/images/web-hosting/i1.png"
                            width={24}
                            height={24}
                          />
                          <div className={"font-[400] " + poppinsfont}>
                            <b>Free</b> .com/.net/.org Domain.
                          </div>
                        </div>
                        <div className="flex items-center justify-start gap-3">
                          <Image
                            src="/images/wordpress/i1.png"
                            width={24}
                            height={24}
                          />
                          <div className={"font-[400] " + poppinsfont}>
                            <b>Unlimited</b> Email Accounts.
                          </div>
                        </div>
                        <div className="flex items-center justify-start gap-3">
                          <Image
                            src="/images/cloud-hosting/ic1.png"
                            width={24}
                            height={24}
                          />
                          <div className={"font-[400] " + poppinsfont}>
                            <b>Unlimited</b> nvme SSD Storage.
                          </div>
                        </div>
                        <div className="flex items-center justify-start gap-3">
                          <Image
                            src="/images/reseller-hosting/ic2.png"
                            width={24}
                            height={24}
                          />
                          <div className={"font-[400] " + poppinsfont}>
                            <b>Unlimited</b> Websites.
                          </div>
                        </div>
                        <div className="flex items-center justify-start gap-3">
                          <Image
                            src="/images/cloud-hosting/ic2.png"
                            width={24}
                            height={24}
                          />
                          <div className={"font-[400] " + poppinsfont}>
                            <b>Unlimited</b> MySQL Databases.
                          </div>
                        </div>
                      </div>
                      <div className="mt-12">
                        <div
                          onClick={() => {
                            window.scrollTo(0, 0);
                            setActiveProduct(2);
                            setIsModalOpen(true);
                          }}
                          className={
                            "py-[12px] px-[40px] bg-primaryBlue text-white font-[500] " +
                            poppinsfont
                          }
                        >
                          Get A Quote
                        </div>
                      </div>
                    </div>
                    <div className="w-full flex items-center justify-start md:justify-end md:pe-12 md:order-2">
                      <div className="relative">
                        <Image
                          src="/images/business/bp8.png"
                          width={520}
                          height={420}
                        />
                        <div className="bg-white absolute bottom-28 -left-32 py-3 px-4 rounded-[8px] items-center justify-start gap-2 hidden md:flex">
                          <Image
                            src="/images/wordpress/i3.png"
                            width={30}
                            height={30}
                          />
                          <div className="flex flex-col items-start justify-center">
                            <div
                              className={
                                "font-[500] text-[12px] " + poppinsfont
                              }
                            >
                              99.99 %
                            </div>
                            <div
                              className={
                                "font-[300] text-[10px] " + poppinsfont
                              }
                            >
                              Uptime Gurantee
                            </div>
                          </div>
                        </div>
                        <div className="bg-white absolute bottom-10 -left-28 py-3 px-4 rounded-[8px] items-center justify-start gap-2 hidden md:flex">
                          <Image
                            src="/images/web-hosting/i7.png"
                            width={30}
                            height={30}
                          />
                          <div className="flex flex-col items-start justify-center">
                            <div
                              className={
                                "font-[500] text-[12px] " + poppinsfont
                              }
                            >
                              24/7
                            </div>
                            <div
                              className={
                                "font-[300] text-[10px] " + poppinsfont
                              }
                            >
                              Support Available
                            </div>
                          </div>
                        </div>
                        <div>
                          <span
                            className={
                              "font-[700] text-[40px] md:text-[48px] text-white absolute left-28 md:left-32 bottom-14 md:bottom-16 " +
                              montserratfont
                            }
                          >
                            <span className="text-[30px] font-[400]">रू. </span>
                            390
                            <span className="text-[16px] font-[400]">/mo</span>
                          </span>
                          <span
                            className={
                              "font-[500] text-[12px] md:text-[14px] text-[#30C296] absolute left-28 md:left-32 bottom-10 md:bottom-12 " +
                              poppinsfont
                            }
                          >
                            with a 3 year term(70% Saving)
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
              {activeTab === "nepal-vps" && (
                <motion.div
                  key={"nepal-vps"}
                  initial={
                    previousOrder === 7
                      ? { y: "100vh" }
                      : previousOrder > 7
                      ? { x: "-100vw" }
                      : { x: "100vw" }
                  }
                  animate={{ x: 0, y: 0 }}
                  transition={{ duration: 0.25, origin: 1 }}
                  className="mt-12 w-full"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 w-full">
                    <div className="w-full flex flex-col items-start justify-center md:ps-12 md:mt-0 mt-12 order-3 md:order-1">
                      <div
                        className={
                          "text-[40px] font-[700] text-primaryBlue " +
                          sourceserifprofont
                        }
                      >
                        NP-4 Hosting.
                      </div>
                      <div className="mt-8 flex flex-col items-start justify-center gap-4">
                        <div className="flex items-center justify-start gap-3">
                          <Image
                            src="/images/nepal-vps/ic1.png"
                            width={24}
                            height={24}
                          />
                          <div className={"font-[400] " + poppinsfont}>
                            <b>16 GB</b> RAM
                          </div>
                        </div>
                        <div className="flex items-center justify-start gap-3">
                          <Image
                            src="/images/nepal-vps/ic2.png"
                            width={24}
                            height={24}
                          />
                          <div className={"font-[400] " + poppinsfont}>
                            <b>240 GB</b> NvME SSD Storage
                          </div>
                        </div>
                        <div className="flex items-center justify-start gap-3">
                          <Image
                            src="/images/nepal-vps/ic3.png"
                            width={24}
                            height={24}
                          />
                          <div className={"font-[400] " + poppinsfont}>
                            <b>8 vCPU</b>
                          </div>
                        </div>
                        <div className="flex items-center justify-start gap-3">
                          <Image
                            src="/images/nepal-vps/ic4.png"
                            width={24}
                            height={24}
                          />
                          <div className={"font-[400] " + poppinsfont}>
                            <b>20TB</b> Traffic
                          </div>
                        </div>
                        <div className="flex items-center justify-start gap-3">
                          <Image
                            src="/images/nepal-vps/ic5.png"
                            width={24}
                            height={24}
                          />
                          <div className={"font-[400] " + poppinsfont}>
                            <b>1 IPv4</b> Address
                          </div>
                        </div>
                      </div>
                      <div className="mt-12">
                        <div
                          onClick={() => {
                            window.scrollTo(0, 0);
                            setActiveProduct(3);
                            setIsModalOpen(true);
                          }}
                          className={
                            "py-[12px] px-[40px] bg-primaryBlue text-white font-[500] " +
                            poppinsfont
                          }
                        >
                          Get A Quote
                        </div>
                      </div>
                    </div>
                    <div className="w-full flex items-center justify-start md:justify-end md:pe-12 md:order-2">
                      <div className="relative">
                        <Image
                          src="/images/business/bp9.png"
                          width={520}
                          height={420}
                        />
                        <div className="bg-white absolute bottom-28 -left-32 py-3 px-4 rounded-[8px] items-center justify-start gap-2 hidden md:flex">
                          <Image
                            src="/images/nepal-vps/ic6.png"
                            width={30}
                            height={30}
                          />
                          <div className="flex flex-col items-start justify-center">
                            <div
                              className={
                                "font-[500] text-[12px] " + poppinsfont
                              }
                            >
                              Unmetered
                            </div>
                            <div
                              className={
                                "font-[300] text-[10px] " + poppinsfont
                              }
                            >
                              Bandwidth and Traffic
                            </div>
                          </div>
                        </div>
                        <div className="bg-white absolute bottom-10 -left-28 py-3 px-4 rounded-[8px] items-center justify-start gap-2 hidden md:flex">
                          <Image
                            src="/images/nepal-vps/ic7.png"
                            width={30}
                            height={30}
                          />
                          <div className="flex flex-col items-start justify-center">
                            <div
                              className={
                                "font-[500] text-[12px] " + poppinsfont
                              }
                            >
                              Firewall and
                            </div>
                            <div
                              className={
                                "font-[300] text-[10px] " + poppinsfont
                              }
                            >
                              DDos Protection
                            </div>
                          </div>
                        </div>
                        <div>
                          <span
                            className={
                              "font-[700] text-[40px] md:text-[48px] text-white absolute left-28 md:left-32 bottom-14 md:bottom-16 " +
                              montserratfont
                            }
                          >
                            <span className="text-[30px] font-[400]">रू. </span>
                            5,999
                            <span className="text-[16px] font-[400]">/mo</span>
                          </span>
                          <span
                            className={
                              "font-[500] text-[12px] md:text-[14px] text-[#30C296] absolute left-28 md:left-32 bottom-10 md:bottom-12 " +
                              poppinsfont
                            }
                          >
                            best value for the price available
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </>
  );
};

export default BestPlan;
