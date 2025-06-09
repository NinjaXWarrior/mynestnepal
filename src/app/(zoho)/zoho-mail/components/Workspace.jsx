import LeftRight from "@/components/reusables/universal/LeftRight";
import RightLeft from "@/components/reusables/universal/RightLeft";

function optimize() {
  return (
    <div className="my-12">
      <LeftRight
        title="Seamless Email Management with Zoho Mail Hosting"
        image="/images/optimized/zohomail/leftright.gif"
        alt="Seamless Email Management with Zoho Mail Hosting"
        des="Zoho Mail Hosting offers a secure, reliable email solution that simplifies the way in which businesses, regardless of size, communicate. Structured to keep you organized with its user-friendly interface, Zoho Mail Hosting facilitates teamwork and guarantees secure communication."
        buttonName="WhatsApp Now"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        subtitle="Secure and Reliable Mail Hosting"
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
        image="/images/optimized/zohomail/rightleft.png"
        alt="Boost Productivity with Zoho Mail Hosting"
        des="Zoho Mail offers powerful tools and integrated features designed to simplify communication and foster seamless collaboration among team members. It ensures your business operations stay organized, efficient, and running smoothly, helping your team stay productive."
        buttonName="WhatsApp Now"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        subtitle="Enhance Your Email Experience"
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
            point:
              "Securely store your emails in the cloud and access them from anywhere.",
          },
        ]}
      />
    </div>
  );
}

export default optimize;
