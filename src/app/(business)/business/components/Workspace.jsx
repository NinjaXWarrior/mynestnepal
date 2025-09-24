import LeftRight from "@/components/reusables/universal/LeftRight";
import RightLeft from "@/components/reusables/universal/RightLeft";

function optimize() {
  return (
    <div className="my-12">
      <LeftRight
        title="Comprehensive Hosting Solutions for Business"
        image="/images/optimized/business/leftright.png"
        alt="Comprehensive Hosting Solutions for Business"
        des="Nest Nepal offers Business Hosting to deliver robust, feature-rich solutions for businesses. This package comes with unlimited NVMe SSD storage, free SSL, and business email accounts. Great for both startups getting off the ground and established companies that need room to grow."
        buttonName="WhatsApp Now"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        subtitle="Tailored for Business Success"
        points={[
          {
            point:
              "<b>Unlimited storage and bandwidth -</b> your website runs smoothly without hitting limits.",
          },
          {
            point:
              "<b>Free SSL and pro email -</b> security and professional communication built in.",
          },
          {
            point:
              "<b>Scale when you need to -</b> grow your hosting as your business expands.",
          },
          {
            point:
              "<b>Works for everyone -</b> whether you're starting out or already established.",
          },
        ]}
      />
      <RightLeft
        title="High Performance and Scalable Hosting"
        image="/images/optimized/business/rightleft.png"
        alt="High Performance and Scalable Hosting"
        des="Nest Nepal delivers fast, reliable, and scalable hosting that actually works for businesses. NVMe SSD storage and solid uptime mean your website stays running smoothly without the headaches. Perfect when your business is ready to grow."
        buttonName="WhatsApp Now"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        subtitle="Boost Your Business"
        points={[
          {
            point:
              "<b>NVMe SSD speed -</b> smooth user experiences that don't frustrate visitors.",
          },
          {
            point:
              "<b>Solid uptime -</b> your website stays accessible when people need it.",
          },
          {
            point:
              "<b>Plans that scale -</b> grow your hosting as your business expands.",
          },
          {
            point:
              "<b>Handles traffic spikes -</b> performance stays strong even when you get busy.",
          },
        ]}
      />
    </div>
  );
}

export default optimize;
