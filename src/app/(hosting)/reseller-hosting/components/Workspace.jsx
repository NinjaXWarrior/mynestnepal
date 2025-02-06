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
        title="Reseller Hosting with High Performance and Reliability"
        image="/images/reseller-hosting/leftright.svg"
        alt="Optimized Hosting"
        des="Our reseller hosting provides fast, secure, and scalable solutions with NVMe SSD storage, WHM, and cPanel. Enjoy free SSL certificates and advanced security for your clients' sites."
        buttonName="See Plans & Pricing"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        subtitle="Optimized Hosting"
        points={[
          {
            point:
              "Customizable hosting plans to suit your client’s unique requirements.",
          },
          {
            point:
              "NVMe SSD storage delivers  fastest speed and optimized performance .",
          },
          {
            point:
              "Easily manage your client accounts and resources with full WHM and cPanel integration.",
          },
          {
            point: 
            "Ensures your website security with free SSL certificates, backups, and advanced protection.",
          },
        ]}
      />
      <RightLeft
        title="Reliable, Secure, and Scalable Hosting Solutions"
        image="/images/reseller-hosting/rightleft.svg"
        alt="Reliable, Secure, and Scalable Hosting Solutions"
        des="As your client base grows, so do your hosting resources. Rely on advanced technology, 24/7 support, seamless website migrations, and automated backups to ensure smooth operations and strong security."
        buttonName="See Plans & Pricing"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        subtitle="Optimized Hosting"
        points={[
          {
            point:
              "Scale your hosting resources effortlessly as your client base expands.",
          },
          {
            point:
              "Experience reliable performance with industry leading technology, and 24/7 support.",
          },
          {
            point:
              "Migrate websites seamlessly without any downtime and with hassle-free transfer options. ",
          },
          {
            point: "Protect your clients data with automated backups and robust security protocols",
          },
        ]}
      />
    </div>
  );
}

export default optimize;
