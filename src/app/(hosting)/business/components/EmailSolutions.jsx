import Image from "next/image";
import HostingandDomain from "./HostingandDomain";

const DEFAULT_PLANS = [
  {
    id: 'google-workspace',
    title: 'Google Workspace',
    description: 'Turn your words into a new website or web app with Hostinger Horizons. All it takes is a simple AI prompt. No code, no technical jargon – instant results. Turn your words into a new website or web app with Hostinger Horizons. All it takes is a simple AI prompt. No code, no technical jargon – instant results.',
    icon: <Image src="/revamp/business/google.svg" alt="Feature Icon" width={30} height={30} className="object-contain p-0.5" />,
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
    id: 'microsoft-365',
    title: 'Microsoft 365',
    description: 'Turn your words into a new website or web app with Hostinger Horizons. All it takes is a simple AI prompt. No code, no technical jargon – instant results. Turn your words into a new website or web app with Hostinger Horizons. All it takes is a simple AI prompt. No code, no technical jargon – instant results.',
    icon: <Image src="/revamp/business/microsoft-365.svg" alt="Feature Icon" width={30} height={30} className="object-contain p-0.5" />,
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
    id: 'zoho-mail',
    title: 'Zoho Mail',
    description: 'Turn your words into a new website or web app with Hostinger Horizons. All it takes is a simple AI prompt. No code, no technical jargon – instant results. Turn your words into a new website or web app with Hostinger Horizons. All it takes is a simple AI prompt. No code, no technical jargon – instant results.',
    icon: <Image src="/revamp/business/zoho-mail.svg" alt="Feature Icon" width={30} height={30} className="object-contain p-0.5" />,
    buttonText: 'Check Plans',
    visualElement: (
      <div className="relative w-full h-full min-h-[180px]">
        <Image
          src="/revamp/business/countries.webp"
          alt="Global Server Map"
          fill
          priority
          className="object-cover"
        />
      </div>
    ),
    visualClassName: "bg-slate-50/30"
  }
];


const EmailSolutions = () => {
  return (
    <>
      <HostingandDomain
        title="Email Solutions"
        brandText=""
        plans={DEFAULT_PLANS}
      />
    </>
  );
};

export default EmailSolutions;