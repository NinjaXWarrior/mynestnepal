import Footer from "@/components/layout/footer";
import HeaderReverse from "@/components/layout/headerReverse/HeaderReverse";
import React from "react";

const Layout = ({ children }) => {
  return (
    <div>
      <HeaderReverse />
      {children}
      <Footer />
    </div>
  );
};

export default Layout;
