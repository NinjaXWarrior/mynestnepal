"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import React, { useState, useEffect, useRef } from "react";
import { useInView } from "framer-motion";
// import { ReactLenis } from "@studio-freight/react-lenis";

import { poppinsfont } from "@/components/font/poppins";

const AWSFeatures = () => {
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
        //   console.log(lenisRef.current.lenis.options.lerp);
        //   lenisRef.current = {
        //     ...lenisRef.current,
        //     lenis: { options: { lerp: 0 } },
        //   };
        //   console.log(lenisRef.current.lenis.options.lerp);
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

    const scrollEvent = (e) => {
      ScrollTrigger.refresh();
    };
    window.addEventListener("scroll", scrollEvent);

    return () => {
      window.removeEventListener("scroll", scrollEvent);
    };
  }, []);

  return (
    <div className="aws-features-wrapper hidden lg:block bg-white">
      <div className="container my-32">
        <div className="aws-features-heading">
          <div
            className={
              "font-[500] text-[#393939] text-[36px] leading-[54px] bg-white z-[99] pt-[7rem] pb-[4rem] " +
              poppinsfont
            }
          >
            Elevate your enterprise with scalable, enterprise-grade AWS managed
            services designed for sustained growth.
          </div>
        </div>
        <div className="flex aws-features">
          <div className="aws-status-container h-[75vh] justify-center w-1/2">
            <div className="h-[75vh] flex flex-col items-center justify-center gap-[4rem] pt-[24rem]">
              <div
                className={
                  inView.op1
                    ? "flex items-center justify-start gap-3 w-full text-[#F68536] font-[600] text-[20px] " +
                      poppinsfont
                    : "flex items-center justify-start gap-3 w-full text-[#707070] font-[500] text-[20px] " +
                      poppinsfont
                }
              >
                <div
                  className={
                    inView.op1
                      ? "w-[13px] h-[13px] bg-[#F68536] rounded-[50%]"
                      : "w-[13px] h-[13px] bg-[#E3E3E3] rounded-[50%]"
                  }
                ></div>
                Innovative AWS Solutions
              </div>
              <div
                className={
                  inView.op2
                    ? "flex items-center justify-start gap-3 w-full text-[#F68536] font-[600] text-[20px] " +
                      poppinsfont
                    : "flex items-center justify-start gap-3 w-full text-[#707070] font-[500] text-[20px] " +
                      poppinsfont
                }
              >
                <div
                  className={
                    inView.op2
                      ? "w-[13px] h-[13px] bg-[#F68536] rounded-[50%]"
                      : "w-[13px] h-[13px] bg-[#E3E3E3] rounded-[50%]"
                  }
                ></div>
                Expert AWS-Certified Professionals
              </div>
              <div
                className={
                  inView.op3
                    ? "flex items-center justify-start gap-3 w-full text-[#F68536] font-[600] text-[20px] " +
                      poppinsfont
                    : "flex items-center justify-start gap-3 w-full text-[#707070] font-[500] text-[20px] " +
                      poppinsfont
                }
              >
                <div
                  className={
                    inView.op3
                      ? "w-[13px] h-[13px] bg-[#F68536] rounded-[50%]"
                      : "w-[13px] h-[13px] bg-[#E3E3E3] rounded-[50%]"
                  }
                ></div>
                Scalability and Efficiency
              </div>
              <div
                className={
                  inView.op4
                    ? "flex items-center justify-start gap-3 w-full text-[#F68536] font-[600] text-[20px] " +
                      poppinsfont
                    : "flex items-center justify-start gap-3 w-full text-[#707070] font-[500] text-[20px] " +
                      poppinsfont
                }
              >
                <div
                  className={
                    inView.op4
                      ? "w-[13px] h-[13px] bg-[#F68536] rounded-[50%]"
                      : "w-[13px] h-[13px] bg-[#E3E3E3] rounded-[50%]"
                  }
                ></div>
                Strategic Collaboration with AWS
              </div>
              <div
                className={
                  inView.op5
                    ? "flex items-center justify-start gap-3 w-full text-[#F68536] font-[600] text-[20px] " +
                      poppinsfont
                    : "flex items-center justify-start gap-3 w-full text-[#707070] font-[500] text-[20px] " +
                      poppinsfont
                }
              >
                <div
                  className={
                    inView.op5
                      ? "w-[13px] h-[13px] bg-[#F68536] rounded-[50%]"
                      : "w-[13px] h-[13px] bg-[#E3E3E3] rounded-[50%]"
                  }
                ></div>
                Client-Centric Approach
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
                    Innovative AWS Solutions for Your Business{" "}
                  </div>
                  <div
                    className={
                      "font-[400] text-[#393939] text-[20px] leading-[30px] mt-8 " +
                      poppinsfont
                    }
                  >
                    Discover unique AWS solutions tailored to your business
                    needs. Our innovation-driven approach ensures you stay ahead
                    in a rapidly evolving digital landscape.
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
                    Expert AWS-Certified Professionals at Your Service
                  </div>
                  <div
                    className={
                      "font-[400] text-[#393939] text-[20px] leading-[30px] mt-8 " +
                      poppinsfont
                    }
                  >
                    Trust our team of AWS-certified experts to deliver
                    excellence in every aspect of cloud service. Benefit from
                    unmatched expertise to drive your business forward.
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
                    Tailored Solutions for Scalability and Efficiency
                  </div>
                  <div
                    className={
                      "font-[400] text-[#393939] text-[20px] leading-[30px] mt-8 " +
                      poppinsfont
                    }
                  >
                    Our services are not one-size-fits-all. We tailor solutions
                    to fuel your business's scalability, ensuring efficiency
                    without compromise.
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
                    Strategic Collaboration with AWS
                  </div>
                  <div
                    className={
                      "font-[400] text-[#393939] text-[20px] leading-[30px] mt-8 " +
                      poppinsfont
                    }
                  >
                    Gain exclusive benefits through our strategic collaboration
                    with AWS. Enjoy a competitive edge with insights and
                    solutions that drive your success.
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
                    Client-Centric Approach for Mutual Success
                  </div>
                  <div
                    className={
                      "font-[400] text-[#393939] text-[20px] leading-[30px] mt-8 " +
                      poppinsfont
                    }
                  >
                    Your success is our priority. Our client-centric approach
                    aligns our services with your business goals, driving mutual
                    success.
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
                    Innovative AWS Solutions for Your Business{" "}
                  </div>
                  <div
                    className={
                      "font-[400] text-[#393939] text-[20px] leading-[30px] mt-8 " +
                      poppinsfont
                    }
                  >
                    Discover unique AWS solutions tailored to your business
                    needs. Our innovation-driven approach ensures you stay ahead
                    in a rapidly evolving digital landscape.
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
                    Expert AWS-Certified Professionals at Your Service
                  </div>
                  <div
                    className={
                      "font-[400] text-[#393939] text-[20px] leading-[30px] mt-8 " +
                      poppinsfont
                    }
                  >
                    Trust our team of AWS-certified experts to deliver
                    excellence in every aspect of cloud service. Benefit from
                    unmatched expertise to drive your business forward.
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
                    Tailored Solutions for Scalability and Efficiency
                  </div>
                  <div
                    className={
                      "font-[400] text-[#393939] text-[20px] leading-[30px] mt-8 " +
                      poppinsfont
                    }
                  >
                    Our services are not one-size-fits-all. We tailor solutions
                    to fuel your business's scalability, ensuring efficiency
                    without compromise.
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
                    Strategic Collaboration with AWS
                  </div>
                  <div
                    className={
                      "font-[400] text-[#393939] text-[20px] leading-[30px] mt-8 " +
                      poppinsfont
                    }
                  >
                    Gain exclusive benefits through our strategic collaboration
                    with AWS. Enjoy a competitive edge with insights and
                    solutions that drive your success.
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
                    Client-Centric Approach for Mutual Success
                  </div>
                  <div
                    className={
                      "font-[400] text-[#393939] text-[20px] leading-[30px] mt-8 " +
                      poppinsfont
                    }
                  >
                    Your success is our priority. Our client-centric approach
                    aligns our services with your business goals, driving mutual
                    success.
                  </div>
                </div>
              </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default AWSFeatures;
