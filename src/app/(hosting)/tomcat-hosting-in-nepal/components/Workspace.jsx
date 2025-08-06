import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import LeftRight from "@/components/reusables/universal/LeftRight";
import RightLeft from "@/components/reusables/universal/RightLeft";

function optimize() {
  return (
    <div className="my-12">
      <LeftRight
        title="Tomcat Hosting that's Faster and Smarter"
        image="/images/optimized/tomcat/leftright.png"
        alt="Tomcat Hosting that's Faster and Smarter"
        des="Get Tomcat hosting that is fast, secure, and reliable. With high-performance servers, easy deployment, and advanced features, ensure seamless and secure operation for your Java applications."
        buttonName="WhatsApp Now"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        subtitle="Experience Unmatched Speed and Reliability"
        points={[
          {
            point:
              "Enjoy lightning-fast performance for your Java applications.",
          },
          {
            point: "Easily scale your hosting as your business expands.",
          },
          {
            point:
              "Protect your applications with SSL encryption and secure features.",
          },
          {
            point: "Deploy and manage your Tomcat applications effortlessly.",
          },
        ]}
      />
      <RightLeft
        title="High-Performance Hosting for Java Applications"
        image="/images/optimized/tomcat/rightleft.png"
        alt="High-Performance Hosting for Java Applications"
        des="Power your Java applications with a hosting solution designed for speed, scalability, and security. Deploy with ease and enjoy seamless performance backed by robust infrastructure."
        buttonName="WhatsApp Now"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        subtitle="Optimized Tomcat Hosting"
        points={[
          {
            point: "Deliver lightning-fast performance for Java applications.",
          },
          {
            point: "Scale resources effortlessly as your application grows.",
          },
          {
            point: "Easily deploy and manage your Tomcat applications.",
          },
          {
            point:
              "Enjoy uninterrupted uptime with a secure and stable environment.",
          },
        ]}
      />
    </div>
  );
}

export default optimize;
