const SEOSchema = () => {
  const homepageSchema = () => {
    return {
      __html: `
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What is NordVPN, and how can it help my business in Nepal?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "NordVPN is a secure virtual private network (VPN) solution that encrypts your internet traffic and protects your data online. For businesses in Nepal, it ensures secure remote access, protection against cyber threats, and enables safe work-from-home environments."
      }
    },
    {
      "@type": "Question",
      "name": "Can I buy a NordVPN license through Nest Nepal?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Nest Nepal is a trusted NordVPN partner offering official monthly and yearly plans in Nepal. We provide local support, fast delivery, and easy payment options, including eSewa."
      }
    },
    {
      "@type": "Question",
      "name": "Why should I choose NordVPN over free VPNs or browser extensions?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Unlike free VPNs or browser extensions that often compromise privacy and limit bandwidth, NordVPN offers fast speeds, strong encryption, a no-log policy, and access to over 6,000 servers in 60+ countries."
      }
    },
    {
      "@type": "Question",
      "name": "How much does NordVPN cost in Nepal?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "NordVPN pricing in Nepal depends on the subscription duration. Nest Nepal offers competitive rates in NPR, with occasional discounts and full support for account setup."
      }
    },
    {
      "@type": "Question",
      "name": "Can I use NordVPN for Netflix and other streaming services in Nepal?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, NordVPN is ideal for streaming. It bypasses geo-restrictions on platforms like Netflix, Hulu, and BBC iPlayer using high-speed servers optimized for streaming from Nepal."
      }
    },
    {
      "@type": "Question",
      "name": "Is NordVPN suitable for companies and large businesses in Nepal?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. NordVPN supports secure access for companies, remote teams, and enterprise use. Nest Nepal offers custom packages, office VPN setup, and user management support."
      }
    },
    {
      "@type": "Question",
      "name": "Does NordVPN support secure access for gaming or torrenting?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Absolutely. NordVPN offers low latency, DDoS protection, and P2P support—perfect for gamers and torrent users in Nepal."
      }
    },
    {
      "@type": "Question",
      "name": "What devices are compatible with NordVPN?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "NordVPN works on Windows, Mac, Linux, Android, iOS, Chrome, Brave, routers, and even IoT devices. Nest Nepal supports full device setup and multi-device access."
      }
    },
    {
      "@type": "Question",
      "name": "Can I get a free trial or demo of NordVPN?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, NordVPN offers a 7-day mobile trial and a 30-day money-back guarantee. Nest Nepal can assist with activation and support."
      }
    },
    {
      "@type": "Question",
      "name": "How does NordVPN ensure internet security and privacy?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "NordVPN uses military-grade encryption, DNS leak protection, Double VPN, and CyberSec to keep your data and identity safe online."
      }
    },
    {
      "@type": "Question",
      "name": "What are NordVPN’s key features that make it stand out?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "NordVPN includes secure servers in 60+ countries, no-logs policy, split tunneling, kill switch, dedicated IP, and Threat Protection with Meshnet—fully supported by Nest Nepal."
      }
    },
    {
      "@type": "Question",
      "name": "Can I integrate NordVPN into my business network or office setup?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Nest Nepal helps configure NordVPN across routers, devices, and teams for secure remote work and network management."
      }
    },
    {
      "@type": "Question",
      "name": "How do I pay for NordVPN in Nepal?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "You can pay through Nest Nepal using eSewa, Khalti, or bank transfer in NPR. We offer local invoices and instant license activation."
      }
    },
    {
      "@type": "Question",
      "name": "Does NordVPN work with DNS tools or proxies?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, NordVPN supports SmartDNS, custom DNS like 1.1.1.1, and proxy configurations for customized security setups."
      }
    },
    {
      "@type": "Question",
      "name": "How do I get started with NordVPN through Nest Nepal?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Contact Nest Nepal to choose a plan, activate your NordVPN account, and secure your devices. We offer local support for personal, business, and streaming users."
      }
    }
  ]
}
      `,
    };
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={homepageSchema()}
      key="product-jsonld"
    />
  );
};

export default SEOSchema;
