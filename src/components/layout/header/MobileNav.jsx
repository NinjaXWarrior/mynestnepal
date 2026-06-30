"use client";

import MenuItem from "@/components/reusables/header/MenuItem";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const PANEL_CLASS =
  "fixed top-0 left-0 h-dvh w-full md:w-105 bg-white z-[60] flex flex-col shadow-2xl transition-transform duration-300 ease-out lg:hidden";

const socialLinks = [
  { href: "https://www.facebook.com/nestnepalofficial", src: "/images/optimized/footer/facebook.svg", label: "Facebook" },
  { href: "https://www.instagram.com/nestnepal",        src: "/images/optimized/footer/instagram.svg", label: "Instagram" },
  { href: "https://www.linkedin.com/company/nestnepalofficial/", src: "/images/optimized/footer/linkedin.svg", label: "LinkedIn" },
  { href: "https://www.tiktok.com/@nestnepalofficial",  src: "/images/optimized/footer/tiktok.svg",    label: "TikTok" },
];

function ChevronRight() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className="w-4 h-4 text-gray-400 shrink-0">
      <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
    </svg>
  );
}

function NavRow({ label, count, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="w-full flex items-center justify-between px-5 py-[18px] border-b border-gray-100 text-left group"
    >
      <span className="text-[17px] font-medium text-gray-900">
        {label}
        {count != null && <span className="ml-1.5 text-gray-400 font-normal">({count})</span>}
      </span>
      <ChevronRight />
    </button>
  );
}

function NavLinkRow({ label, href, onClick, external }) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className="flex items-center justify-between px-5 py-[18px] border-b border-gray-100 group"
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      <span className="text-[17px] font-medium text-gray-900">{label}</span>
      <ChevronRight />
    </Link>
  );
}

function SubMenuPanel({ open, onBack, title, children }) {
  return (
    <div className={`${PANEL_CLASS} ${open ? "translate-x-0" : "translate-x-full"}`}>
      {/* Sub-panel header */}
      <div className="flex items-center gap-3 px-5 py-4 border-b border-gray-100 shrink-0">
        <button
          onClick={onBack}
          aria-label="Go back"
          className="p-1.5 rounded-md hover:bg-gray-100 transition-colors"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className="w-5 h-5 text-gray-600">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
          </svg>
        </button>
        <h2 className="text-[17px] font-semibold text-gray-900">{title}</h2>
      </div>
      {/* Scrollable content */}
      <div className="flex-1 overflow-y-auto px-5 py-4 space-y-6">
        {children}
      </div>
    </div>
  );
}

function SectionBadge({ label, color = "blue" }) {
  const colorMap = {
    blue:   "text-blue-600 bg-blue-50 border-blue-200",
    green:  "text-green-600 bg-green-50 border-green-200",
    purple: "text-purple-600 bg-purple-50 border-purple-200",
  };
  return (
    <p className={`text-xs font-semibold px-3 py-1.5 rounded-lg border w-fit uppercase tracking-wide mb-3 ${colorMap[color]}`}>
      {label}
    </p>
  );
}

function MobileNav({ ref, isActive, handleClick }) {
  const [activeSubmenu, setActiveSubmenu] = useState(null);

  const openSubmenu = (key) => setActiveSubmenu(key);
  const closeSubmenu = () => setActiveSubmenu(null);
  const closeAll = () => { setActiveSubmenu(null); handleClick(); };

  return (
    <>
      {/* ── Backdrop ─────────────────────────────────────────────── */}
      <div
        className={`fixed inset-0 bg-black/50 z-40 transition-opacity duration-300 lg:hidden ${
          isActive ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={closeAll}
      />

      {/* ── Main drawer ──────────────────────────────────────────── */}
      <nav
        ref={ref}
        className={`fixed top-0 left-0 h-dvh bg-white w-full md:w-105 z-50 flex flex-col shadow-2xl transition-transform duration-300 ease-out lg:hidden ${
          isActive ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100 shrink-0">
          <Link href="/" onClick={closeAll} className="shrink-0">
            <Image
              src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/ea7085ec-6936-4b54-5dea-b2139c6a7000/public"
              width={140}
              height={30}
              alt="Nest Nepal Logo"
              priority
            />
          </Link>
          <button
            onClick={handleClick}
            aria-label="Close navigation menu"
            className="p-1.5 rounded-md hover:bg-gray-100 transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 text-gray-700">
              <path fillRule="evenodd" d="M3 6.75A.75.75 0 013.75 6h16.5a.75.75 0 010 1.5H3.75A.75.75 0 013 6.75zM3 12a.75.75 0 01.75-.75h16.5a.75.75 0 010 1.5H3.75A.75.75 0 013 12zm0 5.25a.75.75 0 01.75-.75h16.5a.75.75 0 010 1.5H3.75a.75.75 0 01-.75-.75z" clipRule="evenodd" />
            </svg>
          </button>
        </div>

        {/* Nav list */}
        <div className="flex-1 overflow-y-auto">
          <NavRow label="Servers & Hosting" count={5} onClick={() => openSubmenu("hosting")} />
          <NavRow label="Domains"           count={4} onClick={() => openSubmenu("domains")} />
          <NavRow label="Email & Cloud"     count={8} onClick={() => openSubmenu("cloud")} />
          <NavLinkRow label="Contact Us" href="/contact" onClick={closeAll} />
          <NavLinkRow label="Help" href="https://myaccount.nestwebhost.com/knowledgebase" onClick={closeAll} external />
          <NavLinkRow label="Blog" href="/blog" onClick={closeAll} />
        </div>

        {/* Bottom bar */}
        <div className="shrink-0 px-5 pt-5 pb-8 space-y-5">
          <div>
            <p className="text-[12px] text-gray-400 font-medium mb-3 uppercase tracking-wider">Social Links</p>
            <div className="flex items-center gap-4">
              {socialLinks.map(({ href, src, label }) => (
                <Link key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={`Follow Nest Nepal on ${label}`} className="hover:opacity-70 transition-opacity">
                  <Image src={src} width={26} height={26} alt={label} loading="lazy" />
                </Link>
              ))}
            </div>
          </div>

          <div>
            <p className="text-[12px] text-gray-400 font-medium mb-2 uppercase tracking-wider">Number</p>
            <Link href="tel:+97701-5971577" className="flex items-center gap-2 text-gray-800 font-medium hover:text-blue-600 transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 text-gray-500 shrink-0">
                <path fillRule="evenodd" d="M1.5 4.5a3 3 0 013-3h1.372c.86 0 1.61.586 1.819 1.42l1.105 4.423a1.875 1.875 0 01-.694 1.955l-1.293.97c-.135.101-.164.249-.126.352a11.285 11.285 0 006.697 6.697c.103.038.25.009.352-.126l.97-1.293a1.875 1.875 0 011.955-.694l4.423 1.105c.834.209 1.42.959 1.42 1.82V19.5a3 3 0 01-3 3h-2.25C8.552 22.5 1.5 15.448 1.5 6.75V4.5z" clipRule="evenodd" />
              </svg>
              <span className="text-[15px]">+ (977) 01-5971577</span>
            </Link>
          </div>

          <div className="flex items-center gap-4 pt-1">
            <Link href="/contact" onClick={closeAll} className="bg-[#1A2B5F] text-white text-sm font-medium px-6 py-2.5 rounded-lg hover:bg-[#162348] transition-colors">
              Get a quote
            </Link>
            <Link href="https://myaccount.nestwebhost.com/clientarea.php" onClick={closeAll} target="_blank" rel="noopener noreferrer" className="text-gray-700 text-sm font-medium hover:text-gray-900 transition-colors">
              Login
            </Link>
          </div>
        </div>
      </nav>

      {/* ── Hosting submenu — independent fixed panel ─────────────── */}
      <SubMenuPanel open={activeSubmenu === "hosting"} onBack={closeSubmenu} title="Servers & Hosting">
        <div>
          <SectionBadge label="Hosting Options" color="green" />
          <ul className="space-y-2">
            <li><MenuItem menuName="Web Hosting"       menuDesc="Powerful Web Hosting: Fast, Secure, Always Supported"                            href="/web-hosting"                   handleClick={closeAll}><Image src="/images/optimized/header/web.svg"    width={32} height={32} alt="Web Hosting" /></MenuItem></li>
            <li><MenuItem menuName="Cloud Hosting"     menuDesc="Robust Cloud Hosting for Swift, Secure, Always Available Service"                href="/cloud-hosting"                 handleClick={closeAll}><Image src="/images/optimized/header/cloud.png"  width={32} height={32} alt="Cloud Hosting" /></MenuItem></li>
            <li><MenuItem menuName="WordPress Hosting" menuDesc="Optimized WordPress Hosting for Fast, Secure, Reliable Service"                  href="/wordpress-hosting-in-nepal"    handleClick={closeAll}><Image src="/images/optimized/header/wp.svg"     width={32} height={32} alt="WordPress Hosting" /></MenuItem></li>
            <li><MenuItem menuName="eCommerce Hosting" menuDesc="Specialized eCommerce Hosting for Seamless, Safe Online Transactions"            href="/ecommerce-hosting-in-nepal"    handleClick={closeAll}><Image src="/images/optimized/header/ecom.svg"   width={32} height={32} alt="eCommerce Hosting" /></MenuItem></li>
          </ul>
        </div>
        <div>
          <SectionBadge label="Code Based" color="green" />
          <ul className="space-y-2">
            <li><MenuItem menuName="Python Hosting"    menuDesc="Fast, Scalable, and Secure Solutions for Your Apps"                              href="/python-hosting-in-nepal/"      handleClick={closeAll}><Image src="/images/optimized/header/python.svg"  width={32} height={32} alt="Python Hosting" /></MenuItem></li>
            <li><MenuItem menuName="Node JS Hosting"   menuDesc="Robust, Scalable, and Secure for Dynamic Applications"                           href="/nodejs-hosting-in-nepal/"      handleClick={closeAll}><Image src="/images/optimized/header/nodejs.svg"  width={32} height={32} alt="NodeJS Hosting" /></MenuItem></li>
            <li><MenuItem menuName="Tomcat Hosting"    menuDesc="Efficient, Reliable, and Smooth for Java Environments"                           href="/tomcat-hosting-in-nepal/"      handleClick={closeAll}><Image src="/images/optimized/header/tomcat.svg"  width={32} height={32} alt="Tomcat Hosting" /></MenuItem></li>
            <li><MenuItem menuName="Django Hosting"    menuDesc="Tailored, High-Performance Environments for Rapid Development"                   href="/python-hosting-in-nepal/"      handleClick={closeAll}><Image src="/images/optimized/header/django.svg"  width={24} height={24} alt="Django Hosting" /></MenuItem></li>
          </ul>
        </div>
        <div>
          <SectionBadge label="International VPS" color="green" />
          <ul className="space-y-2">
            <li><MenuItem menuName="International VPS" menuDesc="Global Reach with Dependable Speed and Security"                                  href="/vps-hosting/"                  handleClick={closeAll}><Image src="/images/optimized/header/int.png"    width={40} height={40} alt="International VPS" /></MenuItem></li>
          </ul>
        </div>
        <div>
          <SectionBadge label="Nepal Based VPS" color="green" />
          <ul className="space-y-2">
            <li><MenuItem menuName="Nepal VPS Hosting"         menuDesc="Optimal Performance and Reliability for Local Businesses"                 href="/nepal-based-vps-hosting/"      handleClick={closeAll}><Image src="/images/optimized/header/nep.svg"    width={32} height={32} alt="Nepal VPS" /></MenuItem></li>
            <li><MenuItem menuName="Nepal Windows VPS Hosting" menuDesc="Reliable, Scalable, and Secure Windows VPS Hosting Solutions"             href="/window-vps/"                   handleClick={closeAll}><Image src="/images/optimized/header/nepwin.svg" width={32} height={32} alt="Windows VPS" /></MenuItem></li>
          </ul>
        </div>
        <div>
          <SectionBadge label="Business" color="green" />
          <ul className="space-y-2">
            <li><MenuItem menuName="Reseller Hosting"     menuDesc="White-Labeled Solutions to Grow and Scale Your Business"                      href="/reseller-hosting/"             handleClick={closeAll}><Image src="/images/optimized/header/ress.svg"   width={32} height={32} alt="Reseller Hosting" /></MenuItem></li>
            <li><MenuItem menuName="Business 365 Hosting" menuDesc="Empower Your Growth and Reach Your Target Audience Effectively"               href="/business/"                     handleClick={closeAll}><Image src="/images/optimized/header/bs365.svg"  width={32} height={32} alt="Business Hosting" /></MenuItem></li>
          </ul>
        </div>
      </SubMenuPanel>

      {/* ── Domains submenu — independent fixed panel ─────────────── */}
      <SubMenuPanel open={activeSubmenu === "domains"} onBack={closeSubmenu} title="Domains">
        <div>
          <SectionBadge label="Registration & Lookup" color="blue" />
          <ul className="space-y-2">
            <li><MenuItem menuName="Search Your Domain" menuDesc="Start Your Journey with a Unique and Memorable Web Address"                     href="/domains"                       handleClick={closeAll}><Image src="/images/optimized/header/dom.svg"    width={32} height={32} alt="Domain Search" /></MenuItem></li>
            <li><MenuItem menuName="WHOIS Lookup"       menuDesc="Instantly Access Domain Ownership and Registration Details"                     href="/whois"                         handleClick={closeAll}><Image src="/images/optimized/header/whois.svg"  width={32} height={32} alt="WHOIS Lookup" /></MenuItem></li>
          </ul>
        </div>
        <div>
          <SectionBadge label="Transfer & Migration" color="blue" />
          <ul className="space-y-2">
            <li><MenuItem menuName="Free Website Migration" menuDesc="Effortlessly Transfer Your Website Without Any Cost Involved"                href="/migrate-to-nest-nepal"          handleClick={closeAll}><Image src="/images/optimized/header/migrate.png" width={32} height={32} alt="Website Migration" /></MenuItem></li>
            <li><MenuItem menuName="Transfer Your Domain"   menuDesc="Seamlessly Move to Enjoy Enhanced Features and Support"                     href="https://myaccount.nestwebhost.com/cart.php?a=add&domain=transfer" handleClick={closeAll}><Image src="/images/optimized/header/transfer.png" width={32} height={32} alt="Domain Transfer" /></MenuItem></li>
          </ul>
        </div>
      </SubMenuPanel>

      {/* ── Email & Cloud submenu — independent fixed panel ──────── */}
      <SubMenuPanel open={activeSubmenu === "cloud"} onBack={closeSubmenu} title="Email & Cloud">
        <div>
          <SectionBadge label="Google" color="blue" />
          <ul className="space-y-2">
            <li><MenuItem menuName="Google Workspace"    menuDesc="Streamlined solutions for efficient collaboration"                             href="/g-suite"                       handleClick={closeAll}><Image src="/images/optimized/header/google.svg"  width={28} height={28} alt="Google Workspace" /></MenuItem></li>
            <li><MenuItem menuName="Google Cloud Console" menuDesc="Easily manage and scale your applications"                                   href="/google-cloud"                  handleClick={closeAll}><Image src="/images/optimized/header/googlec.svg" width={32} height={32} alt="Google Cloud" /></MenuItem></li>
          </ul>
        </div>
        <div>
          <SectionBadge label="VPN" color="purple" />
          <ul className="space-y-2">
            <li><MenuItem menuName="Nord VPN" menuDesc="Encrypt and protect your online presence everywhere"                                      href="/nord-vpn-in-nepal"             handleClick={closeAll}><Image src="/images/optimized/nord-vpn/himal.png" width={32} height={32} alt="Nord VPN" /></MenuItem></li>
          </ul>
        </div>
        <div>
          <SectionBadge label="Microsoft" color="blue" />
          <ul className="space-y-2">
            <li><MenuItem menuName="Microsoft Office 365" menuDesc="Boost productivity with cloud-based tools"                                    href="/microsoft-office-365"          handleClick={closeAll}><Image src="/images/optimized/header/365.svg"         width={32} height={32} alt="Office 365" /></MenuItem></li>
            <li><MenuItem menuName="Office LTSC 2024"     menuDesc="A stable, long-term solution for business efficiency"                         href="/microsoft-office-ltsc"         handleClick={closeAll}><Image src="/images/optimized/header/ltsc.svg"        width={32} height={32} alt="Office LTSC" /></MenuItem></li>
            <li><MenuItem menuName="Microsoft Copilot"    menuDesc="AI assistant for faster, smarter work in Microsoft 365"                       href="/microsoft-copilot-in-nepal"    handleClick={closeAll}><Image src="/images/optimized/copilot/copilotplan.png" width={32} height={32} alt="Microsoft Copilot" /></MenuItem></li>
            <li><MenuItem menuName="Microsoft Power BI"   menuDesc="Unlock powerful data insights with Power BI"                                  href="/microsoft-power-bi-in-nepal"   handleClick={closeAll}><Image src="/images/optimized/power-bi/begin-journey.png" width={32} height={32} alt="Power BI" /></MenuItem></li>
            <li><MenuItem menuName="Microsoft Azure"      menuDesc="Run smarter, faster, and more scalable workloads on Azure"                    href="/microsoft-azure"               handleClick={closeAll}><Image src="/images/optimized/microsoft-azure/azure.png" width={32} height={32} alt="Microsoft Azure" /></MenuItem></li>
          </ul>
        </div>
        <div>
          <SectionBadge label="Zoho" color="purple" />
          <ul className="space-y-2">
            <li><MenuItem menuName="Zoho CRM"       menuDesc="Streamline sales and customer engagement with automation"                           href="/zoho-crm"                      handleClick={closeAll}><Image src="/images/optimized/header/zcrm.svg"   width={32} height={32} alt="Zoho CRM" /></MenuItem></li>
            <li><MenuItem menuName="Bigin by Zoho"  menuDesc="Automate sales and boost customer engagement with Zoho Bigin"                       href="/zoho-bigin"                    handleClick={closeAll}><Image src="/images/optimized/header/zbigin.svg" width={32} height={32} alt="Zoho Bigin" /></MenuItem></li>
            <li><MenuItem menuName="Zoho Mail"      menuDesc="Secure and efficient email hosting for businesses"                                  href="/zoho-mail/"                    handleClick={closeAll}><Image src="/images/optimized/header/zmail.svg"  width={32} height={32} alt="Zoho Mail" /></MenuItem></li>
            <li><MenuItem menuName="Zoho Workplace" menuDesc="Integrated tools for seamless team collaboration"                                   href="/zoho/"                         handleClick={closeAll}><Image src="/images/optimized/header/zws.svg"    width={32} height={32} alt="Zoho Workplace" /></MenuItem></li>
          </ul>
        </div>
        <div>
          <SectionBadge label="Others" color="purple" />
          <ul className="space-y-2">
            <li><MenuItem menuName="Amazon Web Services" menuDesc="Harness power from cloud technology for any scale"                             href="/aws"                           handleClick={closeAll}><Image src="/images/optimized/header/aws.svg"  width={32} height={32} alt="AWS" /></MenuItem></li>
            <li><MenuItem menuName="Adobe"               menuDesc="Bring your creative ideas to life with Adobe Creative Cloud"                   href="/adobe/"                        handleClick={closeAll}><Image src="/images/optimized/header/acc.svg"  width={32} height={32} alt="Adobe" /></MenuItem></li>
            <li><MenuItem menuName="Zoom"                menuDesc="Seamless video conferencing and collaboration"                                  href="/zoom/"                         handleClick={closeAll}><Image src="/images/optimized/header/zoom.svg" width={32} height={32} alt="Zoom" /></MenuItem></li>
            <li><MenuItem menuName="Microsoft Defender"  menuDesc="Get 360 protection for your business with MS Defender"                         href="/microsoft-defender-in-nepal"   handleClick={closeAll}><Image src="/images/optimized/defender/shield.png" width={32} height={32} alt="Microsoft Defender" /></MenuItem></li>
          </ul>
        </div>
      </SubMenuPanel>
    </>
  );
}

export default MobileNav;
