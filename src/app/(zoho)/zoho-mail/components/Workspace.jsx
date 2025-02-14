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
        title="Seamless Email Management with Zoho Mail Hosting"
        image="/images/zoho_mail/leftright.svg"
        alt="Optimized Hosting"
        des="Zoho Mail Hosting offers a secure, reliable email solution that simplifies the way in which businesses, regardless of size, communicate. Structured to keep you organized with its user-friendly interface, Zoho Mail Hosting facilitates teamwork and guarantees secure communication."
        buttonName="Get Started"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        subtitle="Optimized Hosting"
        points={[
          {
            point:
              "Custom email domains for projecting a professional image and ensuring brand consistency.",
          },
          {
            point:
              "Advanced security features like two-factor authentication and encryption to protect sensitive data.",
          },
          {
            point:
              "99.9% uptime guarantee for uninterrupted email delivery, ensuring reliable communication.",
          },
          {
            point: 
            "Seamless integration with Zoho’s productivity to enhance productivity.",
          },
        ]}
      />
      <RightLeft
        title="Boost Productivity with Zoho Mail Hosting"
        image="/images/zoho_mail/rightleft.svg"
        alt="Empowering Innovation with Microsoft Azure"
        des="Zoho Mail offers powerful tools and integrated features designed to simplify communication and foster seamless collaboration among team members. It ensures your business operations stay organized, efficient, and running smoothly, helping your team stay productive."
        buttonName="Get Started"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        subtitle="Optimized Hosting"
        points={[
          {
            point:
              "Easily manage your emails and tasks with its intuitive, user-friendly interface.",
          },
          {
            point:
              "Synchronize inboxes and collaborate on shared email folders in real-time.",
          },
          {
            point:
              "Stay on top of important communication with integrated task management tools.",
          },
          {
            point: "Securely store your emails in the cloud and access them from anywhere.",
          },
        ]}
      />
    </div>
  );
}

export default optimize;
