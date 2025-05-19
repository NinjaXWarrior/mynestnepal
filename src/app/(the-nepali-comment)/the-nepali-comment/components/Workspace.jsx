import LeftRight from "@/components/reusables/universal/LeftRight";
import RightLeft from "@/components/reusables/universal/RightLeft";

function optimize() {
  return (
    <div className="my-12">
      <LeftRight
        title="Effortless Scalability & Security"
        image="/images/optimized/nepali-comments/leftright.png"
        alt="Optimized Hosting"
        des="Grow fearlessly with hosting that’s ready for your biggest moments."
        buttonName="Get Started"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        subtitle="Built for Growth"
        points={[
          {
            point: "Handle unexpected traffic surges without downtime.",
          },
          {
            point:
              "Keep your data protected with powerful encryption and daily backups.",
          },
          {
            point:
              "Scale your projects flexibly with unlimited website hosting options.",
          },
          {
            point:
              "Enjoy one-click app installs and industry-leading server security.",
          },
        ]}
      />
      <RightLeft
        title="Next-Gen Digital Infrastructure"
        image="/images/optimized/nepali-comments/rightleft.png"
        alt="Empowering Innovation with Microsoft Azure"
        des="Fuel your mission with blazing-fast, rock-solid hosting built for impact."
        buttonName="Get Started"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        subtitle="Performance that Powers"
        points={[
          {
            point: "Experience minimal latency even during peak traffic.",
          },
          {
            point: "Get reliable uptime that keeps your voice always online.",
          },
          {
            point: "Flexibility to adapt hosting needs as your audience grows.",
          },
          {
            point:
              "Ideal for documentaries, blogs, and campaigns with dynamic workloads.",
          },
        ]}
      />
    </div>
  );
}

export default optimize;
