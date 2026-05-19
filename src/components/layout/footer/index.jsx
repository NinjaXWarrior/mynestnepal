
import { cn } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";

// ─── Data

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
        heading: "Affiliate Program",
        links: [
          { label: "Join Now", href: "/affiliates" },
          // { label: "Resources", href: "/resources" },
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
          { label: "Adobe", href: "/adobe" },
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
            label: "Managed eCommerce Hosting",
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
          { label: "Hexnode ", href: "/hexnode-hosting" },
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
          {
            label: "Zoom Partners",
            href: "/zoom-partners/",
          },
          {
            label: "Adobe Partners",
            href: "/adobe-partners/",
          },
        ],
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
    ],
  },
];

const socialLinks = [
  {
    href: "https://www.facebook.com/nestnepalofficial",
    src: <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
  <g clip-path="url(#clip0_5137_7979)">
    <path d="M20 10C20 4.47715 15.5229 0 10 0C4.47715 0 0 4.47715 0 10C0 14.9912 3.65684 19.1283 8.4375 19.8785V12.8906H5.89844V10H8.4375V7.79688C8.4375 5.29063 9.93047 3.90625 12.2146 3.90625C13.3084 3.90625 14.4531 4.10156 14.4531 4.10156V6.5625H13.1922C11.95 6.5625 11.5625 7.3334 11.5625 8.125V10H14.3359L13.8926 12.8906H11.5625V19.8785C16.3432 19.1283 20 14.9912 20 10Z" fill="white"/>
  </g>
  <defs>
    <clipPath id="clip0_5137_7979">
      <rect width="20" height="20" fill="white"/>
    </clipPath>
  </defs>
</svg>,
    label: "Follow us on Facebook",
    ring: "focus:ring-blue-500",
  },
  {
    href: "https://www.instagram.com/nestnepal",
    src: <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
  <g clip-path="url(#clip0_5137_7980)">
    <path d="M10 1.80078C12.6719 1.80078 12.9883 1.8125 14.0391 1.85937C15.0156 1.90234 15.543 2.06641 15.8945 2.20313C16.3594 2.38281 16.6953 2.60156 17.043 2.94922C17.3945 3.30078 17.6094 3.63281 17.7891 4.09766C17.9258 4.44922 18.0898 4.98047 18.1328 5.95312C18.1797 7.00781 18.1914 7.32422 18.1914 9.99219C18.1914 12.6641 18.1797 12.9805 18.1328 14.0313C18.0898 15.0078 17.9258 15.5352 17.7891 15.8867C17.6094 16.3516 17.3906 16.6875 17.043 17.0352C16.6914 17.3867 16.3594 17.6016 15.8945 17.7813C15.543 17.918 15.0117 18.082 14.0391 18.125C12.9844 18.1719 12.668 18.1836 10 18.1836C7.32813 18.1836 7.01172 18.1719 5.96094 18.125C4.98438 18.082 4.45703 17.918 4.10547 17.7813C3.64063 17.6016 3.30469 17.3828 2.95703 17.0352C2.60547 16.6836 2.39063 16.3516 2.21094 15.8867C2.07422 15.5352 1.91016 15.0039 1.86719 14.0313C1.82031 12.9766 1.80859 12.6602 1.80859 9.99219C1.80859 7.32031 1.82031 7.00391 1.86719 5.95312C1.91016 4.97656 2.07422 4.44922 2.21094 4.09766C2.39063 3.63281 2.60938 3.29688 2.95703 2.94922C3.30859 2.59766 3.64063 2.38281 4.10547 2.20313C4.45703 2.06641 4.98828 1.90234 5.96094 1.85937C7.01172 1.8125 7.32813 1.80078 10 1.80078ZM10 0C7.28516 0 6.94531 0.0117187 5.87891 0.0585938C4.81641 0.105469 4.08594 0.277344 3.45313 0.523438C2.79297 0.78125 2.23438 1.12109 1.67969 1.67969C1.12109 2.23438 0.78125 2.79297 0.523438 3.44922C0.277344 4.08594 0.105469 4.8125 0.0585938 5.875C0.0117188 6.94531 0 7.28516 0 10C0 12.7148 0.0117188 13.0547 0.0585938 14.1211C0.105469 15.1836 0.277344 15.9141 0.523438 16.5469C0.78125 17.207 1.12109 17.7656 1.67969 18.3203C2.23438 18.875 2.79297 19.2188 3.44922 19.4727C4.08594 19.7188 4.8125 19.8906 5.875 19.9375C6.94141 19.9844 7.28125 19.9961 9.99609 19.9961C12.7109 19.9961 13.0508 19.9844 14.1172 19.9375C15.1797 19.8906 15.9102 19.7188 16.543 19.4727C17.1992 19.2188 17.7578 18.875 18.3125 18.3203C18.8672 17.7656 19.2109 17.207 19.4648 16.5508C19.7109 15.9141 19.8828 15.1875 19.9297 14.125C19.9766 13.0586 19.9883 12.7188 19.9883 10.0039C19.9883 7.28906 19.9766 6.94922 19.9297 5.88281C19.8828 4.82031 19.7109 4.08984 19.4648 3.45703C19.2188 2.79297 18.8789 2.23438 18.3203 1.67969C17.7656 1.125 17.207 0.78125 16.5508 0.527344C15.9141 0.28125 15.1875 0.109375 14.125 0.0625C13.0547 0.0117188 12.7148 0 10 0Z" fill="white"/>
    <path d="M10 4.86328C7.16406 4.86328 4.86328 7.16406 4.86328 10C4.86328 12.8359 7.16406 15.1367 10 15.1367C12.8359 15.1367 15.1367 12.8359 15.1367 10C15.1367 7.16406 12.8359 4.86328 10 4.86328ZM10 13.332C8.16016 13.332 6.66797 11.8398 6.66797 10C6.66797 8.16016 8.16016 6.66797 10 6.66797C11.8398 6.66797 13.332 8.16016 13.332 10C13.332 11.8398 11.8398 13.332 10 13.332Z" fill="white"/>
    <path d="M16.5391 4.66016C16.5391 5.32422 16 5.85938 15.3398 5.85938C14.6758 5.85938 14.1406 5.32031 14.1406 4.66016C14.1406 3.99609 14.6797 3.46094 15.3398 3.46094C16 3.46094 16.5391 4 16.5391 4.66016Z" fill="white"/>
  </g>
  <defs>
    <clipPath id="clip0_5137_7980">
      <rect width="20" height="20" fill="white"/>
    </clipPath>
  </defs>
</svg>,
    label: "Follow us on Instagram",
    ring: "focus:ring-pink-500",
  },
  {
    href: "https://www.linkedin.com/company/nestnepalofficial/",
    src: <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
  <g clip-path="url(#clip0_5137_7981)">
    <path d="M18.5195 0H1.47656C0.660156 0 0 0.644531 0 1.44141V18.5547C0 19.3516 0.660156 20 1.47656 20H18.5195C19.3359 20 20 19.3516 20 18.5586V1.44141C20 0.644531 19.3359 0 18.5195 0ZM5.93359 17.043H2.96484V7.49609H5.93359V17.043ZM4.44922 6.19531C3.49609 6.19531 2.72656 5.42578 2.72656 4.47656C2.72656 3.52734 3.49609 2.75781 4.44922 2.75781C5.39844 2.75781 6.16797 3.52734 6.16797 4.47656C6.16797 5.42188 5.39844 6.19531 4.44922 6.19531ZM17.043 17.043H14.0781V12.4023C14.0781 11.2969 14.0586 9.87109 12.5352 9.87109C10.9922 9.87109 10.7578 11.0781 10.7578 12.3242V17.043H7.79688V7.49609H10.6406V8.80078H10.6797C11.0742 8.05078 12.043 7.25781 13.4844 7.25781C16.4883 7.25781 17.043 9.23438 17.043 11.8047V17.043Z" fill="white"/>
  </g>
  <defs>
    <clipPath id="clip0_5137_7981">
      <rect width="20" height="20" fill="white"/>
    </clipPath>
  </defs>
</svg>,
    label: "Follow us on LinkedIn",
    ring: "focus:ring-blue-600",
  },
  {
    href: "https://www.tiktok.com/@nestnepalofficial",
    src: <svg width="18" height="20" viewBox="0 0 18 20" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M18 8.20001C16.2305 8.2037 14.5046 7.66663 13.0661 6.66471V13.6498C13.0657 14.9434 12.659 16.2062 11.9005 17.269C11.1421 18.3319 10.0679 19.1442 8.82172 19.5975C7.57553 20.0507 6.21674 20.1231 4.92707 19.8051C3.6374 19.4871 2.47833 18.7938 1.60489 17.8179C0.731443 16.842 0.185261 15.6301 0.0393888 14.3442C-0.106483 13.0584 0.15491 11.7599 0.788609 10.6223C1.42231 9.48483 2.3981 8.56257 3.58548 7.97889C4.77286 7.39522 6.11523 7.17796 7.43304 7.35618V10.8683C6.83047 10.6838 6.18337 10.6892 5.58414 10.8837C4.98491 11.0781 4.46419 11.4517 4.09632 11.9511C3.72846 12.4504 3.53227 13.05 3.53576 13.6642C3.53926 14.2785 3.74225 14.8759 4.11577 15.3713C4.48929 15.8666 5.01422 16.2346 5.61563 16.4226C6.21703 16.6106 6.86415 16.609 7.46459 16.4181C8.06503 16.2272 8.58808 15.8568 8.95907 15.3596C9.33005 14.8624 9.53 14.264 9.53036 13.6498V0H13.0661C13.0641 0.290757 13.0896 0.581073 13.1424 0.867272C13.2654 1.50523 13.5208 2.1121 13.8932 2.6508C14.2655 3.18951 14.747 3.64873 15.308 4.00039C16.1067 4.51327 17.0429 4.78635 18 4.78562V8.20001Z" fill="white"/>
</svg>,
    label: "Follow us on tiktok",
    ring: "focus:ring-black",
  },
];

const legalLinks = [
  { label: "Legal", href: "/terms-of-service/" },
  { label: "Privacy Policy", href: "/privacy-policy/" },
  { label: "Refund", href: "/refund-policy/" },
];

// ─── Component 

function Footer() {
  return (
    <footer
      className="w-full text-gray-300 py-6 md:py-10 lg:py-12 relative rounded-t-xl overflow-x-clip"
      style={{
        background:
          "radial-gradient(124.47% 138.84% at 50% 50%, #0953A8 0%, #042142 100%)",
      }}
    >
      {/* Logo + Social */}
      <section className="container mt-4 pb-4 md:pb-10 lg:pb-14 grid gap-6 lg:grid-cols-2  ">
        <Link href="/home">
          <img
            src="/images/NestFooter.png"
            alt="Nest Nepal logo"
            className="w-48 h-auto object-contain"
            loading="lazy"
            width={192}
            height={48}
          />
        </Link>
        <div className="flex items-center justify-start lg:justify-end gap-4">
          <h3 className="text-white tracking-[0.6px] text-[16px] hidden md:block">
            Social links
          </h3>
          {socialLinks?.map(({ href, src, label, ring }) => (
            <Link
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                "hover:opacity-60 transition-opacity duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 rounded",
                ring,
              )}
              aria-label={label}
            >
              {src}
            </Link>
          ))}
        </div>
      </section>
      {/* Main nav grid */}
      <section className="container py-3 grid griddd-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:flex justify-between gap-8 xl:gap-10 relative">
        {footerSections?.map((section, sIdx) => (
          <div key={sIdx} className="flex flex-col gap-x-6 gap-y-8">
            {section.groups?.map((group) => (
              <article key={group.heading}>
                <header className="text-[17px] font-bold mb-4 md:mb-5 text-white tracking-[0.8px]">
                  {group.heading}
                </header>
                <ul className="flex flex-col gap-2 md:gap-3.5">
                  {group.links?.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-gray-300 text-[14.5px] hover:text-white transition-colors duration-200 tracking-[0.6px]"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        ))}
      </section>
      <div className="container">
        <div className="min-h-[210px] relative  mt-12 hidden md:block ">
          <Image alt="footer text"
            fill
            className="2xl:w-[1650px] mx-auto object-contain "
            src={"/images/footer_text.png"}
          />
        </div>
      </div>
      {/* Bottom bar */}
      <section className="container pt-6 grid lg:grid-cols-10 gap-8 ">
        <div className="text-[14px] lg:col-span-6 leading-5 text-white border-t md:border-t-0 border-gray-100 pt-5 md:pt-0">
          <p className="text-justify sm:text-left leading-[160%] tracking-[0.3px]">
            Copyright © 2020 - 2025, Nest Nepal Business Solutions Pvt. Ltd.
          </p>
          <p className="mt-3 text-justify sm:text-left">
            Use of this Site is subject to express terms of use. By using this
            site, you signify that you agree to be bound by Universal{" "}
            <Link
              href="/terms-of-service/"
              className="underline underline-offset-2 hover:text-white transition-colors duration-200"
            >
              Terms of Service.
            </Link>
          </p>
        </div>
        <div className="lg:col-span-4 flex flex-col items-start lg:items-end justify-center gap-3 md:gap-4">
          <nav className="flex items-center gap-5 font-medium text-[14px] text-white">
            {legalLinks?.map(({ label, href }) => (
              <Link
                key={label}
                href={href}
                className="hover:text-white transition-colors duration-200 tracking-[0.5px]"
              >
                {label}
              </Link>
            ))}
          </nav>
        </div>
      </section>
    </footer>
  );
}

export default Footer;