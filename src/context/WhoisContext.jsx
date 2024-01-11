"use client";

import React from "react";

export const WhoisContexts = React.createContext();

const WhoisContext = ({ children }) => {
  const [whois, setWhois] = React.useState(null);
  return (
    <WhoisContexts.Provider value={{ whois, setWhois }}>
      {children}
    </WhoisContexts.Provider>
  );
};

export default WhoisContext;
