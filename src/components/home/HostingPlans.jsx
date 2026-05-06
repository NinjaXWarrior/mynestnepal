"use client";

import EachPlans from "@/components/reusables/universal/EachPlans";
import { useEffect, useRef } from "react";
import { useState } from "react";
import { poppinsfont } from "@/components/font/poppins";
import Image from "next/image";
import whmcsData from "../../../data/whmcs.json";
import { useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { schoolbellFont } from "@/components/font/schoolbell";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { dmsansfont } from "../font/dmsans";

function Plans() {
  const searchParams = useSearchParams();
  // const refFrom = searchParams.get("offer");

  const refFrom = "none";

  const activeOffer = "nestnew81";

  const [billingCycle, setBillingCycle] = useState("triennially");

  const reference = useRef(null);

  const [updatedPrices, setUpdatedPrices] = useState({
    "cloud-thikka": {
      monthly: 0,
      annually: 0,
      triennially: 0,
    },
    "cloud-ramro": {
      monthly: 0,
      annually: 0,
      triennially: 0,
    },
    "cloud-babaal": {
      monthly: 0,
      annually: 0,
      triennially: 0,
    },
    "cloud-mazzako": {
      monthly: 0,
      annually: 0,
      triennially: 0,
    },
  });

  var settings = {
    dots: true,
    dotsClass: "custom-dots",
    infinite: false,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
    autoplay: false,
    autoplaySpeed: 5000,
    pauseOnHover: true,
    adaptiveHeight: true,
    arrows: false,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };

  const ref = useRef(null);

  const [pageCount, setPageCount] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const container = ref.current;
    if (!container) return;

    const updatePageCount = () => {
      const pages = Math.ceil(container.scrollWidth / container.clientWidth);
      setPageCount(pages);
    };

    const handleScroll = () => {
      if (!container) return;
      const index = Math.round(container.scrollLeft / container.clientWidth);
      setActiveIndex(index);
    };

    updatePageCount();
    container.addEventListener("scroll", handleScroll);
    window.addEventListener("resize", updatePageCount);

    return () => {
      container.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", updatePageCount);
    };
  }, []);

  const scrollToSlide = (index) => {
    if (ref.current) {
      const width = ref.current.clientWidth;
      ref.current.scrollTo({
        left: width * index,
        behavior: "smooth",
      });
    }
  };

  useMemo(() => {
    const getPrices = async () => {
      const data = whmcsData.products.product;

      data.map((item) => {
        if (item.slug === "cloud-thikka") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "cloud-thikka": {
              monthly: item.pricing.NPR.monthly,
              annually: item.pricing.NPR.annually,
              triennially: item.pricing.NPR.triennially,
            },
          }));
        } else if (item.slug === "cloud-ramro") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "cloud-ramro": {
              monthly: item.pricing.NPR.monthly,
              annually: item.pricing.NPR.annually,
              triennially: item.pricing.NPR.triennially,
            },
          }));
        } else if (item.slug === "cloud-babaal") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "cloud-babaal": {
              monthly: item.pricing.NPR.monthly,
              annually: item.pricing.NPR.annually,
              triennially: item.pricing.NPR.triennially,
            },
          }));
        } else if (item.slug === "cloud-mazzako") {
          setUpdatedPrices((prev) => ({
            ...prev,
            "cloud-mazzako": {
              monthly: item.pricing.NPR.monthly,
              annually: item.pricing.NPR.annually,
              triennially: item.pricing.NPR.triennially,
            },
          }));
        }
      });
    };
    getPrices();
  }, []);

  return (
    <>
      <section
        ref={reference}
        className="my-16 flex justify-between items-start"
      >
        <div className="container mx-auto">
          <div className="mx-auto flex flex-col gap-2 sm:gap-4 items-center">
            <h2
              className={
                "text-center font-[700] md:font-bold text-[22px] sm:text-4xl md:text-5xl sm:items-center mb-0 " +
                poppinsfont
              }
              id="plans"
            >
              Choose the Best{" "}
              <span className="bg-[#2267ee] text-transparent bg-clip-text">
                Cloud Hosting
              </span>{" "}
              Plan
            </h2>
            {/* bg-gradient-to-r from-[#1F43ED] to-[#4969FF] */}
            <h3
              className={
                "text-center text-[#424B57] font-normal text-sm sm:text-base md:text-lg max-w-[700px] md:mt-2 " +
                poppinsfont
              }
            >
              Plans crafted to meet every need – from startups to enterprises.
            </h3>
          </div>

          <div className="flex items-center justify-center w-full mt-12 pb-10 md:pb-0 relative">
            <div
              className={
                "flex bg-transparent border border-gray-300 rounded-[46px] px-1 py-1 font-[400] text-[13px] md:text-[14px] relative items-center justify-center " +
                poppinsfont
              }
            >
              <div
                className={
                  billingCycle === "annually"
                    ? "whitespace-nowrap py-2.5 px-4 md:px-10 rounded-[36px] bg-[#1D2A3B] text-white transition-all duration-300 ease-in-out cursor-pointer flex flex-col items-center justify-center gap-0.5 text-[14.5px] md:text-[18px] font-[500] md:font-[700]"
                    : "whitespace-nowrap py-2.5 px-4 md:px-10 rounded-[36px] hover:bg-gray-100/75 transition-all duration-300 ease-in-out cursor-pointer flex flex-col items-center justify-center gap-0.5 text-[14.5px] md:text-[18px] font-[500] md:font-[700]"
                }
                onClick={() => setBillingCycle("annually")}
              >
                Annually
                <span className="text-[14.5px] font-[300] hidden md:flex text-center">
                  A balanced choice for steady progress.
                </span>
              </div>
              <div
                className={
                  billingCycle === "triennially"
                    ? "whitespace-nowrap py-2.5 px-4 md:px-10 ms-[8px] rounded-[36px] bg-[#1D2A3B] text-white transition-all duration-300 ease-in-out cursor-pointer flex flex-col items-center justify-center gap-0.5 text-[14.5px] md:text-[18px] font-[500] md:font-[700]"
                    : "whitespace-nowrap py-2.5 px-4 md:px-10 ms-[8px] rounded-[36px] hover:bg-gray-100/75 transition-all duration-300 ease-in-out cursor-pointer flex flex-col items-center justify-center gap-0.5 text-[14.5px] md:text-[18px] font-[500] md:font-[700]"
                }
                onClick={() => setBillingCycle("triennially")}
              >
                Tri-Annually
                <span className="text-[14.5px] font-[300] hidden md:flex text-center">
                  Great for long-term value and growth
                </span>
              </div>
              <div>
                <div className="w-[100px] bg-[#1D4ED8] absolute md:-top-[26px] md:right-[24px] -top-[27px] right-[32px] h-[26px] md:hidden rounded-t-md" />
                <div className="absolute text-white md:-top-[23px] md:right-[45px] -top-[23px] right-[58px] font-[500] z-[1] md:hidden">
                  {refFrom && refFrom === activeOffer ? "80% off" : "70% off"}
                </div>

                {/* <Image
                  src="/images/optimized/other/arrow.png"
                  width={70}
                  height={40}
                  className="hidden lg:block absolute top-[10px] -right-[60px] lg:-right-[65px] h-[30px] lg:h-[40px] object-contain"
                  alt="70% off"
                />
                <div
                  className={
                    `hidden lg:block absolute top-0 -right-[140px] lg:-right-[175px] h-[40px] object-contain text-[#707070] lg:text-[18px] ` +
                    schoolbellFont
                  }
                >
                  Flat{" "}
                  {refFrom && refFrom === activeOffer ? "80% off" : "70% off"}{" "}
                  on <br /> Tri-annually Plan
                </div> */}
              </div>
            </div>
          </div>
          <div className="flex justify-center my-8 gap-4">
            {pageCount > 1 && (
              <div
                className="flex justify-center my-8 gap-4"
                role="tablist"
                aria-label="Hosting plan pages"
              >
                {Array.from({ length: pageCount }, (_, i) => (
                  <button
                    key={i}
                    onClick={() => scrollToSlide(i)}
                    aria-label={`Go to page ${i + 1}`}
                    aria-current={activeIndex === i ? "page" : undefined}
                    role="tab"
                    className={`h-2 rounded-full transition-all ${activeIndex === i ? "bg-black w-14" : "bg-black/25 w-8"
                      }`}
                  >
                    <span className="sr-only">
                      {activeIndex === i
                        ? `Current page, ${i + 1}`
                        : `Page ${i + 1}`}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <div
            onMouseOver={() => {
              const html = document.querySelector("html");
              html.style.overscrollBehaviorX = "none";

              const body = document.querySelector("body");
              body.style.overscrollBehaviorX = "none";

              if (window?.safari) {
                history.pushState(null, null, location.href);
                window.onpopstate = function () {
                  history.go(1);
                };
              }
            }}
            onMouseOut={() => {
              const html = document.querySelector("html");
              html.style.overscrollBehaviorX = "auto";

              const body = document.querySelector("body");
              body.style.overscrollBehaviorX = "auto";
            }}
          >
            <div
              className="w-full h-full flex mx-auto overflow-x-scroll"
              ref={ref}
              style={{ scrollbarWidth: "none" }}
            >
              <EachPlans
                height={"min-h-[1150px]"}
                border="border-[2px] border-[#e5e7eb]"
                productTitle="Cloud Thikka"
                productMoto="Empower Your Business with Cloud Thikka"
                offer={refFrom === activeOffer ? "active" : "inactive"}
                price={
                  billingCycle === "monthly"
                    ? updatedPrices["cloud-thikka"].monthly
                    : billingCycle === "annually"
                      ? updatedPrices["cloud-thikka"].annually
                      : updatedPrices["cloud-thikka"].triennially
                }
                billingCycle={billingCycle}
                buyLink={`https://myaccount.nestwebhost.com/index.php?rp=/store/cloud-hosting/cloud-thikka&billingcycle=${billingCycle === "monthly"
                    ? "monthly"
                    : billingCycle === "annually"
                      ? "annually"
                      : "triennially"
                  }${refFrom ? "&promocode=" + refFrom.toUpperCase() : ""}`}
                duration="mo"
                buttonName={"Buy Now"}
                savings={
                  billingCycle === "monthly"
                    ? refFrom === activeOffer
                      ? "with a 1-mo term (10% Savings)"
                      : "with a 1-mo term (No Savings)"
                    : billingCycle === "annually"
                      ? refFrom === activeOffer
                        ? "with a 1-yr term (60% Savings)"
                        : "with a 1-yr term (50% Savings)"
                      : refFrom === activeOffer
                        ? "with a 3-yr term (80% Savings)"
                        : "with a 3-yr term (70% Savings)"
                }
              >
                <>
                  {cloudThikka?.map((item, index) => (
                    <ul key={index} className="space-y-1 mt-4">
                      {item.divider ? (
                        <div className="min-h-[1px] w-full bg-gray-200"></div>
                      ) : (
                        <li className="flex items-center justify-start gap-1">
                          <Check size={18} color="#00A871" strokeWidth={2} />

                          <div
                            className={cn(item.bg, "text-sm", dmsansfont)}
                            dangerouslySetInnerHTML={{
                              __html: item.feature,
                            }}
                          ></div>
                        </li>
                      )}
                    </ul>
                  ))}
                </>
              </EachPlans>
              <EachPlans
                border="border-y-[2px] border-[#e5e7eb]"
                height={"min-h-[1150px]"}
                productTitle="Cloud Ramro"
                productMoto="Transform Your Branding with Cloud Ramro"
                offer={refFrom === activeOffer ? "active" : "inactive"}
                price={
                  billingCycle === "monthly"
                    ? updatedPrices["cloud-ramro"].monthly
                    : billingCycle === "annually"
                      ? updatedPrices["cloud-ramro"].annually
                      : updatedPrices["cloud-ramro"].triennially
                }
                billingCycle={billingCycle}
                buyLink={`https://myaccount.nestwebhost.com/index.php?rp=/store/cloud-hosting/cloud-ramro&billingcycle=${billingCycle === "monthly"
                    ? "monthly"
                    : billingCycle === "annually"
                      ? "annually"
                      : "triennially"
                  }${refFrom ? "&promocode=" + refFrom.toUpperCase() : ""}`}
                duration="mo"
                buttonName={"Buy Now"}
                savings={
                  billingCycle === "monthly"
                    ? refFrom === activeOffer
                      ? "with a 1-mo term (10% Savings)"
                      : "with a 1-mo term (No Savings)"
                    : billingCycle === "annually"
                      ? refFrom === activeOffer
                        ? "with a 1-yr term (60% Savings)"
                        : "with a 1-yr term (50% Savings)"
                      : refFrom === activeOffer
                        ? "with a 3-yr term (80% Savings)"
                        : "with a 3-yr term (70% Savings)"
                }
              >
                <>
                  {cloudRamro?.map((item, index) => (
                    <ul key={index} className="space-y-1 mt-4">
                      {item.divider ? (
                        <div className="min-h-[1px] w-full bg-gray-200"></div>
                      ) : (
                        <li className="flex items-center justify-start gap-1">
                          <Check size={18} color="#00A871" strokeWidth={2} />

                          <div
                            className={cn(item.bg, "text-sm", dmsansfont)}
                            dangerouslySetInnerHTML={{
                              __html: item.feature,
                            }}
                          ></div>
                        </li>
                      )}
                    </ul>
                  ))}
                </>
              </EachPlans>
              <EachPlans
                border="border-[2px] border-[#e5e7eb]"
                height={"min-h-[1150px]"}
                productTitle="Cloud Babaal"
                productMoto="Unleash Business Potential with Cloud Babaal"
                featured={true}
                offer={refFrom === activeOffer ? "active" : "inactive"}
                price={
                  billingCycle === "monthly"
                    ? updatedPrices["cloud-babaal"].monthly
                    : billingCycle === "annually"
                      ? updatedPrices["cloud-babaal"].annually
                      : updatedPrices["cloud-babaal"].triennially
                }
                billingCycle={billingCycle}
                buyLink={`https://myaccount.nestwebhost.com/index.php?rp=/store/cloud-hosting/cloud-babaal&billingcycle=${billingCycle === "monthly"
                    ? "monthly"
                    : billingCycle === "annually"
                      ? "annually"
                      : "triennially"
                  }${refFrom ? "&promocode=" + refFrom.toUpperCase() : ""}`}
                duration="mo"
                buttonName={"Buy Now"}
                savings={
                  billingCycle === "monthly"
                    ? refFrom === activeOffer
                      ? "with a 1-mo term (10% Savings)"
                      : "with a 1-mo term (No Savings)"
                    : billingCycle === "annually"
                      ? refFrom === activeOffer
                        ? "with a 1-yr term (60% Savings)"
                        : "with a 1-yr term (50% Savings)"
                      : refFrom === activeOffer
                        ? "with a 3-yr term (80% Savings)"
                        : "with a 3-yr term (70% Savings)"
                }
              >
                {cloudBabaal?.map((item, index) => (
                  <ul key={index} className="space-y-1 mt-4">
                    {item.divider ? (
                      <div className="min-h-[1px] w-full bg-gray-200"></div>
                    ) : (
                      <li className="flex items-center justify-start gap-1">
                        <Check size={18} color="#00A871" strokeWidth={2} />

                        <div
                          className={cn(item.bg, "text-sm", dmsansfont)}
                          dangerouslySetInnerHTML={{
                            __html: item.feature,
                          }}
                        ></div>
                      </li>
                    )}
                  </ul>
                ))}
              </EachPlans>
              <EachPlans
                height={"min-h-[1150px]"}
                border="border-y-[2px] border-r-[2px] border-[#e5e7eb]"
                productTitle="Cloud Mazzako"
                productMoto="Elevate Your Website with Cloud Mazzako"
                offer={refFrom === activeOffer ? "active" : "inactive"}
                price={
                  billingCycle === "monthly"
                    ? updatedPrices["cloud-mazzako"].monthly
                    : billingCycle === "annually"
                      ? updatedPrices["cloud-mazzako"].annually
                      : updatedPrices["cloud-mazzako"].triennially
                }
                billingCycle={billingCycle}
                buyLink={`https://myaccount.nestwebhost.com/index.php?rp=/store/cloud-hosting/cloud-mazzako&billingcycle=${billingCycle === "monthly"
                    ? "monthly"
                    : billingCycle === "annually"
                      ? "annually"
                      : "triennially"
                  }${refFrom ? "&promocode=" + refFrom.toUpperCase() : ""}`}
                duration="mo"
                buttonName={"Buy Now"}
                savings={
                  billingCycle === "monthly"
                    ? refFrom === activeOffer
                      ? "with a 1-mo term (10% Savings)"
                      : "with a 1-mo term (No Savings)"
                    : billingCycle === "annually"
                      ? refFrom === activeOffer
                        ? "with a 1-yr term (60% Savings)"
                        : "with a 1-yr term (50% Savings)"
                      : refFrom === activeOffer
                        ? "with a 3-yr term (80% Savings)"
                        : "with a 3-yr term (70% Savings)"
                }
              >
                {cloudMazzako?.map((item, index) => (
                  <ul key={index} className="space-y-1 mt-4">
                    {item.divider ? (
                      <div className="min-h-[1px] w-full bg-gray-200"></div>
                    ) : (
                      <li className="flex items-center justify-start gap-1">
                        <Check size={18} color="#00A871" strokeWidth={2} />

                        <div
                          className={cn(item.bg, "text-sm", dmsansfont)}
                          dangerouslySetInnerHTML={{
                            __html: item.feature,
                          }}
                        ></div>
                      </li>
                    )}
                  </ul>
                ))}
              </EachPlans>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Plans;

const cloudRamro = [
  {
    feature: "<b>5</b> Website",
    bg: "",
  },
  {
    feature: "<b>Unlimited</b> nvme-SSD Storage",
    bg: "",
  },
  {
    feature: "<b>Unlimited</b> Bandwidth",
    bg: "",
  },
  {
    feature: "<b>Daily Backups</b>",
    bg: "",
  },
  {
    feature: "<b>30</b> MySQL Databases",
    bg: "",
  },
  {
    feature: "<b>Unlimited Free</b> SSL",
    bg: "",
  },
  {
    feature: "<b>50</b> E-mail Accounts",
    bg: "",
  },
  {
    feature: "<b>cPanel + 1 Click Installer</b>",
    bg: "",
  },
  {
    feature: "<b>Managed WordPress</b>",
    bg: "",
  },
  {
    feature: "<b>Multiple PHP Versions</b>",
    bg: "",
  },
  {
    feature: "<b>PHP, NodeJS & Python</b> Support",
    bg: "",
  },
  {
    feature: "<b>Free</b> Website Migration",
    bg: "",
  },
  {
    feature: "<b>24/7</b> Support",
    bg: "",
  },
  {
    feature: "<b>Single</b> Data Centers",
    bg: "",
  },
  {
    feature: "<b>99.99%</b> Uptime Guarantee",
    bg: "",
  },
  {
    divider: true,
  },
  {
    feature: "<b>2GB LVE RAM</b>",
    bg: "bg-[#BBFFAA]",
  },
  {
    feature: "<b>SSH Access</b>",
    bg: "bg-[#BBFFAA]",
  },
];
const cloudThikka = [
  {
    feature: "<b>1</b> Website",
    bg: "",
  },
  {
    feature: "<b>5GB</b> nvme-SSD Storage",
    bg: "",
  },
  {
    feature: "<b>Unlimited</b> Bandwidth",
    bg: "",
  },
  {
    feature: "<b>Weekly Backups</b>",
    bg: "",
  },
  {
    feature: "<b>10</b> MySQL Databases",
    bg: "",
  },
  {
    feature: "<b>Free</b> SSL",
    bg: "",
  },
  {
    feature: "<b>10</b> E-mail Accounts",
    bg: "",
  },
  {
    feature: "<b>cPanel + 1 Click Installer</b>",
    bg: "",
  },
  {
    feature: "<b>Managed WordPress</b>",
    bg: "",
  },
  {
    feature: "<b>Multiple PHP Versions</b>",
    bg: "",
  },
  {
    feature: "<b>PHP, NodeJS & Python</b> Support",
    bg: "",
  },
  {
    feature: "<b>Free</b> Website Migration",
    bg: "",
  },
  {
    feature: "<b>24/7</b> Support",
    bg: "",
  },
  {
    feature: "<b>Single</b> Data Centers",
    bg: "",
  },
  {
    feature: "<b>99.99%</b> Uptime Guarantee",
    bg: "",
  },
  {
    divider: true,
  },
  {
    feature: "<b>2GB LVE RAM</b>",
    bg: "bg-[#BBFFAA]",
  },
];
const cloudBabaal = [
  {
    feature: "<b>Unlimited</b> Website",
    bg: "",
  },
  {
    feature: "<b>Unlimited</b> nvme-SSD Storage",
    bg: "",
  },
  {
    feature: "<b>Unlimited</b> Bandwidth",
    bg: "",
  },
  {
    feature: "<b>Daily Backups</b>",
    bg: "",
  },
  {
    feature: "<b>Unlimited</b> MySQL Databases",
    bg: "",
  },
  {
    feature: "<b>Unlimited Free</b> SSL",
    bg: "",
  },
  {
    feature: "<b>Unlimited</b> E-mail Accounts",
    bg: "",
  },
  {
    feature: "<b>cPanel + 1 Click Installer</b>",
    bg: "",
  },

  {
    feature: "<b>Managed WordPress</b>",
    bg: "",
  },
  {
    feature: "<b>Multiple PHP Versions</b>",
    bg: "",
  },
  {
    feature: "<b>PHP, NodeJS & Python</b> Support",
    bg: "",
  },
  {
    feature: "<b>Free</b> Website Migration",
    bg: "",
  },
  {
    feature: "<b>24/7</b> Support",
    bg: "",
  },
  {
    feature: "<b>Multiple</b> Data Centers",
    bg: "",
  },
  {
    feature: "<b>99.99%</b> Uptime Guarantee",
    bg: "",
  },

  {
    divider: true,
  },
  {
    feature: "<b>2GB LVE RAM</b>",
    bg: "bg-[#BBFFAA]",
  },
  {
    feature: "<b>Free .COM/.NET/.ORG Domain</b>",
    bg: "bg-[#BBFFAA]",
  },
  {
    feature: "<b>Anycast Nameservers</b>",
    bg: "bg-[#BBFFAA]",
  },
  {
    feature: "<b>SSH Access</b>",
    bg: "bg-[#BBFFAA]",
  },
];
const cloudMazzako = [
  {
    feature: "<b>Unlimited</b> Website",
    bg: "",
  },
  {
    feature: "<b>Unlimited</b> nvme-SSD Storage",
    bg: "",
  },
  {
    feature: "<b>Unlimited</b> Bandwidth",
    bg: "",
  },
  {
    feature: "<b>Daily Backups</b>",
    bg: "",
  },
  {
    feature: "<b>Unlimited</b> MySQL Databases",
    bg: "",
  },
  {
    feature: "<b>Unlimited Free</b> SSL",
    bg: "",
  },
  {
    feature: "<b>Unlimited</b> E-mail Accounts",
    bg: "",
  },
  {
    feature: "<b>cPanel + 1 Click Installer</b>",
    bg: "",
  },

  {
    feature: "<b>Managed WordPress</b>",
    bg: "",
  },
  {
    feature: "<b>Multiple PHP Versions</b>",
    bg: "",
  },
  {
    feature: "<b>PHP, NodeJS & Python</b> Support",
    bg: "",
  },
  {
    feature: "<b>Free</b> Website Migration",
    bg: "",
  },
  {
    feature: "<b>24/7</b> Support",
    bg: "",
  },
  {
    feature: "<b>Multiple</b> Data Centers",
    bg: "",
  },
  {
    feature: "<b>99.99%</b> Uptime Guarantee",
    bg: "",
  },

  {
    divider: true,
  },
  {
    feature: "<b>4GB LVE RAM</b>",
    bg: "bg-[#BBFFAA]",
  },
  {
    feature: "<b>Free .COM/.NET/.ORG Domain</b>",
    bg: "bg-[#BBFFAA]",
  },
  {
    feature: "<b>Anycast Nameservers</b>",
    bg: "bg-[#BBFFAA]",
  },
  {
    feature: "<b>SSH Access</b>",
    bg: "bg-[#BBFFAA]",
  },
  {
    feature: "<b>1 Free Google Workspace Account</b>",
    bg: "bg-[#BBFFAA]",
  },
];