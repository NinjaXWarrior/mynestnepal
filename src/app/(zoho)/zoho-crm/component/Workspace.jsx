import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import LeftRight from "@/components/reusables/universal/LeftRight";
import RightLeft from "@/components/reusables/universal/RightLeft";

function optimize() {
  return (
    <div className="mt-8">
      <div className="my-16">
        {/* <div className=" flex justify-center">
          <h2
            className={
              "px-3 py-1 text-[#1818B3] border border-[#1818B3]  text-sm " +
              poppinsfont
            }
          >
            Navigating The Perks
          </h2>
        </div> */}
{/* 
        <h1
          className={
            "font-montserrat font-bold text-4xl py-4 text-center  " +
            montserratfont
          }
        >
          <span className="text-[#1818B3]">Adobe</span> Product with Nest Nepal
        </h1> */}
        {/* <p
          className={
            "font-poppins text-sm text-center text-[#393939] max-w-[905px] mx-auto tracking-wider " +
            poppinsfont
          }
        >
          Simplify your workflow: Connect Adobe with Nest Nepal’s services to
          make teamwork smoother and boost productivity.
        </p> */}
      </div>
      <LeftRight
        title="Boost Efficiency and Customer Engagement with Zoho CRM"
        image="/images/zohocrm/leftright.svg"
        alt="Optimized Hosting"
        des="Zoho CRM enables smooth business operations and strong customer relations. Key features of this robust tool include task automation, interaction tracking, and lead management. At Nest Nepal, we provide Zoho CRM, customized by our developers to perform at its best for your business."
        buttonName="Get Started"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        subtitle="Optimized Hosting"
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
            point: 
            "Access insights to drive decisions and improve outcomes.",
          },
        ]}
      />
      <RightLeft
        title="Powerful Tools for Smarter Business Management"
        image="/images/zohocrm/rightleft.svg"
        alt="Powerful Tools for Smarter Business Management"
        des="With Zoho CRM features, managing customer data, tracking interactions, and analyzing performance becomes easier. From customizable dashboards to real-time analytics, Zoho CRM gives you the power to make smarter decisions and increase customer satisfaction."
        buttonName="Get Started"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        subtitle="Optimized Hosting"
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
            point: "Keep customer data safe with industry-leading security features",
          },
        ]}
      />
    </div>
  );
}

export default optimize;
