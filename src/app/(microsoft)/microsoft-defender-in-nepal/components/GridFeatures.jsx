import LeftRight from "@/components/reusables/universal/LeftRight";
import RightLeft from "@/components/reusables/universal/RightLeft";

export default function GridFeatures() {
  return (
    <div className="my-12 mt-24">
      <RightLeft
        title="Enterprise-Grade Security for Growing Teams"
        image="/revamp/defender/right.webp"
        alt="Office LSTC 2024’s Full Offline Access"
        des="Choose reliable cybersecurity built to protect consistent business environments, remote offices, and regulated computers. Easily manage security setups across your entire hardware network."
        buttonName="WhatsApp Now"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        subtitle="Managed Security Licensing"
        points={[
          {
            point: "Deploy advanced antivirus with zero configuration changes",
          },
          {
            point: "Scale security licenses as your business grows",
          },
          {
            point: "Manage security policies across all devices from one place",
          },

        ]}
        buttonBg="bg-gradient-to-l from-[#0078D4] to-[#8176F0]"
        iconColor="#0078D4"
        imageContainerClass="bg-gradient-to-bl! from-[#93c5fd]  to-[#fbcfe8]  w-fulln max-w-full! h-full p-4 rounded-xl overflow-hidden max-h-full! lg:min-h-[500px]! flex "
      />
      <LeftRight
        title="Uninterrupted Protection with Real-Time Threat Defense"
        image="/revamp/defender/leftt.webp"
        alt="LSTC 2024"
        des="Stay secure with Microsoft Defender, which protects your business even during connectivity issues by blocking malware, detecting threats in real time, and responding automatically for continuous defense."
        buttonName="Learn More"
        link="/microsoft-partner-in-nepal"
        subtitle="Work Without Disruptions"
        points={[
          {
            point:
              "Stay protected even without internet connectivity",
          },
          {
            point: "Secure sensitive data on local devices",
          },
          {
            point:
              "Control security without unwanted updates",
          },

        ]}
        buttonBg="bg-gradient-to-l from-[#0078D4] to-[#8176F0]"
        iconColor="#0078D4"
        imageContainerClass="bg-gradient-to-bl! from-[#93c5fd]  to-[#fbcfe8]  w-fulln max-w-full! h-full p-4 rounded-xl overflow-hidden max-h-full! lg:min-h-[500px]! flex " />

    </div>
  );
}

