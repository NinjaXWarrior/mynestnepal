"use client";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
const page = () => {
  const router = useRouter();
  useEffect(() => {
    const handleRouteChange = () => {
      router.push("/");
    };

    handleRouteChange();
  }, []);

  return (
    <>
      {/* <Header />
      <Hero />
      <WhoNepaliComments />
      <WhyPartner />
      <Benefits />
      <CustomizedSolution />
      <Workspace />
      <Testimonials />
      <Explore />
      <FAQS />
      <Footer /> */}
    </>
  );
};

export default page;
