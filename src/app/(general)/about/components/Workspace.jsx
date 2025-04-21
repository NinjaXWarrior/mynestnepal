import LeftRight from "@/components/reusables/universal/LeftRight";
import RightLeft from "@/components/reusables/universal/RightLeft";

function optimize() {
  return (
    <div className="my-12">
      <LeftRight
        title="Our Mission to Empower Through Innovative Digital Solutions"
        image="/images/optimized/about/leftright.png"
        alt="Optimized Hosting"
        des="At Nest Nepal, we simplify digital growth with secure, reliable, and future-ready solutions built to empower businesses at every step."
        buttonName="WhatsApp Now"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        // subtitle="Effortless Scalability and Security"
        points={[
          {
            point:
              "Empower businesses of all sizes with reliable, secure, and scalable digital solutions.",
          },
          {
            point:
              "Simplify your online journey through cutting-edge technology and seamless service delivery.",
          },
          {
            point:
              "Deliver innovative and user-focused services that drive real business results.",
          },
          {
            point:
              "Provide unmatched support and consultation to guide you every step of the way.",
          },
        ]}
      />
      <RightLeft
        title="Our Vision for a Connected and Creative Future"
        image="/images/optimized/about/rightleft.png"
        alt="Empowering Innovation with Microsoft Azure"
        des="We envision a future where businesses grow through seamless connectivity, innovation, and meaningful digital experiences."
        buttonName="WhatsApp Now"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        // subtitle="Next-Gen Cloud Infrastructure"
        points={[
          {
            point:
              "Lead the digital industry with expertise, innovation, and customer-first thinking.",
          },
          {
            point:
              "Foster a connected digital ecosystem that encourages collaboration and growth.",
          },
          {
            point:
              "Empower success through creative, forward-thinking digital strategies.",
          },
          {
            point:
              "Go beyond services to build lasting impact across the digital landscape.",
          },
        ]}
      />
    </div>
  );
}

export default optimize;
