import { poppinsfont } from "@/components/font/poppins";
import { cn } from "@/lib/utils";
import Image from "next/image";
// import Image from "../../CloudflareImage";
import Link from "next/link";

function Footer() {
  return (
    <footer
      style={{ backgroundColor: "#111111" }}
      className={cn("w-full h-full text-gray-300 py-12", poppinsfont)}
    >
      <section className="container py-3 grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 justify-between items-start flex-wrap gap-5 xl:gap-0">
        <section className="w-full flex flex-col items-start justify-center gap-4">
          <article>
            <header className="text-lg font-bold mb-4 text-white">
              About Nest Nepal
            </header>
            <ul className="text-[#BAC0C3] flex flex-col items-start justify-center gap-2">
              <li className="mb-3 text-sm hover:text-white transition-all ease-in-out duration-300">
                <Link href="/about">About Us</Link>
              </li>

              <li className="mb-3 text-sm hover:text-white transition-all ease-in-out duration-300">
                <Link href="/career">Careers</Link>
              </li>
              <li className="mb-3 text-sm hover:text-white transition-all ease-in-out duration-300">
                <Link href="/contact">Contact Us</Link>
              </li>
              <li className="mb-3 text-sm hover:text-white transition-all ease-in-out duration-300">
                <Link href="/blog">Nest Nepal Blog</Link>
              </li>
            </ul>
          </article>
          <article>
            <header className="text-lg font-bold mb-4 text-white">
              Affiliate Program
            </header>
            <ul className="text-[#BAC0C3] flex flex-col items-start justify-center gap-2">
              <li className="mb-3 text-sm hover:text-white transition-all ease-in-out duration-300">
                <Link href="/affiliates">Join Now</Link>
              </li>
            </ul>
          </article>
        </section>
        <section className="w-full flex flex-col items-start justify-center gap-4">
          <article>
            <header className="text-lg font-bold mb-4 text-white">
              Cloud Services
            </header>
            <ul className="text-[#BAC0C3] flex flex-col items-start justify-center gap-2">
              <li className="mb-3 text-sm hover:text-white transition-all ease-in-out duration-300">
                <Link href="/g-suite">Google Workspace</Link>
              </li>
              <li className="mb-3 text-sm hover:text-white transition-all ease-in-out duration-300">
                <Link href="/google-cloud">Google Cloud Console</Link>
              </li>
              <li className="mb-3 text-sm hover:text-white transition-all ease-in-out duration-300">
                <Link href="/zoho">Zoho Workplace</Link>
              </li>
              <li className="mb-3 text-sm hover:text-white transition-all ease-in-out duration-300">
                <Link href="/zoho-mail">Zoho Mail</Link>
              </li>
              <li className="mb-3 text-sm hover:text-white transition-all ease-in-out duration-300">
                <Link href="/zoho-crm">Zoho CRM</Link>
              </li>
              <li className="mb-3 text-sm hover:text-white transition-all ease-in-out duration-300">
                <Link href="/zoho-bigin">Bigin by Zoho CRM</Link>
              </li>
              <li className="mb-3 text-sm hover:text-white transition-all ease-in-out duration-300">
                <Link href="/aws">AWS Services</Link>
              </li>
              <li className="mb-3 text-sm hover:text-white transition-all ease-in-out duration-300">
                <Link href="/adobe">Adobe Creative Cloud</Link>
              </li>
              <li className="mb-3 text-sm hover:text-white transition-all ease-in-out duration-300">
                <Link href="/zoom">Zoom</Link>
              </li>
            </ul>
          </article>
        </section>
        <section className="w-full flex flex-col items-start justify-center gap-4">
          <article>
            <header className="text-lg font-bold mb-4 text-white">
              Hosting
            </header>
            <ul className="text-[#BAC0C3] flex flex-col items-start justify-center gap-2">
              <li className="mb-3 text-sm hover:text-white transition-all ease-in-out duration-300">
                <Link href="/web-hosting">Web Hosting in Nepal</Link>
              </li>
              <li className="mb-3 text-sm hover:text-white transition-all ease-in-out duration-300">
                <Link href="/cloud-hosting">Cloud Hosting in Nepal</Link>
              </li>
              <li className="mb-3 text-sm hover:text-white transition-all ease-in-out duration-300">
                <Link href="/wordpress-hosting-in-nepal">
                  Wordpress Hosting in Nepal
                </Link>
              </li>
              <li className="mb-3 text-sm hover:text-white transition-all ease-in-out duration-300">
                <Link href="/ecommerce-hosting-in-nepal">
                  Managed eCommerce Hosting
                </Link>
              </li>
              <li className="mb-3 text-sm hover:text-white transition-all ease-in-out duration-300">
                <Link href="/nodejs-hosting-in-nepal">
                  NodeJs Hosting in Nepal
                </Link>
              </li>
              <li className="mb-3 text-sm hover:text-white transition-all ease-in-out duration-300">
                <Link href="/python-hosting-in-nepal">
                  Python Hosting in Nepal
                </Link>
              </li>
              <li className="mb-3 text-sm hover:text-white transition-all ease-in-out duration-300">
                <Link href="/python-hosting-in-nepal">
                  Django Hosting in Nepal
                </Link>
              </li>
              <li className="mb-3 text-sm hover:text-white transition-all ease-in-out duration-300">
                <Link href="/tomcat-hosting-in-nepal">
                  Tomcat Hosting in Nepal
                </Link>
              </li>
              <li className="mb-3 text-sm hover:text-white transition-all ease-in-out duration-300">
                <Link href="/business">Business Hosting in Nepal</Link>
              </li>
              <li className="mb-3 text-sm hover:text-white transition-all ease-in-out duration-300">
                <Link href="/reseller-hosting">Reseller Hosting in Nepal</Link>
              </li>
            </ul>
          </article>
          <article>
            <header className="text-lg font-bold mb-4 text-white">VPN</header>
            <ul className="text-[#BAC0C3] flex flex-col items-start justify-center gap-2">
              <li className="mb-3 text-sm hover:text-white transition-all ease-in-out duration-300">
                <Link href="/nord-vpn-in-nepal">Nord VPN in Nepal</Link>
              </li>
            </ul>
          </article>
        </section>

        <section className="w-full flex flex-col items-start justify-center gap-4">
          <article>
            <header className="text-lg font-bold mb-4 text-white">
              Domain
            </header>
            <ul className="text-[#BAC0C3] flex flex-col items-start justify-center gap-2">
              <li className="mb-3 text-sm hover:text-white transition-all ease-in-out duration-300">
                <Link href="https://myaccount.nestwebhost.com/clientarea.php?action=domains">
                  My Domains
                </Link>
              </li>
              <li className="mb-3 text-sm hover:text-white transition-all ease-in-out duration-300">
                <Link href="/domains">Register New Domain</Link>
              </li>
              <li className="mb-3 text-sm hover:text-white transition-all ease-in-out duration-300">
                <Link href="https://myaccount.nestwebhost.com/cart.php?a=add&domain=transfer">
                  Transfer Domain
                </Link>
              </li>
              <li className="mb-3 text-sm hover:text-white transition-all ease-in-out duration-300">
                <Link href="https://myaccount.nestwebhost.com/cart/domain/renew">
                  Domain Registration in Nepal
                </Link>
              </li>
            </ul>
          </article>
          <article>
            <header className="text-lg font-bold mb-4 text-white">
              Microsoft
            </header>
            <ul className="text-[#BAC0C3] flex flex-col items-start justify-center gap-2">
              <li className="mb-3 text-sm hover:text-white transition-all ease-in-out duration-300">
                <Link href="/microsoft-office-365">Microsoft Office 365</Link>
              </li>
              <li className="mb-3 text-sm hover:text-white transition-all ease-in-out duration-300">
                <Link href="/microsoft-office-ltsc">Microsoft Office LTSC</Link>
              </li>
              <li className="mb-3 text-sm hover:text-white transition-all ease-in-out duration-300">
                <Link href="/microsoft-copilot-in-nepal">
                  Microsoft Copilot
                </Link>
              </li>
              <li className="mb-3 text-sm hover:text-white transition-all ease-in-out duration-300">
                <Link href="/microsoft-power-bi-in-nepal">
                  Microsoft Power BI in Nepal
                </Link>
              </li>
              <li className="mb-3 text-sm hover:text-white transition-all ease-in-out duration-300">
                <Link href="/microsoft-defender-in-nepal">
                  Microsoft Defender in Nepal
                </Link>
              </li>
              <li className="mb-3 text-sm hover:text-white transition-all ease-in-out duration-300">
                <Link href="/microsoft-azure">Microsoft Azure</Link>
              </li>
            </ul>
          </article>
          <article>
            <header className="text-lg font-bold mb-4 text-white">
              Others
            </header>
            <ul className="text-[#BAC0C3] flex flex-col items-start justify-center gap-2">
              <li className="mb-3 text-sm hover:text-white transition-all ease-in-out duration-300">
                <Link href="/crm-in-nepal">CRM in Nepal</Link>
              </li>
              <li className="mb-3 text-sm hover:text-white transition-all ease-in-out duration-300">
                <Link href="/google-partner-in-nepal">
                  Google Partner in Nepal
                </Link>
              </li>
              <li className="mb-3 text-sm hover:text-white transition-all ease-in-out duration-300">
                <Link href="/microsoft-partner-in-nepal">
                  Microsoft Partner in Nepal
                </Link>
              </li>
            </ul>
          </article>
        </section>
        <section className="w-full flex flex-col items-start justify-center gap-4">
          <article>
            <header className="text-lg font-bold mb-4 text-white">
              Account
            </header>
            <ul className="text-[#BAC0C3] flex flex-col items-start justify-center gap-2">
              <li className="mb-3 text-sm hover:text-white transition-all ease-in-out duration-300">
                <Link href="https://myaccount.nestwebhost.com/clientarea.php?action=services">
                  My Products
                </Link>
              </li>
              <li className="mb-3 text-sm hover:text-white transition-all ease-in-out duration-300">
                <Link href="https://myaccount.nestwebhost.com/clientarea.php?action=invoices">
                  Renewals & Billing
                </Link>
              </li>
              <li className="mb-3 text-sm hover:text-white transition-all ease-in-out duration-300">
                <Link href="https://myaccount.nestwebhost.com/clientarea.php">
                  Create Account
                </Link>
              </li>
            </ul>
          </article>
          <article>
            <header className="text-lg font-bold mb-4 text-white">VPS</header>
            <ul className="text-[#BAC0C3] flex flex-col items-start justify-center gap-2">
              <li className="mb-3 text-sm hover:text-white transition-all ease-in-out duration-300">
                <Link href="/nepal-based-vps-hosting">
                  Nepal Based VPS Hosting
                </Link>
              </li>
              <li className="mb-3 text-sm hover:text-white transition-all ease-in-out duration-300">
                <Link href="/vps-hosting">VPS Hosting in Nepal</Link>
              </li>
              <li className="mb-3 text-sm hover:text-white transition-all ease-in-out duration-300">
                <Link href="/window-vps">Windows VPS Hosting</Link>
              </li>
            </ul>
          </article>
        </section>
        <section className="w-full flex flex-col items-start justify-center gap-4">
          <article>
            <header className="text-lg font-bold mb-4 text-white">Help</header>
            <ul className="text-[#BAC0C3] flex flex-col items-start justify-center gap-2">
              <li className="mb-3 text-sm hover:text-white transition-all ease-in-out duration-300">
                <Link href="https://myaccount.nestwebhost.com/knowledgebase">
                  Knowledgebase
                </Link>
              </li>
              <li className="mb-3 text-sm hover:text-white transition-all ease-in-out duration-300">
                <Link href="https://myaccount.nestwebhost.com/supporttickets.php">
                  Support Ticket
                </Link>
              </li>
              <li className="mb-3 text-sm hover:text-white transition-all ease-in-out duration-300">
                <Link href="tel:+977-9815111199">Call Us</Link>
              </li>
              <li className="mb-3 text-sm hover:text-white transition-all ease-in-out duration-300">
                <Link href="/sitemap">Sitemap</Link>
              </li>
              <li className="mb-3 text-sm hover:text-white transition-all ease-in-out duration-300">
                <Link href="https://myaccount.nestwebhost.com/supporttickets.php">
                  Report Abuse
                </Link>
              </li>
            </ul>
          </article>
        </section>
      </section>
      <section className="container pt-10 lg:pt-20 pb-8 grid gap-10 lg:grid-cols-2 border-b border-gray-700">
        <div>
          <img
            src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/fa263730-6b61-4c65-6f27-d1c4ea53ce00/public"
            alt="Nest Nepal logo"
            className="w-56 min-w-56 h-auto object-contain"
            loading="lazy"
            width="224"
            height="auto"
          />
        </div>
        <div className="flex items-center justify-start lg:justify-end w-full gap-4">
          <h2 className="sr-only">Follow us on social media</h2>
          <Link
            href="https://www.facebook.com/nestnepalofficial"
            className="hover:opacity-50 transition-all ease-in-out duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 rounded"
            aria-label="Follow us on Facebook"
          >
            <Image
              src="/images/optimized/footer/fb.png"
              width={36}
              height={36}
              alt="Facebook icon"
            />
          </Link>
          <Link
            href="https://www.instagram.com/nestnepal"
            className="hover:opacity-50 transition-all ease-in-out duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-pink-500 rounded"
            aria-label="Follow us on Instagram"
          >
            <Image
              src="/images/optimized/footer/ig.png"
              width={36}
              height={36}
              alt="Instagram icon"
            />
          </Link>
          <Link
            href="https://www.linkedin.com/company/nestnepalofficial/"
            className="hover:opacity-50 transition-all ease-in-out duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-600 rounded"
            aria-label="Follow us on LinkedIn"
          >
            <Image
              src="/images/optimized/footer/in.png"
              width={36}
              height={36}
              alt="LinkedIn icon"
            />
          </Link>
          <Link
            href="https://x.com/nestnepal"
            className="hover:opacity-50 transition-all ease-in-out duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black rounded"
            aria-label="Follow us on X (formerly Twitter)"
          >
            <Image
              src="/images/optimized/footer/x.png"
              width={36}
              height={36}
              alt="X (formerly Twitter) icon"
            />
          </Link>
          <Link
            href="https://www.youtube.com/@nestnepal5404"
            className="hover:opacity-50 transition-all ease-in-out duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-600 rounded"
            aria-label="Follow us on YouTube"
          >
            <Image
              src="/images/optimized/footer/yt.png"
              width={36}
              height={36}
              alt="YouTube icon"
            />
          </Link>
        </div>
      </section>
      <section className="container pt-6 grid lg:grid-cols-10 gap-10">
        <div className="text-xs lg:col-span-6 leading-5">
          <div>
            Copyright © 2020 - 2025, Nest Nepal Business Solutions Pvt. Ltd. |
            Nest Nepal started in 2020 with a simple goal: to offer the best web
            hosting in Nepal. Our focus is on delivering exceptional speed,
            top-notch security, and 24/7 support. We're Nepal's #1 Cloud Service
            Provider.
          </div>
          <br />
          <div>
            Use of this Site is subject to express terms of use. By using this
            site, you signify that you agree to be bound by Universal{" "}
            <Link
              href={"/terms-of-service/"}
              className="border-b border-b-transparent hover:border-b-white transition-all ease-in-out duration-300"
            >
              Terms of Service.
            </Link>
          </div>
        </div>
        <div className="lg:col-span-4 flex flex-col items-start lg:items-end justify-center gap-4">
          <div className="flex items-center justify-start lg:justify-end gap-5 font-[500] text-xs">
            <Link href={"/terms-of-service/"}>Legal</Link>
            <Link href={"/privacy-policy/"}>Privacy Policy</Link>
            <Link href={"/refund-policy/"}>Refund</Link>
          </div>
          <div>
            <Image
              src="/images/optimized/footer/iso.png"
              width={75}
              height={50}
              alt="iso"
            />
          </div>
        </div>
      </section>
    </footer>
  );
}

export default Footer;
