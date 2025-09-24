import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import LeftRight from "@/components/reusables/universal/LeftRight";
import RightLeft from "@/components/reusables/universal/RightLeft";

function optimize() {
  return (
    <div className="my-12">
      <LeftRight
        title="Complete Control for Seamless Experience"
        image="/images/optimized/nepal-vps/leftright.png"
        alt="Complete Control for Seamless Experience"
        des="Full root access for complete customization. Our VPS offers SSD storage, 24/7 support, and IPv4/IPv6 for peak performance and seamless connectivity."
        buttonName="See Plans & Pricing"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        subtitle="Unmatched Performance and Reliability"
        points={[
          {
            point:
              "Full root access gives you complete control over your server's configuration.",
          },
          {
            point:
              "High speed SSD storage delivers fast read/write speeds for enhanced server performance.",
          },
          {
            point:
              "Full support for IPv4 and IPv6 ensures future-proof, reliable connectivity.",
          },
          {
            point: "24/7 Customer Support to assist with any technical issues.",
          },
        ]}
      />
      <RightLeft
        title="Performance and Reliability You Can Trust"
        image="/images/optimized/nepal-vps/newrightleft.png"
        alt="Performance and Reliability You Can Trust"
        des="Hosted in Nepal-based data centers, our Windows VPS ensures fast, low-latency performance for both local and global traffic. With a 99.99% uptime guarantee and robust DDoS protection, your services will remain secure and always available."
        buttonName="See Plans & Pricing"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        subtitle="Exceptional Speed and Security"
        points={[
          {
            point:
              "High-performance data centers in Nepal to ensure low latency and reliable connectivity.",
          },
          {
            point:
              "Enjoy a 99.99% uptime guarantee, ensuring minimal downtime and uninterrupted service.",
          },
          {
            point:
              "Protect your VPS from attacks with robust DDoS protection, ensuring secure service. ",
          },
          {
            point:
              "Fast, reliable connections to improve user experience for both local and global traffic",
          },
        ]}
      />
    </div>
  );
}

export default optimize;
