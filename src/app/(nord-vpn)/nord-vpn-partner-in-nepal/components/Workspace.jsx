import RightLeft from "@/components/reusables/universal/RightLeft";

function Optimize() {
  return (
    <div className="py-12 bg-white">
      <RightLeft
        title="Complete Online Protection for Every Device"
        image="/revamp/nord-vpn/data_leaks.png"
        alt="Business-Grade VPN in Nepal for Growing Teams and Remote Work"
        des="Every time you connect to public Wi-Fi or browse the web, your personal data is at risk. Hackers, advertisers, and even your internet service provider can track what you do online. NordVPN encrypts your connection and protects your privacy so you can browse, work, and stream without worry."
        buttonName="WhatsApp Now"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        subtitle="Online Privacy & Security"
        // Passing custom styles cleanly down to make it pop exactly like the image references
        buttonBg="bg-[#E53E29] hover:bg-[#cc3724]" 
        subtitleclassName="text-[#3E5FFF] font-semibold"
        iconColor ="#0B5CFF"
        points={[
          { point: "Encrypts your internet traffic with bank-grade AES-256 security" },
          { point: "Blocks malware, phishing sites, and intrusive ads automatically" },
          { point: "Covers up to 10 devices including phones, laptops, and routers" },
        ]}
      />
    </div>
  );
}

export default Optimize;