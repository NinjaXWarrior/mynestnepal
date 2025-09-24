import LeftRight from "@/components/reusables/universal/LeftRight";
import RightLeft from "@/components/reusables/universal/RightLeft";

function ImageCards() {
  return (
    <div className="my-12">
      <LeftRight
        title="Move to Nest Nepal with Confidence"
        image="/images/optimized/migration/leftright.png"
        alt="Seamless Migration to Nest Nepal"
        des="At Nest Nepal, we make switching hosting providers as painless as possible. Whether you're moving a WordPress blog or your entire business website, our team takes care of everything carefully so you don't lose any data or deal with your site being down for hours."
        buttonName="WhatsApp Now"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        subtitle="Hassle-free transfer"
        points={[
          {
            point: "Full assessment of your existing hosting setup",
          },
          {
            point: "A tailored migration plan based on your needs",
          },
          {
            point: "Safe and complete website transfer",
          },
          {
            point: "Post-migration support for optimal performance",
          },
        ]}
      />
      <RightLeft
        title="Power Your Growth with a Seamless Transfer"
        image="/images/optimized/migration/rightleft.png"
        alt="Business Migration to Nest Nepal"
        des="For businesses, migrating digital assets like your cPanel accounts, domains, CMS platforms, and email can be overwhelming, but not with Nest Nepal. We offer a fully managed, secure migration service tailored for businesses looking to upgrade performance and reliability without the risk of data loss or downtime."
        buttonName="WhatsApp Now"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        subtitle="Performance-Driven Hosting"
        points={[
          {
            point:
              "Complete transfer of your cPanel files, databases, and emails",
          },
          {
            point: "Domain DNS reconfiguration and hosting consolidation",
          },
          {
            point:
              "CMS-based site migration (WordPress, Joomla, custom systems)",
          },
          {
            point: "Dedicated support team for real-time assistance",
          },
        ]}
      />
    </div>
  );
}

export default ImageCards;
