import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import LeftRight from "@/components/reusables/universal/LeftRight";
import RightLeft from "@/components/reusables/universal/RightLeft";

function optimize() {
  return (
    <div className="my-12">
      <LeftRight
        title="Web Hosting that's Faster — and Smarter"
        image="/images/web-hosting/leftright.svg"
        alt="Optimized Hosting"
        des="Get WordPress hosting that is fast, secure, and reliable. With NVMe SSD storage, load your web pages faster, easy one-click install, and advanced features to ensure seamless and secure operation for your site."
        buttonName="WhatsApp Now"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        subtitle="Optimized Hosting"
        points={[
          {
            point:
              "Enjoy lightning-fast load times and smooth user experiences.",
          },
          {
            point:
              " Easily scale your hosting as your business expands.",
          },
          {
            point:
              "Protect your site with SSL encryption and secure features.",
          },
          {
            point: 
            "Instantly install over 150 apps with just one click.",
          },
        ]}
      />
      <RightLeft
        title="Powerful Web Hosting for Optimal Website Performance"
        image="/images/web-hosting/rightleft.svg"
        alt="Empowering Innovation with Microsoft Azure"
        des="Empower your website with a hosting solution that ensures instant loading speed and maximum reliability. Scale resources according to your demands and fortify your site with advanced features."
        buttonName="WhatsApp Now"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        subtitle="Optimized Hosting"
        points={[
          {
            point:
              "Deliver instant loading times with servers designed for high performance.",
          },
          {
            point:
              "Easily adjust resources to match your website’s evolving needs.",
          },
          {
            point:
              "Get your site up and running quickly with simple, easy-to-use installation tools. ",
          },
          {
            point: "Enjoy uninterrupted performance without worrying about traffic limits.",
          },
        ]}
      />
    </div>
  );
}

export default optimize;
