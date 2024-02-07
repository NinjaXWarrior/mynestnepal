"use client";

import React from "react";

export const NavbarMenuContexts = React.createContext();

const NavbarMenuContext = ({ children }) => {
  const [opened, setOpened] = React.useState(false);
  return (
    <NavbarMenuContexts.Provider value={{ opened, setOpened }}>
      {children}
    </NavbarMenuContexts.Provider>
  );
};

export default NavbarMenuContext;