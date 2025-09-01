import LeftRight from "@/components/reusables/universal/LeftRight";
import RightLeft from "@/components/reusables/universal/RightLeft";

function optimize() {
  return (
    <div className="my-12">
      <LeftRight
        title="Join Thousands of Affiliates from Across the Globe"
        image="/images/optimized/affiliates/leftrightt.png"
        alt="Optimized Hosting"
        des="Tap into a powerful global network and gain the tools you need to grow, earn, and succeed as a Nest Nepal affiliate."
        buttonName="WhatsApp Now"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        // subtitle="Effortless Scalability and Security"
        points={[
          {
            point:
              "Scale your website flexibly with any of the cloud hosting plans.",
          },
          {
            point:
              "High availability, coupled with automatic resource scaling during traffic spikes.",
          },
          {
            point:
              "Your data is secured with in-flight encryption, security features, and daily backups.",
          },
          {
            point: "One-Click Installations for Cloud Applications.",
          },
        ]}
      />
      <RightLeft
        title="We’re Committed to your Success"
        image="/images/optimized/affiliates/rightleft.png"
        alt="Empowering Innovation with Microsoft Azure"
        des="Gain access to a complete affiliate toolkit designed to help you grow faster and earn more:"
        buttonName="WhatsApp Now"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        // subtitle="Next-Gen Cloud Infrastructure"
        points={[
          {
            point:
              "Full access to our affiliate resource center with step-by-step guides and tools.",
          },
          {
            point:
              "Real-time performance tracking and analytics to monitor your growth.",
          },
          {
            point:
              "Customizable reports to gain deep insights into clicks, conversions, and commissions.",
          },
          {
            point:
              "Strategy refinement tips based on real data to improve your campaign effectiveness.",
          },
        ]}
      />
    </div>
  );
}

export default optimize;
