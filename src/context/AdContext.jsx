"use client";

import React from "react";

export const AdContexts = React.createContext();

const AdContext = ({ children }) => {
  const [opened, setOpened] = React.useState({
    business_modal: false,
  });
  return (
    <AdContexts.Provider value={{ opened, setOpened }}>
      {children}
    </AdContexts.Provider>
  );
};

export default AdContext;
