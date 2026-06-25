
import Image from "next/image";
import Link from "next/link";


const infoCardsData = [
  {
    imageSrc: "/revamp/domains/one.webp", // Replace with your actual asset path
    altText: "What is domain illustration",
    title: "What is domain?",
    description: "A domain name is your unique digital address on the internet that visitors type into web browsers to find and open your website. ",
  },
  {
    imageSrc: "/revamp/domains/two.webp", // Replace with your actual asset path
    altText: "Domain transfer illustration",
    title: "How do I transfer my domain?",
    description: "Unlock your domain at your current registrar, get the EPP code and submit it to your new provider to transfer the domain.",
    linkText: "Domain transfer",
    linkHref: "https://myaccount.nestwebhost.com/cart.php?a=add&domain=transfer",
  },
  {
    imageSrc: "/revamp/domains/three.webp", // Replace with your actual asset path
    altText: "Hosting and domain integration illustration",
    title: "How to host a domain?",
    description: "Connect your domain to a web hosting server by updating your nameservers to point directly to your active  hosting provider.",
  },
];

function DomainKnowledgeSection() {
  return (
    <div className="bg-white py-12 pt-4">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Section Heading */}
        <div className="text-center mb-12 md:mb-16">
          <h2
            className={
              "text-3xl md:text-[44px] font-bold tracking-tight text-black leading-tight " 
            }
          >
            Things You Need to Know 
          </h2>
        </div>

        {/* Info Cards Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {infoCardsData.map((card, index) => (
            <div key={index} className="flex flex-col group">
              {/* Graphic container with matching background/aspect ratio */}
              <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden mb-6 bg-linear-to-b from-[#0B2558] to-[#0D4AA6]">
                <Image
                  src={card.imageSrc}
                  alt={card.altText}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-102"
                />
              </div>

              {/* Text content details */}
              <div className="flex flex-col flex-grow">
                <h3 className="text-xl md:text-2xl font-bold text-black mb-3">
                  {card.title}
                </h3>
                <p className="text-[#4A4A4A] text-[15px] leading-relaxed mb-4">
                  {card.description}
                </p>

                {/* Conditional external link with arrow icon */}
                {card.linkText && card.linkHref && (
                  <Link
                    href={card.linkHref}
                    className="inline-flex items-center gap-1.5 text-black font-semibold text-[15px] hover:underline"
                  >
                    {card.linkText}
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25"
                      />
                    </svg>
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default DomainKnowledgeSection;