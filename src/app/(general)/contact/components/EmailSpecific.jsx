import Link from "next/link";

export default function EmailSpecific() {
  const cards = [
    {
      title: "24/7 Expert Support",
      email: "contact@nestnepal.com.np",
      description:
        "Get round-the-clock assistance from our Nepali hosting experts whether it's a quick fix or a full setup.",
    },
    {
      title: "Fast Response Time",
      email: "contact@nestnepal.com.np",
      description:
        "Our support team responds quickly across chat, email, and ticket systems to keep your website running smoothly.",
    },
    {
      title: "Local Nepali Team",
      email: "contact@nestnepal.com.np",
      description:
        "Talk to real experts based in Nepal who know the local market, challenges, and hosting requirements.",
    },
    {
      title: "Secure & Reliable Help",
      email: "contact@nestnepal.com.np",
      description:
        "Every interaction with us is safe, encrypted, and handled with complete confidentiality.",
    },
    {
      title: "Multiple Ways to Connect",
      email: "support@nestnepal.com.np",
      description:
        "Live chat, email, phone call, or support ticket, reach us however you’re most comfortable.",
    },
    {
      title: "Guidance for Every Stage",
      email: "sales@nestnepal.com.np",
      description:
        "Whether you’re launching your first website or scaling your online presence, our team walks you through every step",
    },
  ];

  return (
    <div className="container bg-white flex items-center justify-center py-12 md:py-24">
      <div className="container">
        {/* Header */}
        <div className="text-left md:text-center mb-14">
          <h2 className="heading2 mb-4 leading-[110%]  mx-auto max-w-3xl">
            Why Customers Trust Nest Nepal for Hosting & Help
          </h2>
          <p className="paragraph max-w-3xl mx-auto leading-relaxed text-[#1D1E20]">
            We believe people do their best work when challenged and
            appreciated. For press, business, legal, or technical inquiries
            about Nest Nepal’s web hosting and cloud services, email the
            relevant team.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {cards.map((card, i) => (
            <Link
              key={i}
              href={`mailto:${card.email}`}
              className="group relative block bg-[#F3F3F3] md:bg-white md:border border-gray-300 rounded-3xl px-4 sm:px-6 py-10 hover:shadow-md hover:border-gray-300 hover:bg-[#0953A8]  transition-all duration-300 cursor-pointer min-h-[210px]"
            >
              {/* Arrow */}
              <div className="absolute top-5 right-5 text-gray-600 group-hover:text-gray-50!  transition-colors duration-200">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="7" y1="17" x2="17" y2="7" />
                  <polyline points="7 7 17 7 17 17" />
                </svg>
              </div>

              <h3 className="font-bold text-[#000000] text-[24px] group-hover:text-white mb-4 leading-[110%] ">
                {card.title}
              </h3>

              <p className="text-[#6D6D6D] text-[18px] group-hover:text-white leading-[130%]">
                {card.description}{" "}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
