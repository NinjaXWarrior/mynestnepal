import Header from "@/components/layout/header/Header";
import HeaderReverse from "@/components/layout/headerReverse/HeaderReverse";
import React from "react";

const Layout = ({ children }) => {
  return (
    <div>
      <HeaderReverse />
      {children}
    </div>
  );
};

export default Layout;
