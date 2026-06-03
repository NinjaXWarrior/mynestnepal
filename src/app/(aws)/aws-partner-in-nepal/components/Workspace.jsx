import LeftRight from "@/components/reusables/universal/LeftRight";
import RightLeft from "@/components/reusables/universal/RightLeft";

function Workspace() {
  return (
    <section>
      {/* circular gradient in the background */}
      <div className="absolute left-box translate-y-[80%] -z-10"></div>
      <div className="absolute left-box right-0 translate-y-[80%] -z-10"></div>

      {/* Main Content */}
      <div className="my-12">
        <RightLeft
          title="Why Businesses Are Moving to AWS"
          image="/revamp/aws/aws-partner-rightleft.webp"
          alt="Why Businesses Are Moving to AWS"
          des="Traditional servers are expensive, hard to scale, and break down when you need them most. AWS replaces all of that with cloud infrastructure that grows with your business. Pay only for what you use, access your data from anywhere, and never worry about hardware failing again."
          buttonName="Get Started"
          buttonBg="bg-[#F18C46]"
          link="https://api.whatsapp.com/send?phone=9779815111199"
          subtitle="Scalable and Flexible Infrastructure"
          points={[
            {
              point: "Pay only for what you use, no upfront hardware costs",
            },
            {
              point: "Scale up or down instantly as your business grows",
            },
            {
              point: "Access your data and applications from anywhere",
            },
          ]}
        />
        <LeftRight
          title="Complete AWS Support from a Local Partner"
          image="/revamp/aws/aws-partner-leftright.webp"
          alt="Complete AWS Support from a Local Partner"
          des="AWS is powerful, but setting it up correctly takes expertise. Nest Nepal handles everything for you, from choosing the right services to migrating your data and managing ongoing costs. We are your local AWS partner, so you get help in your time zone without the usual headaches."
          buttonName="Get Started"
          buttonBg="bg-[#F18C46]"
          link="https://api.whatsapp.com/send?phone=9779815111199"
          subtitle="Secure and Compliant Solutions"
          points={[
            {
              point: "Full migration support from start to finish",
            },
            {
              point: "Cost optimization so you never overpay",
            },
            {
              point: "Local support in Nepali time zone, every step of the way",
            },
          ]}
        />
      </div>
    </section>
  );
}

export default Workspace;
