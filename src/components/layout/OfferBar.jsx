"use client";

import React, { useRef, useEffect, useContext } from "react";
import { OfferContexts } from "@/context/OfferContext";
import Notice from "../reusables/Notice";

const OfferBar = () => {
  const [remainingTime, setRemainingTime] = React.useState(0);
  const { offerVisible, setOfferVisible } = useContext(OfferContexts);

  const timerRef = useRef(null);
  const useEffectRef = useRef(false);

  useEffect(() => {
    const endDate = new Date("Sat Apr 13 2024 23:59:59 GMT+0545 (Nepal Time)");
    const now = new Date();

    const timeLeft = endDate.getTime() - now.getTime();
    if (timeLeft < 0) return;

    setOfferVisible("hidden");
    setRemainingTime(Math.trunc(timeLeft / 1000));

    if (useEffectRef.current != true) {
      useEffectRef.current = true;

      timerRef.current = setInterval(() => {
        setRemainingTime((prevCounter) => {
          if (prevCounter <= 0) {
            clearInterval(timerRef.current);
            setOfferVisible("hidden");
            return 0;
          }
          return prevCounter - 1;
        });
      }, 1000);
    }
  }, []);

  const days = Math.floor(remainingTime / 86400);
  const hours = Math.floor((remainingTime % 86400) / 3600);
  const minutes = Math.floor((remainingTime % 3600) / 60);
  const seconds = remainingTime % 60;

  return (
    <div
      id="offer-bar"
      className={`w-full ${offerVisible} transition-all ease-in-out duration-500 offer-bar`}
    >

      <Notice/>
    </div>
  );
};

export default OfferBar;