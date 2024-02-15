"use client";

import { MoveUpIcon } from "lucide-react";
import React from "react";
import { motion } from "framer-motion";
import { AnimatePresence } from "framer-motion";
import gsap from "gsap";
import { ScrollToPlugin } from "gsap/all";

const SendToTop = () => {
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
          className={`text-black fixed bottom-24 right-7 z-[9999999]`}
        >
          <div
            className="bg-black text-white w-[50px] h-[50px] rounded-[50%] flex items-center justify-center cursor-pointer hover:scale-105 transition-all ease-in-out duration-300"
            // onClick={() => {
            //   window.scrollTo({
            //     top: 0,
            //     behavior: "smooth",
            //   });
            // }}
            onClick={() => gsap.to(window, { scrollTo: 0 })}
          >
            <MoveUpIcon />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SendToTop;
