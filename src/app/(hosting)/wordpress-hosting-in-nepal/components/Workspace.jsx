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
        title="WordPress hosting that’s fast and secure"
        image="/images/wordpress/leftright.svg"
        alt="Optimized Hosting"
        des="Get WordPress hosting that is fast, secure, and reliable. With NVMe SSD storage, load your web pages faster, easy one-click install, and advanced features to ensure seamless and secure operation for your site."
        buttonName="See Plans & Pricing"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        subtitle="Optimized Hosting"
        points={[
          {
            point:
              "Fully optimized for wordPress delivering high performance and reliability.",
          },
          {
            point:
              "Easy wordPress installation in one click and easy setup",
          },
          {
            point:
              "NVME ssd storage and integrated caching for faster loading speeds.",
          },
          {
            point: 
            "Automatic updates and robust security features to keep your site protected.",
          },
        ]}
      />
      <RightLeft
        title="Reliable WordPress Hosting for Growing Websites"
        image="/images/wordpress/rightleft.svg"
        alt="Empowering Innovation with Microsoft Azure"
        des="Designed for performance and scalability, our wordpress hosting  offers fast load times,seamless resource scaling, and 24/7 fully managed support to help you grow your site without interruption."
        buttonName="See Plans & Pricing"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        subtitle="Optimized Hosting"
        points={[
          {
            point:
              "Optimized servers for the fastest load times and smooth performance.",
          },
          {
            point:
              "Scale your resources up or down with a single click as your website grows, without downtime.",
          },
          {
            point:
              "High-performance infrastructure for smooth navigation and a better user experience.",
          },
          {
            point: "Fully managed hosting with expert support to manage all your WordPress needs.",
          },
        ]}
      />
    </div>
  );
}

export default optimize;
