import { ShieldCheck } from "lucide-react";
import Link from "next/link";

function Footer() {
  return (
    <footer
      style={{ backgroundColor: "#05152c" }}
      className="w-full h-full text-gray-300 py-16 px-7"
    >
      <section className="container mx-auto px-6 py-3 flex justify-between items-start flex-wrap">
        <aticle className="mb-8 w-full sm:w-1/2 lg:w-1/4">
          <header className="text-lg font-semibold uppercase mb-4 text-white">
            Hosting
          </header>
          <ul className="text-white">
            <li className="mb-3 text-sm">
              <Link href="/web-hosting">Web Hosting in Nepal</Link>
            </li>
            <li className="mb-3 text-sm">
              <Link href="/cloud-hosting">Cloud Hosting in Nepal</Link>
            </li>
            <li className="mb-3 text-sm">
              <Link href="/wordpress-hosting-in-nepal">
                Wordpress Hosting in Nepal
              </Link>
            </li>
            <li className="mb-3 text-sm">
              <Link href="/ecommerce-hosting-in-nepal">
                Managed eCommerce Hosting
              </Link>
            </li>
            <li className="mb-3 text-sm">
              <Link href="/nodejs-hosting-in-nepal">
                NodeJs Hosting in Nepal
              </Link>
            </li>
            <li className="mb-3 text-sm">
              <Link href="/python-hosting-in-nepal">
                Python Hosting in Nepal
              </Link>
            </li>
            <li className="mb-3 text-sm">
              <Link href="/python-hosting-in-nepal">
                Django Hosting in Nepal
              </Link>
            </li>
            <li className="mb-3 text-sm">
              <Link href="/tomcat-hosting-in-nepal">
                Tomcat Hosting in Nepal
              </Link>
            </li>
            <li className="text-sm">
              <Link href="/business">Business Hosting in Nepal</Link>
            </li>
          </ul>
        </aticle>
        <section className="mb-8 w-full sm:w-1/2 lg:w-1/4">
          <article>
            <header className="text-lg font-semibold uppercase mb-4 text-white">
              VPS
            </header>
            <ul id="vps" className="mb-4">
              <li className="mb-3 text-sm">
                <Link href="/nepal-based-vps-hosting">
                  Nepal Based VPS Hosting
                </Link>
              </li>
              <li className="mb-6 text-sm">
                <Link href="/vps-hosting">VPS Hosting in Nepal</Link>
              </li>
            </ul>
          </article>
          <article>
            <header className="text-lg font-semibold uppercase mb-4 text-white">
              Cloud Services
            </header>
            <ul className="mb-4 text-white">
              <li className="mb-3 text-sm">
                <Link href="/g-suite">Google Workspace</Link>
              </li>
              <li className="mb-3 text-sm">
                <Link href="/zoho">Zoho Workplace</Link>
              </li>
              <li className="mb-3 text-sm">
                <Link href="/zoho-mail">Zoho Mail</Link>
              </li>
              <li className="mb-3 text-sm">
                <Link href="/microsoft-office-365">Microsoft Office 365</Link>
              </li>
            </ul>
          </article>
          <article>
            <header className="text-lg font-semibold uppercase mb-4 text-white">
              Affiliate Program
            </header>
            <ul className="mb-4 text-white">
              <li className="mb-3 text-sm">
                <Link href="/affiliates">Join Now</Link>
              </li>
              <li className="text-sm">
                <Link href="/affiliates/resources">Resources</Link>
              </li>
            </ul>
          </article>
        </section>
        <section className="mb-8 w-full sm:w-1/2 lg:w-1/4">
          <article>
            <header className="text-lg font-semibold uppercase mb-4 text-white">
              Domain
            </header>
            <ul className="mb-4 text-white">
              <li className="mb-3 text-sm">
                <Link href="https://myaccount.nestwebhost.com/clientarea.php?action=domains">
                  My Domains
                </Link>
              </li>
              <li className="mb-3 text-sm">
                <Link href="/domains">Register New Domain</Link>
              </li>
              <li className="mb-3 text-sm">
                <Link href="https://myaccount.nestwebhost.com/cart.php?a=add&domain=transfer">
                  Transfer Domain to us
                </Link>
              </li>
              <li className="mb-6 text-sm">
                <Link href="https://myaccount.nestwebhost.com/cart/domain/renew">
                  Domain Registration in Nepal
                </Link>
              </li>
            </ul>
          </article>
          <article>
            <header className="text-lg font-semibold uppercase mb-4 text-white">
              Help
            </header>
            <ul className="mb-4 text-white">
              <li className="mb-3 text-sm">
                <Link href="https://myaccount.nestwebhost.com/knowledgebase">
                  Knowledge Base
                </Link>
              </li>
              <li className="mb-3 text-sm">
                <Link href="https://myaccount.nestwebhost.com/supporttickets.php">
                  Open a Support Ticket
                </Link>
              </li>
              <li className="mb-3 text-sm">
                <Link href="tel:+977-9815111199">Call us</Link>
              </li>
              <li className="text-sm">
                <Link href="/sitemap.xml">Sitemap</Link>
              </li>
            </ul>
          </article>
        </section>

        <section className="mb-8 w-full sm:w-1/2 lg:w-1/6">
          <article className="mb-4">
            <header className="text-lg font-semibold uppercase mb-4 text-white">
              Company
            </header>
            <ul className="mb-4 text-white">
              <li className="mb-3 text-sm">
                <Link href="/about/">About Us</Link>
              </li>
              <li className="mb-3 text-sm">
                <Link href="/career">Careers</Link>
              </li>
              <li className="mb-3 text-sm">
                <Link href="/support">Support</Link>
              </li>
              <li className="mb-3 text-sm">
                <Link href="/contact">Contact</Link>
              </li>
            </ul>
          </article>
          <article className="mb-4">
            <header className="text-lg font-semibold uppercase mb-4 text-white">
              Legal
            </header>
            <ul className="mb-4 text-white">
              <li className="mb-3 text-sm">
                <Link href="/terms-of-service">Terms Of Service</Link>
              </li>
              <li className="mb-3 text-sm">
                <Link href="/privacy-policy">Privacy Policy</Link>
              </li>
              <li className="mb-3 text-sm">
                <Link href="/refund-policy">Refund Policy</Link>
              </li>
              <li className="mb-3 text-sm">
                <Link href="/moneyback">Moneyback Policy</Link>
              </li>
              <li className="mb-3 text-sm">
                <Link href="/affiliate-terms">Affiliate Terms</Link>
              </li>
            </ul>
          </article>
          <article className="mt-9">
            <ul className="flex gap-2 list-none">
              <li>
                <Link
                  href="https://www.facebook.com/nestnepalofficial"
                  target="_blank"
                  aria-label="Visit our Facebook page"
                  className="px-2 py-1 rounded bg-gray-600 hover:bg-white transition-all ease-in-out duration-300"
                >
                  <i className="bi bi-facebook text-black"></i>
                </Link>
              </li>
              <li>
                <Link
                  href="https://twitter.com/nestnepal"
                  target="_blank"
                  aria-label="Follow us on Twitter"
                  className="px-2 py-1 rounded bg-gray-600 hover:bg-white transition-all ease-in-out duration-300"
                >
                  <i className="bi bi-twitter text-black"></i>
                </Link>
              </li>
              <li>
                <Link
                  href="https://www.linkedin.com/company/nestnepalofficial"
                  target="_blank"
                  aria-label="Connect on LinkedIn"
                  className="px-2 py-1 rounded bg-gray-600 hover:bg-white transition-all ease-in-out duration-300"
                >
                  <i className="bi bi-linkedin text-black"></i>
                </Link>
              </li>
              <li>
                <Link
                  href="https://www.instagram.com/nestnepal/"
                  target="_blank"
                  aria-label="Check out our Instagram"
                  className="px-2 py-1 rounded bg-gray-600 hover:bg-white transition-all ease-in-out duration-300"
                >
                  <i className="bi bi-instagram text-black"></i>
                </Link>
              </li>
              <li>
                <Link
                  href="https://www.youtube.com/@nestnepal5404"
                  target="_blank"
                  aria-label="Watch our YouTube channel"
                  className="px-2 py-1 rounded bg-gray-600 hover:bg-white transition-all ease-in-out duration-300"
                >
                  <i className="bi bi-youtube text-black"></i>
                </Link>
              </li>
            </ul>
          </article>
        </section>
      </section>
      <section className="container md:w-6/6 mx-auto pt-2 pb-8 px-6 flex justify-between items-start flex-wrap border-b border-gray-700">
        <article className="w-full md:w-1/3 mb-5 md:mb-0">
          <header className="mb-4">
            <img
              src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/fa263730-6b61-4c65-6f27-d1c4ea53ce00/public"
              alt="logo"
              className="w-32 h-auto object-contain"
              loading="lazy"
            />
          </header>
          <div className="text-xs w-full">
            Nest Nepal started in 2020 with a simple goal: to offer the best web
            hosting in Nepal. Our focus is on delivering exceptional speed,
            top-notch security, and 24/7 support. We're Nepal's #1 Cloud Service
            Provider.
          </div>
        </article>
        <article className="w-full md:w-1/3 lg:w-2/6">
          <header className="mb-4 font-semibold text-center text-white">
            Award-winning Web Hosting Company
          </header>
          <div className="text-sm">
            <ul className="flex flex-row justify-center self-center">
              <li>
                <img
                  src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/13711a79-75df-431d-8188-518ac227fb00/coverimage"
                  alt="awards"
                  loading="lazy"
                  height="71px"
                  width="71px"
                />
              </li>
              <li>
                <img
                  src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/8fdb7049-9cff-407f-9bcf-4e0614f47900/coverimage"
                  alt="awards"
                  loading="lazy"
                  height="71px"
                  width="71px"
                />
              </li>
              <li>
                <img
                  src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/242c7945-ae2e-4005-6549-8c0ec7d7bb00/coverimage"
                  alt="awards"
                  loading="lazy"
                  height="71px"
                  width="71px"
                />
              </li>
              <li>
                <img
                  src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/dc67d28b-e8f1-4836-243b-85e5a94b3900/coverimage"
                  alt="awards"
                  loading="lazy"
                  height="71px"
                  width="71px"
                />
              </li>
            </ul>
          </div>
        </article>
      </section>
      <section className="container md:w-4/4 mx-auto pt-6 pb-6 px-6 flex justify-between items-start flex-wrap">
        <section className="flex gap-2 mt-4 flex-row">
          <div>
            <i className="fas fa-shield-alt"></i>
          </div>
          <div className="my-auto">
            <p className="text-xs flex items-center justify-start gap-2">
              <ShieldCheck />
              Your IP is Being Monitored for Security Purposes.
            </p>
          </div>
        </section>
        <section className="flex gap-2 text-xs ml-auto mt-5">
          <div>
            &copy; 2020 - <span id="toyear_"></span> Nest Nepal Business
            Solutions Pvt. Ltd | All Rights Reserved.
          </div>
        </section>
      </section>
    </footer>
  );
}

export default Footer;
