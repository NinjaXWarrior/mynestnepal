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
        title="High-Performance Hosting for Your Online Store"
        image="/images/ecom/leftright.svg"
        alt="Optimized Hosting"
        des="Boost your store’s performance with fast load times and optimized hosting, ensuring a seamless shopping experience for your customers."
        buttonName="See Plans & Pricing"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        subtitle="Optimized Hosting"
        points={[
          {
            point:
              "Lightning-fast load times to improve user experience.",
          },
          {
            point:
              "Optimized for high-traffic online stores.",
          },
          {
            point:
              "Seamless shopping experience with minimal delays.",
          },
          {
            point: 
            "Advanced performance technology for faster response times.",
          },
        ]}
      />
      <RightLeft
        title="Optimized Hosting for Seamless eCommerce Growth"
        image="/images/ecom/rightleft.svg"
        alt="Empowering Innovation with Microsoft Azure"
        des="Our hosting infrastructure adapts to meet the growing demands of your eCommerce business, ensuring smooth operations as your store expands."
        buttonName="See Plans & Pricing"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        subtitle="Optimized Hosting"
        points={[
          {
            point:
              "Adapts to increasing website traffic and sales.",
          },
          {
            point:
              "Scalable infrastructure to meet business growth needs.",
          },
          {
            point:
              "Reliable performance with minimal downtime.",
          },
          {
            point: "Easily manage transactions, payments, and inventory.",
          },
        ]}
      />
    </div>
  );
}

export default optimize;
