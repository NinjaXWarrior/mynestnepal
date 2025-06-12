import LeftRight from "@/components/reusables/universal/LeftRight";
import RightLeft from "@/components/reusables/universal/RightLeft";

function optimize() {
  return (
    <div className="my-12">
      <LeftRight
        title="Enterprise-Grade Cybersecurity with Microsoft Defender"
        image="/images/optimized/defender/leftright.png"
        alt="Enterprise-Grade Cybersecurity with Microsoft Defender"
        des="Safeguard your organization with Microsoft Defender, an all-in-one threat protection solution, delivered by Nest Nepal’s certified experts. We help you prevent, detect, and respond to cyber threats across endpoints, cloud, identities, and collaboration tools with ease."
        buttonName="WhatsApp Now"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        subtitle="Collaborate with Ease and Security"
        points={[
          {
            point: "Advanced threat protection for devices, emails, and cloud",
          },
          {
            point: "Real-time detection and AI-driven automated response",
          },
          {
            point:
              "Ransomware recovery, endpoint security, and vulnerability management",
          },
          {
            point: "Simplified deployment with expert onboarding and licensing",
          },
        ]}
      />
      <RightLeft
        title="Secure Productivity Across Microsoft 365"
        image="/images/optimized/defender/rightleft.png"
        alt="Secure Productivity Across Microsoft 365"
        des="Nest Nepal enables businesses in Nepal to create secure, high-performing work environments by integrating Microsoft Defender with Microsoft 365. From communication tools to cloud storage, we ensure every layer of your digital workspace is protected."
        buttonName="WhatsApp Now"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        subtitle="Empower Your Team with Office 365"
        points={[
          {
            point:
              "Protect Teams, Outlook, SharePoint, and OneDrive from threats",
          },
          {
            point: "Manage and secure devices using Microsoft Intune",
          },
          {
            point: "Strengthen identity security with Microsoft Entra ID",
          },
          {
            point:
              "Stay informed with monthly threat reports and security summaries",
          },
        ]}
      />
    </div>
  );
}

export default optimize;
