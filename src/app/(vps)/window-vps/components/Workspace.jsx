import LeftRight from "@/components/reusables/universal/LeftRight";
import RightLeft from "@/components/reusables/universal/RightLeft";

function optimize() {
  return (
    <div className="my-12">
      <LeftRight
        title="Complete Control and Support for Seamless experience"
        image="/images/optimized/window-vps/leftright.png"
        alt="Complete Control and Support"
        des="Gain full root access to customize your VPS as needed. Equipped with fast SSD storage for optimal performance and 24/7 customer support, our VPS plans also support both IPv4 and IPv6 for seamless connectivity and future growth."
        buttonName="See Plans & Pricing"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        subtitle="Top-Tier VPS Hosting Solutions"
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
        image="/images/optimized/window-vps/rightleft.png"
        alt="Performance and Reliability"
        des="Hosted in Nepal-based data centers, our Windows VPS ensures fast, low-latency performance for both local and global traffic. With a 99.99% uptime guarantee and robust DDoS protection, your services will remain secure and always available."
        buttonName="See Plans & Pricing"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        subtitle="Unparalleled Performance and Security"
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
              "Fast, reliable connections to improve user experience for both local and global traffic.",
          },
        ]}
      />
    </div>
  );
}

export default optimize;
