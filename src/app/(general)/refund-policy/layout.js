import Footer from "@/components/layout/footer";
import Header from "@/components/layout/header/Header";
// import HeaderReverse from "@/components/layout/headerReverse/HeaderReverse";
import React from "react";

const Layout = ({ children }) => {
  return (
    <div>
      {/* <HeaderReverse /> */}
      <Header />
      {children}
      <Footer />
    </div>
  );
};

export default Layout;
