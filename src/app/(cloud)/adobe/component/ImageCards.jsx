import LeftRight from "@/components/reusables/universal/LeftRight";
import RightLeft from "@/components/reusables/universal/RightLeft";

function ImageCards() {
  return (
    <div className="my-12">
      <LeftRight
        title="Unleash Your Creativity with the Power of Adobe"
        image="/images/optimized/adobe/leftright.png"
        alt="Unleash Your Creativity with the Power of Adobe"
        des="At Nest Nepal, accessing major creative tools—whether individually or as a team—has never been easier, thanks to Adobe's powerful suite of creative software. Adobe Creative Cloud empowers you to create everything from attention-grabbing visuals to professional-grade video edits."
        buttonName="Get Started"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        subtitle="Empower Your Creativity"
        points={[
          {
            point:
              "Access world-class apps like Photoshop, Illustrator, and Premiere Pro.",
          },
          {
            point:
              " Simplify subscription management for teams and businesses.",
          },
          {
            point:
              "Stay ahead with regular updates and the latest features from Adobe.",
          },
          {
            point: "Get expert support to unlock your full creative potential.",
          },
        ]}
      />
      <RightLeft
        title="Enhance Productivity with Adobe’s Cutting-Edge Solutions"
        image="/images/optimized/adobe/rightleft.png"
        alt="Enhance Productivity with Adobe’s Cutting-Edge Solutions"
        des="Productivity and collaboration are key to success in the creative industry. That’s why Nest Nepal has partnered with Adobe to enhance workflows and drive innovation in design. Whether you’re working solo or with a team, Adobe’s advanced features and our support help you achieve your creative goals effortlessly."
        buttonName="Get Started"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        subtitle="Streamline Your Creative Workflow"
        points={[
          {
            point:
              "Collaborate in real-time with shared libraries and project folders.",
          },
          {
            point:
              "Boost productivity using templates, presets, and automation features.",
          },
          {
            point:
              "Access your projects seamlessly across devices, anytime, anywhere. ",
          },
          {
            point: "Rely on expert support tailored to your creative needs.",
          },
        ]}
      />
    </div>
  );
}

export default ImageCards;
