import LeftRight from "@/components/reusables/universal/LeftRight";
import RightLeft from "@/components/reusables/universal/RightLeft";

function optimize() {
  return (
    <div className="mt-12">
      <LeftRight
        title="Boost Efficiency and Customer Engagement with Zoho CRM"
        image="/images/optimized/zohocrm/leftright.png"
        alt="Customer Engagement with Zoho CRM"
        des="Zoho CRM enables smooth business operations and strong customer relations. Key features of this robust tool include task automation, interaction tracking, and lead management. At Nest Nepal, we provide Zoho CRM, customized by our developers to perform at its best for your business."
        buttonName="WhatsApp Now"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        subtitle="Streamline Your Business Operations"
        points={[
          {
            point:
              "Track key business metrics in real-time with tailored dashboards.",
          },
          {
            point:
              "Reduce manual work and improve efficiency with task automation.",
          },
          {
            point:
              "Engage with customers across email, social media, and other channels.",
          },
          {
            point: "Access insights to drive decisions and improve outcomes.",
          },
        ]}
      />
      <RightLeft
        title="Powerful Tools for Smarter Business Management"
        image="/images/optimized/zohocrm/rightleft.png"
        alt="Powerful Tools for Smarter Business Management"
        des="With Zoho CRM features, managing customer data, tracking interactions, and analyzing performance becomes easier. From customizable dashboards to real-time analytics, Zoho CRM gives you the power to make smarter decisions and increase customer satisfaction."
        buttonName="WhatsApp Now"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        subtitle="Empower Your Business with Zoho CRM"
        points={[
          {
            point:
              "Effectively manage and analyze leads to improve conversion rates.",
          },
          {
            point:
              "Collaborate seamlessly with your team on customer accounts.",
          },
          {
            point:
              "Manage your CRM anytime, anywhere, with mobile app support.",
          },
          {
            point:
              "Keep customer data safe with industry-leading security features",
          },
        ]}
      />
    </div>
  );
}

export default optimize;
