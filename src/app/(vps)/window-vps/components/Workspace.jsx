import LeftRight from "@/components/reusables/universal/LeftRight";
import RightLeft from "@/components/reusables/universal/RightLeft";

function optimize() {
  return (
    <div className="my-12">
      <LeftRight
        title="Complete Control and Support for Seamless experience"
        image="/images/optimized/window-vps/newleftright.png"
        alt="Complete Control and Support"
        des="Gain full root access to customize your VPS as needed. Equipped with fast SSD storage for optimal performance and 24/7 customer support, our VPS plans also support both IPv4 and IPv6 for seamless connectivity and future growth."
        buttonName="See Plans & Pricing"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        subtitle="Top-Tier VPS Hosting Solutions"
        points={[
          {
            point:
              "<b>Full root access -</b> complete control over your server setup.",
          },
          {
            point:
              "<b>High-speed SSD storage -</b> faster performance with quick data access.",
          },
          {
            point:
              "<b>IPv4 and IPv6 support -</b> future-proof connectivity that works everywhere.",
          },
          {
            point:
              "<b>24/7 customer support -</b> real help when technical issues pop up.",
          },
        ]}
      />
      <RightLeft
        title="Performance and Reliability You Can Trust"
        image="/images/optimized/window-vps/newrightleft.png"
        alt="Performance and Reliability"
        des="Our Windows VPS runs from data centers right here in Nepal, so you get blazing-fast speeds whether your users are browsing from Kathmandu or halfway around the world, with 99.99% uptime guarantee and solid DDoS protection that keeps your services online and secure even when hackers try to cause trouble."
        buttonName="See Plans & Pricing"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        subtitle="Unparalleled Performance and Security"
        points={[
          {
            point:
              "<b>Local data centers for speed -</b> Nepal-based servers for faster connections.",
          },
          {
            point:
              "<b>99.99% uptime guarantee -</b> your services stay online when it matters.",
          },
          {
            point:
              "<b>DDoS protection that works -</b> we stop attacks before they hurt you.",
          },
          {
            point:
              "<b>Fast connections everywhere -</b> smooth access for local and global visitors.",
          },
        ]}
      />
    </div>
  );
}

export default optimize;
