import RightLeft from "@/components/reusables/universal/RightLeft";

function Optimize() {
  return (
    <div className="py-12 bg-white">
      <RightLeft
        title="Business-Grade VPN in Nepal for Growing Teams and Remote Work"
        image="/revamp/nord-vpn/data_leaks.png"
        alt="Business-Grade VPN in Nepal for Growing Teams and Remote Work"
        des="NordVPN offers enterprise-level VPN solutions designed to protect your digital business. With features like dedicated IPs, centralized user management, and globally distributed servers, your organization can stay secure and compliant. Whether you're an individual, a startup, or an established business, NordVPN in Nepal will make it secure."
        buttonName="WhatsApp Now"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        subtitle="Protect your Business in an all round manner"
        // Passing custom styles cleanly down to make it pop exactly like the image references
        buttonBg="bg-[#E53E29] hover:bg-[#cc3724]" 
        subtitleclassName="text-[#3E5FFF] font-semibold"
        iconColor ="#0B5CFF"
        points={[
          { point: "AES-256 encryption for top-tier data security" },
          { point: "Centralized admin panel for easy user management" },
          { point: "Activity logs & controls (without compromising user privacy)" },
        ]}
      />
    </div>
  );
}

export default Optimize;