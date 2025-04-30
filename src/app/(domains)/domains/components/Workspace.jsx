import LeftRight from "@/components/reusables/universal/LeftRight";
import RightLeft from "@/components/reusables/universal/RightLeft";

function optimize() {
  return (
    <div className="my-12"> 
      <LeftRight
        title="Secure Your Domain with Confidence & Confidentiality"
        image="/images/optimized/domains/leftright.png"
        alt="Optimized Hosting"
        des="Locking your domain, updating contact details, enabling two-factor authentication, and monitoring for unauthorized changes are essential steps to secure your domain and prevent potential threats like identity theft and unauthorized transfers."
        // buttonName="WhatsApp Now"
        // link="https://api.whatsapp.com/send?phone=9779815111199"
        subtitle="Web Hosting Done Smartly"
        subtitleClass="bg-[#EBF6FF] !px-3 py-2 leading-4 rounded-md !text-base w-fit"
        points={[
          {
            point:
              "Prevent unauthorized transfers and secure your domain ownership.",
          },
          {
            point:
              "Keep your contact details to receive important security and renewal updates.",
          },
          {
            point:
              "Add an extra layer of protection to your domain account with 2FA.",
          },
          {
            point:
              "Regularly check for any suspicious changes to maintain control over your domain.",
          },
        ]}
      />
      <RightLeft
        title="Build Trust with Local Domain Extensions"
        image="/images/optimized/domains/rightleft.png"
        alt="Empowering Innovation with Microsoft Azure"
        des="Establishing a lasting online presence begins with choosing local domain extensions. By using a regional extension, you can directly connect with your community, strengthen your brand’s credibility, and improve local SEO."
        // buttonName="WhatsApp Now"
        // link="https://api.whatsapp.com/send?phone=9779815111199"
        subtitle="Get a Strong Local Identity"
        subtitleClass="bg-[#EBF6FF] !px-3 py-2 text-lg leading-4 rounded-md !text-base w-fit"
        points={[
          {
            point:
              "Connect directly with your local market by choosing the right extension.",
          },
          {
            point:
              "Improve your SEO rankings by targeting domain extensions for your local audience.",
          },
          {
            point:
              "Make your brand more recognizable and relatable to your community.",
          },
          {
            point:
              "Gain the trust of your audience by establishing a genuine local identity.",
          },
        ]}
      />
    </div>
  );
}

export default optimize;
