
import Header from "@/components/layout/header/Header";
import TopHeader from "@/components/TopHeader";

const Layout = ({ children }) => {
  return (
    <div>
      
      <TopHeader />
      <Header />
      {children}
      
    </div>
  );
};

export default Layout;
