import LeftRight from "@/components/reusables/universal/LeftRight";
import RightLeft from "@/components/reusables/universal/RightLeft";

function optimize() {
  return (
    <div className="my-12">
      <LeftRight
        title="Stay Private, Secure & Free Online Wherever You Are"
        image="/images/optimized/nord-vpn/newleftright.png"
        alt="Stay Private, Secure & Free Online Wherever You Are"
        des="Looking to buy NordVPN in Nepal? You’re in the right place. Whether you're streaming your favorite content, accessing public Wi-Fi, or managing private accounts, NordVPN helps you browse safely with fast, encrypted connections. It’s the ideal VPN for Netflix, gaming, and daily privacy."
        buttonName="WhatsApp Now"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        subtitle="Get Full Privacy Online with Nord VPN"
        points={[
          {
            point: "Dedicated IP addresses and private gateways",
          },
          {
            point:
              "From smartphones to routers, cover up to 10+ devices including Windows, Mac, and Linux.",
          },
          {
            point: "Global VPN server network in 60+ countries",
          },
          {
            point:
              "Built-in Threat Protection Pro blocks malware, ads, and phishing",
          },
        ]}
      />
      <RightLeft
        title="Business-Grade VPN in Nepal for Growing Teams and Remote Work"
        image="/images/optimized/nord-vpn/rightleft.png"
        alt="Business-Grade VPN in Nepal for Growing Teams and Remote Work"
        des="NordVPN offers enterprise-level VPN solutions designed to protect your digital business. With features like dedicated IPs, centralized user management, and globally distributed servers, your organization can stay secure and compliant. Whether you're an individual, a startup, or an established business, NordVPN in Nepal will make it secure."
        buttonName="WhatsApp Now"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        subtitle="Protect your Business in an all round manner"
        points={[
          {
            point: "AES-256 encryption for top-tier data security",
          },
          {
            point: "Centralized admin panel for easy user management",
          },
          {
            point:
              "Activity logs & controls (without compromising user privacy",
          },
          {
            point: "No-logs policy trusted by global enterprises",
          },
        ]}
      />
    </div>
  );
}

export default optimize;
