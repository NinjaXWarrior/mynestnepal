"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import React, { useState, useEffect, useRef } from "react";
import { useInView } from "framer-motion";
// import { ReactLenis } from "@studio-freight/react-lenis";

import { poppinsfont } from "@/components/font/poppins";

const GCPFeatures = () => {
  // const lenisRef = useRef(null);

  const useEffectTriggered = React.useRef(false);

  const op1 = useRef(null);
  const op2 = useRef(null);
  const op3 = useRef(null);
  const op4 = useRef(null);
  const op5 = useRef(null);

  const inView1 = useInView(op1);
  const inView2 = useInView(op2);
  const inView3 = useInView(op3);
  const inView4 = useInView(op4);
  const inView5 = useInView(op5);

  const [inView, setInView] = useState({
    op1: false,
    op2: false,
    op3: false,
    op4: false,
    p5: false,
  });

  useEffect(() => {
    if (inView1) {
      setInView({ op1: true, op2: false, op3: false, op4: false, op5: false });
    } else if (inView2) {
      setInView({ op1: false, op2: true, op3: false, op4: false, op5: false });
    } else if (inView3) {
      setInView({ op1: false, op2: false, op3: true, op4: false, op5: false });
    } else if (inView4) {
      setInView({ op1: false, op2: false, op3: false, op4: true, op5: false });
    } else if (inView5) {
      setInView({ op1: false, op2: false, op3: false, op4: false, op5: true });
    }
  }, [inView1, inView2, inView3, inView4, inView5]);

  useEffect(() => {
    if (document && !useEffectTriggered.current) {
      gsap.registerPlugin(ScrollTrigger);

      ScrollTrigger.create({
        trigger: ".aws-features",
        start: "top top",
        end: "bottom bottom",
        pin: ".aws-status-container",
        pinSpacing: false,
        markers: false,
      });

      ScrollTrigger.create({
        trigger: ".aws-features-wrapper",
        start: "top top",
        end: "bottom bottom",
        pin: ".aws-features-heading",
        pinSpacing: false,
        markers: false,
        // onEnter: () => {
        //   lenisRef.current = {
        //     ...lenisRef.current,
        //     lenis: { options: { lerp: 0 } },
        //   };
        // },
        // onLeave: () => {
        //   lenisRef.current = {
        //     ...lenisRef.current,
        //     lenis: { options: { lerp: 1 } },
        //   };
        // },
      });

      useEffectTriggered.current = true;
    }

    const scrollEvent = (e) => ScrollTrigger.refresh();
    window.addEventListener("scroll", scrollEvent);

    return () => {
      window.removeEventListener("scroll", scrollEvent);
    };
  }, []);

  return (
    <div
      id="aws-features-wrapper"
      className="aws-features-wrapper hidden lg:block bg-white"
    >
      <div className="container my-32">
        <div className="aws-features-heading">
          <div
            className={
              "font-[500] text-[#393939] text-[36px] leading-[54px] bg-white z-[99] pt-[7rem] pb-[4rem] " +
              poppinsfont
            }
          >
            Unleash Innovation and Efficiency of Google Cloud Console For your
            Business Growth
          </div>
        </div>
        <div className="flex aws-features">
          <div className="aws-status-container h-[75vh] justify-center w-1/2">
            <div className="h-[75vh] flex flex-col items-center justify-center gap-[4rem] pt-[24rem]">
              <div
                className={
                  inView.op1
                    ? "flex items-center justify-start gap-3 w-full text-[#1A73E8] font-[600] text-[20px] " +
                      poppinsfont
                    : "flex items-center justify-start gap-3 w-full text-[#707070] font-[500] text-[20px] " +
                      poppinsfont
                }
              >
                <div
                  className={
                    inView.op1
                      ? "w-[13px] h-[13px] bg-[#1A73E8] rounded-[50%]"
                      : "w-[13px] h-[13px] bg-[#E3E3E3] rounded-[50%]"
                  }
                ></div>
                AI and Machine Learning
              </div>
              <div
                className={
                  inView.op2
                    ? "flex items-center justify-start gap-3 w-full text-[#1A73E8] font-[600] text-[20px] " +
                      poppinsfont
                    : "flex items-center justify-start gap-3 w-full text-[#707070] font-[500] text-[20px] " +
                      poppinsfont
                }
              >
                <div
                  className={
                    inView.op2
                      ? "w-[13px] h-[13px] bg-[#1A73E8] rounded-[50%]"
                      : "w-[13px] h-[13px] bg-[#E3E3E3] rounded-[50%]"
                  }
                ></div>
                Strategic Analytics
              </div>
              <div
                className={
                  inView.op3
                    ? "flex items-center justify-start gap-3 w-full text-[#1A73E8] font-[600] text-[20px] " +
                      poppinsfont
                    : "flex items-center justify-start gap-3 w-full text-[#707070] font-[500] text-[20px] " +
                      poppinsfont
                }
              >
                <div
                  className={
                    inView.op3
                      ? "w-[13px] h-[13px] bg-[#1A73E8] rounded-[50%]"
                      : "w-[13px] h-[13px] bg-[#E3E3E3] rounded-[50%]"
                  }
                ></div>
                Optimized Costs
              </div>
              <div
                className={
                  inView.op4
                    ? "flex items-center justify-start gap-3 w-full text-[#1A73E8] font-[600] text-[20px] " +
                      poppinsfont
                    : "flex items-center justify-start gap-3 w-full text-[#707070] font-[500] text-[20px] " +
                      poppinsfont
                }
              >
                <div
                  className={
                    inView.op4
                      ? "w-[13px] h-[13px] bg-[#1A73E8] rounded-[50%]"
                      : "w-[13px] h-[13px] bg-[#E3E3E3] rounded-[50%]"
                  }
                ></div>
                Business Resilience
              </div>
              <div
                className={
                  inView.op5
                    ? "flex items-center justify-start gap-3 w-full text-[#1A73E8] font-[600] text-[20px] " +
                      poppinsfont
                    : "flex items-center justify-start gap-3 w-full text-[#707070] font-[500] text-[20px] " +
                      poppinsfont
                }
              >
                <div
                  className={
                    inView.op5
                      ? "w-[13px] h-[13px] bg-[#1A73E8] rounded-[50%]"
                      : "w-[13px] h-[13px] bg-[#E3E3E3] rounded-[50%]"
                  }
                ></div>
                Robust Data Protection
              </div>
            </div>
          </div>
          {/* <ReactLenis
            root
            ref={lenisRef}
            options={{
              lerp: 1,
            }}
          >
            <div className="w-1/2 right-0 pt-[16rem]">
              <div className="h-[75vh] flex items-center justify-center">
                <div ref={op1}>
                  <div
                    className={
                      "font-[500] text-[#393939] text-[36px] leading-[54px] " +
                      poppinsfont
                    }
                  >
                    Innovation Accelerated with AI and Machine Learning
                  </div>
                  <div
                    className={
                      "font-[400] text-[#393939] text-[20px] leading-[30px] mt-8 " +
                      poppinsfont
                    }
                  >
                    Stay ahead of the competition by integrating machine
                    learning and AI into business processes, unlocking
                    innovation and efficiency.
                  </div>
                </div>
              </div>
              <div className="h-[75vh] flex items-center justify-center">
                <div ref={op2}>
                  <div
                    className={
                      "font-[500] text-[#393939] text-[36px] leading-[54px] " +
                      poppinsfont
                    }
                  >
                    Strategic Analytics for Informed Startup Decisions
                  </div>
                  <div
                    className={
                      "font-[400] text-[#393939] text-[20px] leading-[30px] mt-8 " +
                      poppinsfont
                    }
                  >
                    Gain actionable insights with powerful analytics tools,
                    empowering startups with data-driven decisions for strategic
                    business moves.
                  </div>
                </div>
              </div>
              <div className="h-[75vh] flex items-center justify-center">
                <div ref={op3}>
                  <div
                    className={
                      "font-[500] text-[#393939] text-[36px] leading-[54px] " +
                      poppinsfont
                    }
                  >
                    Optimized Costs for Startup Budgets and Enterprise
                    Scalability
                  </div>
                  <div
                    className={
                      "font-[400] text-[#393939] text-[20px] leading-[30px] mt-8 " +
                      poppinsfont
                    }
                  >
                    Maximize budget efficiency with proven strategies for
                    optimizing cloud resources, ensuring cost-effectiveness for
                    startups and scalability for enterprises.
                  </div>
                </div>
              </div>
              <div className="h-[75vh] flex items-center justify-center">
                <div ref={op4}>
                  <div
                    className={
                      "font-[500] text-[#393939] text-[36px] leading-[54px] " +
                      poppinsfont
                    }
                  >
                    Transparent Processes and Proactive Support for Business
                    Resilience
                  </div>
                  <div
                    className={
                      "font-[400] text-[#393939] text-[20px] leading-[30px] mt-8 " +
                      poppinsfont
                    }
                  >
                    Benefit from open communication, collaborative processes,
                    and proactive support services, ensuring resilience and
                    agility in your business operations.
                  </div>
                </div>
              </div>
              <div className="h-[75vh] flex items-center justify-center">
                <div ref={op5}>
                  <div
                    className={
                      "font-[500] text-[#393939] text-[36px] leading-[54px] " +
                      poppinsfont
                    }
                  >
                    Enterprise-Grade Security for Robust Data Protection
                  </div>
                  <div
                    className={
                      "font-[400] text-[#393939] text-[20px] leading-[30px] mt-8 " +
                      poppinsfont
                    }
                  >
                    Ensure the highest level of data protection with robust
                    security measures, meeting compliance standards crucial for
                    enterprise operations.
                  </div>
                </div>
              </div>
            </div>
          </ReactLenis> */}
          <div className="w-1/2 right-0 pt-[16rem]">
            <div className="h-[75vh] flex items-center justify-center">
              <div ref={op1}>
                <div
                  className={
                    "font-[500] text-[#393939] text-[36px] leading-[54px] " +
                    poppinsfont
                  }
                >
                  Innovation Accelerated with AI and Machine Learning
                </div>
                <div
                  className={
                    "font-[400] text-[#393939] text-[20px] leading-[30px] mt-8 " +
                    poppinsfont
                  }
                >
                  Stay ahead of the competition by integrating machine learning
                  and AI into business processes, unlocking innovation and
                  efficiency.
                </div>
              </div>
            </div>
            <div className="h-[75vh] flex items-center justify-center">
              <div ref={op2}>
                <div
                  className={
                    "font-[500] text-[#393939] text-[36px] leading-[54px] " +
                    poppinsfont
                  }
                >
                  Strategic Analytics for Informed Startup Decisions
                </div>
                <div
                  className={
                    "font-[400] text-[#393939] text-[20px] leading-[30px] mt-8 " +
                    poppinsfont
                  }
                >
                  Gain actionable insights with powerful analytics tools,
                  empowering startups with data-driven decisions for strategic
                  business moves.
                </div>
              </div>
            </div>
            <div className="h-[75vh] flex items-center justify-center">
              <div ref={op3}>
                <div
                  className={
                    "font-[500] text-[#393939] text-[36px] leading-[54px] " +
                    poppinsfont
                  }
                >
                  Optimized Costs for Startup Budgets and Enterprise Scalability
                </div>
                <div
                  className={
                    "font-[400] text-[#393939] text-[20px] leading-[30px] mt-8 " +
                    poppinsfont
                  }
                >
                  Maximize budget efficiency with proven strategies for
                  optimizing cloud resources, ensuring cost-effectiveness for
                  startups and scalability for enterprises.
                </div>
              </div>
            </div>
            <div className="h-[75vh] flex items-center justify-center">
              <div ref={op4}>
                <div
                  className={
                    "font-[500] text-[#393939] text-[36px] leading-[54px] " +
                    poppinsfont
                  }
                >
                  Transparent Processes and Proactive Support for Business
                  Resilience
                </div>
                <div
                  className={
                    "font-[400] text-[#393939] text-[20px] leading-[30px] mt-8 " +
                    poppinsfont
                  }
                >
                  Benefit from open communication, collaborative processes, and
                  proactive support services, ensuring resilience and agility in
                  your business operations.
                </div>
              </div>
            </div>
            <div className="h-[75vh] flex items-center justify-center">
              <div ref={op5}>
                <div
                  className={
                    "font-[500] text-[#393939] text-[36px] leading-[54px] " +
                    poppinsfont
                  }
                >
                  Enterprise-Grade Security for Robust Data Protection
                </div>
                <div
                  className={
                    "font-[400] text-[#393939] text-[20px] leading-[30px] mt-8 " +
                    poppinsfont
                  }
                >
                  Ensure the highest level of data protection with robust
                  security measures, meeting compliance standards crucial for
                  enterprise operations.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GCPFeatures;
