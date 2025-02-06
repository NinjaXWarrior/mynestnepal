import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import LeftRight from "@/components/reusables/universal/LeftRight";
import RightLeft from "@/components/reusables/universal/RightLeft";

function optimize() {
  return (
    <div className="mt-8">
      <div className="my-16">
        {/* <div className=" flex justify-center">
          <h2
            className={
              "px-3 py-1 text-[#1818B3] border border-[#1818B3]  text-sm " +
              poppinsfont
            }
          >
            Navigating The Perks
          </h2>
        </div> */}
{/* 
        <h1
          className={
            "font-montserrat font-bold text-4xl py-4 text-center  " +
            montserratfont
          }
        >
          <span className="text-[#1818B3]">Adobe</span> Product with Nest Nepal
        </h1> */}
        {/* <p
          className={
            "font-poppins text-sm text-center text-[#393939] max-w-[905px] mx-auto tracking-wider " +
            poppinsfont
          }
        >
          Simplify your workflow: Connect Adobe with Nest Nepal’s services to
          make teamwork smoother and boost productivity.
        </p> */}
      </div>
      <LeftRight
        title="Comprehensive Hosting Solutions for Businesses"
        image="/images/business/leftright.svg"
        alt="Optimized Hosting"
        des="Nest Nepal offers Business Hosting to deliver robust, feature-rich solutions for businesses. This package includes unlimited NVMe SSD storage, free SSL, and business email accounts. It’s the perfect choice for startups and enterprises, offering seamless growth and scalability."
        buttonName="See Plans & Pricing"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        subtitle="Optimized Hosting"
        points={[
          {
            point:
              "Unlimited NVMe SSD storage and bandwidth keep your website running smoothly.",
          },
          {
            point:
              " Free SSL and professional email accounts ensure security and reliability.",
          },
          {
            point:
              "Flexible scaling options make it easy to grow as your business grows.",
          },
          {
            point: 
            "Perfect for startups and enterprises looking for speed and scalability.",
          },
        ]}
      />
      <RightLeft
        title="High Performance and Scalable Hosting"
        image="/images/business/rightleft.svg"
        alt="Empowering Innovation with Microsoft Azure"
        des="Nest Nepal delivers the fastest, most reliable, and scalable hosting solutions for businesses. With NVMe SSD storage and high uptime, it ensures a seamless, uninterrupted website experience. It's the perfect choice for growing businesses."
        buttonName="See Plans & Pricing"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        subtitle="Optimized Hosting"
        points={[
          {
            point:
              "High-speed NVMe SSD storage which ensures smooth and seamless user experiences.",
          },
          {
            point:
              "Reliable uptime to keep your website reliable and always accessible.",
          },
          {
            point:
              "Scalable plans that  grow with your business, adapting to your needs. ",
          },
          {
            point: "Designed to handle traffic surges without compromising performance.",
          },
        ]}
      />
    </div>
  );
}

export default optimize;
