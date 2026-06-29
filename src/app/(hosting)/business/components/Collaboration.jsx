import Image from "next/image";
import HostingandDomain from "./HostingandDomain";

const DEFAULT_PLANS = [
  {
    id: 'zoom',
    title: 'Zoom',
    description: 'Turn your words into a new website or web app with Hostinger Horizons. All it takes is a simple AI prompt. No code, no technical jargon – instant results. Turn your words into a new website or web app with Hostinger Horizons. All it takes is a simple AI prompt. No code, no technical jargon – instant results.',
    icon: <Image src="/revamp/business/zoom.svg" alt="Feature Icon" width={30} height={30} className="object-contain p-0.5" />,
    buttonText: 'Check Plans',
    visualElement: (
      <div className="w-full h-full flex flex-wrap items-center justify-center gap-4 p-6 relative">
        <div className="absolute top-5 left-8 bg-white p-1 rounded-xl shadow-md w-12 h-12 flex items-center justify-center">
          <Image src="/revamp/business/onenote.svg" alt="Feature Icon" width={30} height={30} className="object-contain" />
        </div>
        <div className="absolute bottom-24 left-44 bg-white p-1 rounded-xl shadow-md w-12 h-12 flex items-center justify-center">
          <Image src="/revamp/business/powerpoint.svg" alt="Feature Icon" width={30} height={30} className="object-contain" />
        </div>
        <div className="absolute bottom-6 left-12 bg-white p-1 rounded-xl shadow-md w-12 h-12 flex items-center justify-center">
          <Image src="/revamp/business/defender.svg" alt="Feature Icon" width={30} height={30} className="object-contain" />
        </div>
        <div className="absolute top-6 right-30 bg-white p-1 rounded-xl shadow-md w-12 h-12 flex items-center justify-center">
          <Image src="/revamp/business/word.svg" alt="Feature Icon" width={30} height={30} className="object-contain" />
        </div>
        <div className="absolute bottom-6 right-40 bg-white p-1 rounded-xl shadow-md w-12 h-12 flex items-center justify-center">
          <Image src="/revamp/business/teams.svg" alt="Feature Icon" width={30} height={30} className="object-contain" />
        </div>
        <div className="absolute top-13 right-12 bg-white p-1 rounded-xl shadow-md w-12 h-12 flex items-center justify-center">
          <Image src="/revamp/business/excel.svg" alt="Feature Icon" width={30} height={30} className="object-contain" />
        </div>
        <div className="absolute bottom-6 right-12 bg-white p-1 rounded-xl shadow-md w-12 h-12 flex items-center justify-center">
          <Image src="/revamp/business/onenote.svg" alt="Feature Icon" width={30} height={30} className="object-contain" />
        </div>
      </div>
    ),
    visualClassName: "bg-gradient-to-br from-blue-50/50 to-indigo-50/40 border border-slate-100/50"
  },
  {
    id: 'nordvpn',
    title: 'Nord VPN',
    description: 'Turn your words into a new website or web app with Hostinger Horizons. All it takes is a simple AI prompt. No code, no technical jargon – instant results. Turn your words into a new website or web app with Hostinger Horizons. All it takes is a simple AI prompt. No code, no technical jargon – instant results.',
    icon: <Image src="/revamp/business/nordvpn.svg" alt="Feature Icon" width={30} height={30} className="object-contain p-0.5" />,
    buttonText: 'Check Plans',
    visualElement: (
      <div className="w-full h-full flex flex-wrap items-center justify-center gap-4 p-6 relative">
        <div className="absolute top-5 left-8 bg-white p-1 rounded-xl shadow-md w-12 h-12 flex items-center justify-center">
          <Image src="/revamp/business/wordpress.svg" alt="Feature Icon" width={30} height={30} className="object-contain" />
        </div>
        <div className="absolute bottom-24 left-44 bg-white p-1 rounded-xl shadow-md w-12 h-12 flex items-center justify-center">
          <Image src="/revamp/business/nodejs.svg" alt="Feature Icon" width={30} height={30} className="object-contain" />
        </div>
        <div className="absolute bottom-6 left-12 bg-white p-1 rounded-xl shadow-md w-12 h-12 flex items-center justify-center">
          <Image src="/revamp/business/tomcat.svg" alt="Feature Icon" width={30} height={30} className="object-contain" />
        </div>
        <div className="absolute top-6 right-30 bg-white p-1 rounded-xl shadow-md w-12 h-12 flex items-center justify-center">
          <Image src="/revamp/business/ecommerce.svg" alt="Feature Icon" width={30} height={30} className="object-contain" />
        </div>
        <div className="absolute bottom-6 right-40 bg-white p-1 rounded-xl shadow-md w-12 h-12 flex items-center justify-center">
          <Image src="/revamp/business/teams.svg" alt="Feature Icon" width={30} height={30} className="object-contain" />
        </div>
        <div className="absolute top-13 right-12 bg-white p-1 rounded-xl shadow-md w-12 h-12 flex items-center justify-center">
          <Image src="/revamp/business/house.svg" alt="Feature Icon" width={30} height={30} className="object-contain" />
        </div>
        <div className="absolute bottom-6 right-12 bg-white p-1 rounded-xl shadow-md w-12 h-12 flex items-center justify-center">
          <Image src="/revamp/business/cloud.svg" alt="Feature Icon" width={30} height={30} className="object-contain" />
        </div>
      </div>
    ),
    visualClassName: "bg-gradient-to-br from-blue-50/50 to-indigo-50/40 border border-slate-100/50"
  }
];


const Collaboration = () => {
  return (
    <>
      <HostingandDomain
        title="Collaboration and Security"
        brandText=""
        plans={DEFAULT_PLANS}
      />
    </>
  );
};

export default Collaboration;