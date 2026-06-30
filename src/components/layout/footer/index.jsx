import { cn } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";

const footerSections = [
  {
    groups: [
      {
        heading: "About Nest Nepal",
        links: [
          { label: "About Us", href: "/about" },
          { label: "Careers", href: "/career" },
          { label: "Contact Us", href: "/contact" },
          { label: "Nest Nepal Blog", href: "/blog" },
        ],
      },
      {
        heading: "Partners",
        links: [
          {
            label: "Google partner in Nepal",
            href: "/google-partner-in-nepal/",
          },
          {
            label: "Microsoft Partner in Nepal",
            href: "/microsoft-partner-in-nepal/",
          },
          { label: "Zoom Partner in Nepal", href: "/zoom-partner-in-nepal/" },
          { label: "AWS Partner in Nepal", href: "/aws-partner-in-nepal/" },
          { label: "Zoho Partner in Nepal", href: "/zoho-partner-in-nepal/" },
          {
            label: "Nord VPN Partner in Nepal",
            href: "/nord-vpn-partner-in-nepal/",
          },
        ],
      },
    ],
  },
  {
    groups: [
      {
        heading: "Cloud Services",
        links: [
          { label: "Google Workspace", href: "/g-suite" },
          { label: "Zoho Workplace", href: "/zoho" },
          { label: "Zoho Mail", href: "/zoho-mail" },
          { label: "Zoom", href: "/zoom" },
          { label: "Zoho CRM", href: "/zoho-crm" },
          { label: "Bigin by Zoho", href: "/zoho-bigin" },
          { label: "Google Cloud Console", href: "/google-cloud" },
          { label: "AWS Services", href: "/aws" },
        ],
      },
    ],
  },
  {
    groups: [
      {
        heading: "Hosting",
        links: [
          { label: "Web Hosting in Nepal", href: "/web-hosting" },
          { label: "Cloud Hosting in Nepal", href: "/cloud-hosting" },
          {
            label: "Wordpress Hosting in Nepal",
            href: "/wordpress-hosting-in-nepal",
          },
          {
            label: "eCommerce Hosting in Nepal",
            href: "/ecommerce-hosting-in-nepal",
          },
          {
            label: "NodeJS Hosting in Nepal",
            href: "/nodejs-hosting-in-nepal",
          },
          {
            label: "Python Hosting in Nepal",
            href: "/python-hosting-in-nepal",
          },
          {
            label: "Django Hosting in Nepal",
            href: "/python-hosting-in-nepal",
          },
          {
            label: "Tomcat Hosting in Nepal",
            href: "/tomcat-hosting-in-nepal",
          },
          { label: "Business Hosting in Nepal", href: "/business" },
          { label: "Reseller Hosting in Nepal", href: "/reseller-hosting" },
        ],
      },
    ],
  },
  {
    groups: [
      {
        heading: "Domain",
        links: [
          {
            label: "My Domains",
            href: "https://myaccount.nestwebhost.com/clientarea.php?action=domains",
          },
          { label: "Register New Domain", href: "/domains" },
          {
            label: "Transfer Domain to us",
            href: "https://myaccount.nestwebhost.com/cart.php?a=add&domain=transfer",
          },
          {
            label: "Domain Registration in Nepal",
            href: "https://myaccount.nestwebhost.com/cart/domain/renew",
          },
        ],
      },
      {
        heading: "Microsoft",
        links: [
          { label: "Microsoft Office 365", href: "/microsoft-office-365" },
          { label: "Microsoft Copilot", href: "/microsoft-copilot-in-nepal" },
          {
            label: "Microsoft Power BI in Nepal",
            href: "/microsoft-power-bi-in-nepal",
          },
          { label: "Microsoft LTSC", href: "/microsoft-office-ltsc" },
          {
            label: "Microsoft Defender in Nepal",
            href: "/microsoft-defender-in-nepal",
          },
          { label: "Microsoft Azure", href: "/microsoft-azure" },
        ],
      },
    ],
  },
  {
    groups: [
      {
        heading: "Account",
        links: [
          {
            label: "My Products",
            href: "https://myaccount.nestwebhost.com/clientarea.php?action=services",
          },
          {
            label: "Renewals & Billing",
            href: "https://myaccount.nestwebhost.com/clientarea.php?action=invoices",
          },
          {
            label: "Create Account",
            href: "https://myaccount.nestwebhost.com/clientarea.php",
          },
        ],
      },
      {
        heading: "VPS",
        links: [
          {
            label: "Nepal Based VPS Hosting",
            href: "/nepal-based-vps-hosting",
          },
          { label: "International VPS Hosting", href: "/vps-hosting" },
          { label: "Windows VPS Hosting", href: "/window-vps" },
        ],
      },
      {
        heading: "VPN",
        links: [{ label: "Nord VPN in Nepal", href: "/nord-vpn-in-nepal" }],
      },
    ],
  },
  {
    groups: [
      {
        heading: "Help",
        links: [
          {
            label: "Knowledgebase",
            href: "https://myaccount.nestwebhost.com/knowledgebase",
          },
          {
            label: "Support Ticket",
            href: "https://myaccount.nestwebhost.com/supporttickets.php",
          },
          { label: "Call Us", href: "tel:+977-9815111199" },
          { label: "Sitemap", href: "/sitemap" },
          {
            label: "Report Abuse",
            href: "https://myaccount.nestwebhost.com/supporttickets.php",
          },
        ],
      },
      {
        heading: "Affiliate Program",
        links: [{ label: "Join Now", href: "/affiliates" }],
      },
    ],
  },
];

const socialLinks = [
  {
    href: "https://www.facebook.com/nestnepalofficial",
    src: "/images/optimized/footer/facebook.svg",
    label: "Follow Nest Nepal on Facebook",
    ring: "focus:ring-blue-500",
  },
  {
    href: "https://www.instagram.com/nestnepal",
    src: "/images/optimized/footer/instagram.svg",
    label: "Follow Nest Nepal on Instagram",
    ring: "focus:ring-pink-500",
  },
  {
    href: "https://www.linkedin.com/company/nestnepalofficial/",
    src: "/images/optimized/footer/linkedin.svg",
    label: "Follow Nest Nepal on LinkedIn",
    ring: "focus:ring-blue-600",
  },
  {
    href: "https://www.tiktok.com/@nestnepalofficial",
    src: "/images/optimized/footer/tiktok.svg",
    label: "Follow Nest Nepal on TikTok",
    ring: "focus:ring-black",
  },
];

const paymentGateways = [
  { src: "/temp/payment5.png", alt: "Esewa" },
  { src: "/temp/payment6.png", alt: "FonePay" },
  { src: "/temp/payment7.png", alt: "Khalti" },
  { src: "/temp/payment8.png", alt: "Bank Transfer" },
  { src: "/temp/payment9.png", alt: "Paypal" },
];

const legalLinks = [
  { label: "Terms of Service", href: "/terms-of-service/" },
  { label: "Privacy Policy", href: "/privacy-policy/" },
  { label: "Refund", href: "/refund-policy/" },
];

const isExternal = (href) =>
  href.startsWith("https://") || href.startsWith("http://");

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      aria-label="Site footer"
      className="w-full text-gray-300 py-6 md:py-10 lg:py-10 relative overflow-x-clip bg-cover md:rounded-t-xl bg-[radial-gradient(186.47%_128.92%_at_50%_50%,#0953A8_0%,#042142_100%)]"
    >
      <section aria-label="Footer branding and navigation">
        {/* Logo */}
        <div className="container mt-4 pb-6 md:pb-10 lg:pb-14 grid gap-6 lg:grid-cols-2">
          <Link
            href="/"
            aria-label="Nest Nepal — go to homepage"
            title="Nest Nepal Homepage"
          >
            <img
              src="https://res.cloudinary.com/dltfmxs9j/image/upload/v1782462567/Nest-Nepal-Title-dark-1080x216_1_rlripi.png"
              alt="Nest Nepal logo"
              title="Nest Nepal — Web Hosting in Nepal"
              aria-label="Nest Nepal logo"
              className="w-64 h-auto object-contain"
              loading="lazy"
              width={192}
              height={48}
            />
          </Link>
          <div className="flex items-center justify-start lg:justify-end gap-4">
            <p className="text-white tracking-[0.6px] text-[16px] hidden md:block">
              Your Solutions Delivered with Nest Nepal
            </p>
          </div>
        </div>

        {/* Main nav grid */}
        <nav
          aria-label="Footer navigation"
          className="container py-3 grid griddd-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:flex justify-between gap-8 xl:gap-10 relative"
        >
          {footerSections?.map((section, sIdx) => (
            <div key={sIdx} className="flex flex-col gap-x-4 gap-y-8">
              {section.groups?.map((group) => (
                <div key={group.heading}>
                  <h3 className="text-[16px] font-bold mb-4 text-white tracking-[0.8px]">
                    {group.heading}
                  </h3>
                  <ul className="flex flex-col gap-2 md:gap-3">
                    {group.links?.map((link) => (
                      <li key={link.label} className="w-fit">
                        <Link
                          href={link.href}
                          aria-label={link.label}
                          className="text-gray-300 w-fit! group text-[14px] hover:text-white transition-colors duration-200 tracking-[0.6px]"
                          {...(isExternal(link.href)
                            ? { target: "_blank", rel: "noopener noreferrer" }
                            : {})}
                        >
                          {link.label}
                          {/* composited scaleX instead of width animation */}
                          <div className="h-px bg-white mt-px origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          ))}
        </nav>

        {/* Decorative footer text graphic */}
        <div className="container">
          <div className="min-h-52.5 relative mt-12 hidden md:block">
            <Image
              src="/images/optimized/footer/footer_text.png"
              alt=""
              aria-hidden="true"
              fill
              loading="lazy"
              sizes="(max-width: 1536px) 100vw, 1536px"
              className="2xl:w-[1650px] mx-auto object-contain"
            />
          </div>
        </div>

        {/* Bottom bar */}
        <section
          aria-label="Payment methods, social links and legal"
          className="container pt-6 grid lg:grid-cols-10 gap-8 items-end"
        >
          <div className="flex-col space-y-4 text-[14px] lg:col-span-6 leading-5 text-white border-t md:border-t-0 border-gray-100 pt-5 md:pt-0">
            <div className="col-span-5">
              <p className="text-base" id="payment-gateways-label">
                Payment Gateways
              </p>
              <div
                className="flex items-center gap-2 mt-4"
                role="list"
                aria-labelledby="payment-gateways-label"
              >
                {paymentGateways.map(({ src, alt }) => (
                  <div key={src} role="listitem" title={alt}>
                    <Image
                      src={src}
                      height={60}
                      width={70}
                      alt={alt}
                      title={alt}
                      aria-label={`Accepted payment: ${alt}`}
                      loading="lazy"
                      className="rounded"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-col items-start lg:items-end justify-start gap-3 md:gap-4">
            {/* Social links */}
            <div className="flex items-center justify-start lg:justify-end gap-4">
              <p className="text-white tracking-[0.6px] text-[16px] hidden md:block">
                Social Links
              </p>
              {socialLinks?.map(({ href, src, label, ring }) => (
                <Link
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  title={label}
                  className={cn(
                    "hover:opacity-60 transition-opacity duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 rounded",
                    ring,
                  )}
                >
                  <Image
                    src={src}
                    width={22}
                    height={22}
                    alt={label}
                    loading="lazy"
                    className="object-contain"
                  />
                </Link>
              ))}
            </div>

            {/* Legal links */}
            <nav
              aria-label="Legal"
              className="flex items-center gap-5 font-medium text-[14px] text-white"
            >
              {legalLinks?.map(({ label, href }) => (
                <Link
                  key={href}
                  href={href}
                  aria-label={label}
                  className="hover:text-white transition-colors duration-200 tracking-[0.5px]"
                >
                  {label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Copyright */}
          <div className="lg:col-span-10 flex gap-4 items-center flex-wrap justify-between">
            <p className="text-left leading-[160%] tracking-[0.3px]">
              © 2018-{currentYear} Nest Nepal – Launch, grow, and succeed
              online, supported by AI that puts the power in your hands.
            </p>
            <p>Prices are listed without VAT</p>
          </div>
        </section>
      </section>
    </footer>
  );
}

export default Footer;
