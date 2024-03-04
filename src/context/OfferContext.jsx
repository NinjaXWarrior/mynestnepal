"use client";

import React from "react";
import { useEffect } from "react";

export const OfferContexts = React.createContext();

const OfferContext = ({ children }) => {
  const [offerVisible, setOfferVisible] = React.useState("hidden");
  const [offerBarHeight, setOfferBarHeight] = React.useState(0);

  useEffect(() => {
    if (offerVisible === "block") {
      const element = document.getElementById("offer-bar");
      setOfferBarHeight(element?.clientHeight);
    } else {
      setOfferBarHeight(0);
    }
  }, [offerVisible]);

  return (
    <OfferContexts.Provider
      value={{
        offerVisible,
        setOfferVisible,
        offerBarHeight,
        setOfferBarHeight,
      }}
    >
      {children}
    </OfferContexts.Provider>
  );
};

export default OfferContext;
