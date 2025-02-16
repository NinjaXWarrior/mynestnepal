import LeftRight from "@/components/reusables/universal/LeftRight";
import RightLeft from "@/components/reusables/universal/RightLeft";

function optimize() {
  return (
    <div className="my-12">
      <LeftRight
        title="Experience the Power of Microsoft Windows"
        image="/images/mswindow/leftright.svg"
        alt="Optimized Hosting"
        des="Unleash remarkable speed, responsiveness, and efficiency with Microsoft Windows.Enjoy seamless performance across work, play, and entertainment, with intuitive features and broad compatibility across devices and software."
        buttonName="WhatsApp Now"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        subtitle="Optimized Hosting"
        points={[
          {
            point:
              "Enjoy fast and reliable performance for multitasking and productivity.",
          },
          {
            point:
              "Navigate easily with a user-friendly interface and customizable settings.",
          },
          {
            point:
              "Ensure compatibility with a wide range of apps and devices.",
          },
          {
            point: 
            "Stay up to date with seamless and automatic system updates.",
          },
        ]}
      />
      <RightLeft
        title="Protect Your System with Advanced Security"
        image="/images/mswindow/rightleft.svg"
        alt="Empowering Innovation with Microsoft Azure"
        des="Designed to safeguard your system with robust security features like built-in antivirus, firewall, and data encryption, ensuring protection against external threats. Stay secure from ransomware, malware, and cyber threats with advanced tools and regular security updates."
        buttonName="WhatsApp Now"
        link="https://api.whatsapp.com/send?phone=9779815111199"
        subtitle="Optimized Hosting"
        points={[
          {
            point:
              "Protect your system with built-in antivirus against viruses and malware.",
          },
          {
            point:
              "Block unauthorized access with robust and secure firewall protection.",
          },
          {
            point:
              "Keep sensitive data private with advanced encryption technology.",
          },
          {
            point: "Stay ahead of threats with regular and automatic security updates.",
          },
        ]}
      />
    </div>
  );
}

export default optimize;
