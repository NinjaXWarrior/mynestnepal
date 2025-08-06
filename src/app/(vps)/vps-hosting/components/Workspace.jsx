import LeftRight from "@/components/reusables/universal/LeftRight";
import RightLeft from "@/components/reusables/universal/RightLeft";

function optimize() {
  return (
    <div className="my-12">
      <LeftRight
        title="Empower Your Website with Global VPS Hosting"
        image="/images/optimized/international-vps/leftright.png"
        alt="Global VPS Hosting"
        des="Take your business to the next level with a hosting solution that combines blazing-fast speed, global accessibility, and unmatched scalability. Perfect for businesses aiming for peak performance."
        buttonName="WhatsApp Now"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        subtitle="Built for Success, Anywhere"
        points={[
          {
            point: "Fast SSD Storage for seamless and responsive performance.",
          },
          {
            point:
              "Global Data Centers to ensure low-latency access for your customers anywhere.",
          },
          {
            point:
              "Scalable Resources to grow effortlessly with your business needs.",
          },
          {
            point:
              "99.9% Uptime Guarantee for uninterrupted and reliable operations.",
          },
        ]}
      />
      <RightLeft
        title="Built for Success, Anywhere"
        image="/images/optimized/international-vps/rightleft.png"
        alt="Built for Success, Anywhere"
        des="Empowering businesses with robust features, advanced security, and expert support to ensure you stay ahead of the competition, no matter where you are."
        buttonName="WhatsApp Now"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        subtitle="Powerful VPS Hosting Solutions"
        points={[
          {
            point:
              "Advanced Security with DDoS protection, firewalls, and data backups.",
          },
          {
            point:
              "Full Root Access for total control and custom configurations.",
          },
          {
            point:
              "24/7 Expert Support available anytime to resolve issues quickly. ",
          },
          {
            point:
              "Flexible Configurations to adapt to your unique business needs.",
          },
        ]}
      />
    </div>
  );
}

export default optimize;
