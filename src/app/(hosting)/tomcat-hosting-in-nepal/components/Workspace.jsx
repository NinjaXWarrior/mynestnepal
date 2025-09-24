import { montserratfont } from "@/components/font/montserrat";
import { poppinsfont } from "@/components/font/poppins";
import LeftRight from "@/components/reusables/universal/LeftRight";
import RightLeft from "@/components/reusables/universal/RightLeft";

function optimize() {
  return (
    <div className="my-12">
      <LeftRight
        title="Tomcat Hosting that's Faster and Smarter"
        image="/images/optimized/tomcat/leftright.png"
        alt="Tomcat Hosting that's Faster and Smarter"
        des="Get Tomcat hosting that doesn't mess around - fast, secure, and actually reliable. High-performance servers, simple deployment, and smart features keep your Java applications running smoothly and safely."
        buttonName="WhatsApp Now"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        subtitle="Experience Unmatched Speed and Reliability"
        points={[
          {
            point:
              "<b>Your Java apps run lightning-fast -</b> no more waiting around for sluggish performance.",
          },
          {
            point:
              "<b>Scale up without the headache -</b> grow your hosting as your business takes off.",
          },
          {
            point:
              "<b>Lock down your applications -</b> with SSL encryption and security that actually works.",
          },
          {
            point:
              "<b>Deploy and manage easily -</b> get your Tomcat apps running without pulling your hair out.",
          },
        ]}
      />
      <RightLeft
        title="High-Performance Hosting for Java Applications"
        image="/images/optimized/tomcat/rightleft.png"
        alt="High-Performance Hosting for Java Applications"
        des="Power your Java applications with hosting that's built for speed, growth, and keeping hackers out. Deploy without the drama and get performance that doesn't quit, backed by infrastructure that actually works."
        buttonName="WhatsApp Now"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        subtitle="Optimized Tomcat Hosting"
        points={[
          {
            point:
              "<b>Java apps that fly -</b> lightning-fast performance that keeps users happy.",
          },
          {
            point:
              "<b>Scale without breaking things -</b> add resources as your app grows bigger.",
          },
          {
            point:
              "<b>Deploy like a pro -</b> get your Tomcat applications running without the technical headaches.",
          },
          {
            point:
              "<b>Stay online when it matters -</b> rock-solid uptime in a secure environment that doesn't fold under pressure.",
          },
        ]}
      />
    </div>
  );
}

export default optimize;
