"use client";

import { MoveUpIcon } from "lucide-react";
import React from "react";
import { motion } from "framer-motion";
import { AnimatePresence } from "framer-motion";
import gsap from "gsap";
import { ScrollToPlugin } from "gsap/all";
import Image from "next/image";

const SendToTopOffer = () => {
  const [isVisible, setIsVisible] = React.useState(false);

  const handleScroll = () => {
    if (Math.round(window?.scrollY) > 300) {
      setIsVisible(true);
    } else {
      setIsVisible(false);
    }
  };

  React.useEffect(() => {
    gsap.registerPlugin(ScrollToPlugin);

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ x: 100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: 100, opacity: 0 }}
          transition={{ duration: 0.5 }}
          className={`text-black fixed bottom-[6.5rem] right-6 md:right-4 z-[9999999]`}
        >
          <div
            className="bg-transparent text-white w-[60px] md:w-[80px] h-[60px] md:h-[80px] rounded-[50%] flex items-center justify-center cursor-pointer hover:scale-105 transition-all ease-in-out duration-300 relative"
            // onClick={() => {
            //   window.scrollTo({
            //     top: 0,
            //     behavior: "smooth",
            //   });
            // }}
            onClick={() => gsap.to(window, { scrollTo: 0 })}
          >
            <Image
              src="/images/offer/bg.png"
              width={80}
              height={80}
              alt="send to top"
              className="rotating-img"
            />
            <Image
              src="/images/offer/icon.png"
              width={23}
              height={23}
              alt="send to top"
              className="absolute top-[50%] left-[50%] right-[auto] bottom-[auto] -translate-x-1/2 -translate-y-1/2"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SendToTopOffer;
