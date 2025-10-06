import Link from "next/link";
import React from "react";

function Links() {
  return (
    <section className="px-4 lg:px-16 my-10">
      <div className="mb-10">
        <h1 className="text-7xl font-bold text-[#2C76D6] font-['source_serif_pro']">
          Sitemap
        </h1>
      </div>
      <div className="grid md:grid-cols-3 gap-9">
        <div className="flex flex-col gap-y-4">
          <h1 className="text-blue-500 mb-4 mt-8">Domains</h1>
          <h1 className="">
            {" "}
            <Link href="/domains"> Search Your Domain </Link>{" "}
          </h1>
          <h1>
            {" "}
            <Link href="https://myaccount.nestwebhost.com/cart.php?a=add&domain=transfer">
              Transfer Your Domain
            </Link>{" "}
          </h1>
          <h1>
            {" "}
            <Link href="/whois">WHOIS Lookup</Link>{" "}
          </h1>
        </div>
        <div className="flex flex-col gap-y-4">
          <h1 className="text-blue-500 mb-4 mt-8">Hostings</h1>
          <h1>
            {" "}
            <Link href="/web-hosting">Web Hosting</Link>{" "}
          </h1>
          <h1>
            {" "}
            <Link href="/cloud-hosting">Cloud Hosting</Link>{" "}
          </h1>
          <h1>
            {" "}
            <Link href="/wordpress-hosting-in-nepal">
              WordPress Hosting
            </Link>{" "}
          </h1>
          <h1>
            {" "}
            <Link href="/ecommerce-hosting-in-nepal">
              Managed eCommerce Hosting
            </Link>{" "}
          </h1>
        </div>
        <div className="flex flex-col gap-y-4">
          <h1 className="text-blue-500 mb-4 mt-8">Application Hosting</h1>
          <h1>
            {" "}
            <Link href="/nodejs-hosting-in-nepal">NodeJs Hosting</Link>{" "}
          </h1>
          <h1>
            {" "}
            <Link href="/python-hosting-in-nepal">Python Hosting</Link>{" "}
          </h1>
          <h1>
            {" "}
            <Link href="/django-hosting-in-nepal">Django Hosting</Link>{" "}
          </h1>
          <h1>
            {" "}
            <Link href="/tomcat-hosting-in-nepal">Tomcat Hosting</Link>{" "}
          </h1>
        </div>
      </div>
      <div className="grid md:grid-cols-3 gap-9">
        <div className="flex flex-col gap-y-4">
          <h1 className="text-blue-500 mb-4 mt-8">VPS</h1>
          <h1>
            {" "}
            <Link href="/nepal-based-vps-hosting">
              {" "}
              Nepal Based VPS Hosting
            </Link>{" "}
          </h1>
          <h1>
            {" "}
            <Link href="/vps-hosting">VPS Hosting in Nepal</Link>{" "}
          </h1>
        </div>
        <div className="flex flex-col gap-y-4">
          <h1 className="text-blue-500 mb-4 mt-8">Emails</h1>
          <h1>
            {" "}
            <Link href="/g-suite">GSuite</Link>{" "}
          </h1>
          <h1>
            {" "}
            <Link href="/g-suite">Google Workspace</Link>{" "}
          </h1>
          <h1>
            {" "}
            <Link href="/ox-app-suite">OX App Suite</Link>{" "}
          </h1>
        </div>
        <div className="flex flex-col gap-y-4">
          <h1 className="text-blue-500 mb-4 mt-8">Affiliate Program</h1>
          <h1>
            {" "}
            <Link href="/affiliates">Join Now</Link>{" "}
          </h1>
          <h1>
            {" "}
            <Link href="/affiliates/resources">Resources</Link>{" "}
          </h1>
        </div>
      </div>
      <div className="grid md:grid-cols-3 gap-9">
        <div className="flex flex-col gap-y-4">
          <h1 className="text-blue-500 mb-4 mt-8">Help</h1>
          <h1 className="">
            {" "}
            <Link href="https://myaccount.nestwebhost.com/knowledgebase">
              {" "}
              Knowledgebase{" "}
            </Link>{" "}
          </h1>
          <h1 className="">
            {" "}
            <Link href="https://myaccount.nestwebhost.com/supporttickets.php">
              {" "}
              Open a Support Ticket{" "}
            </Link>{" "}
          </h1>
          <h1 className="">
            {" "}
            <Link href="https://myaccount.nestwebhost.com/knowledgebase">
              {" "}
              Knowledgebase{" "}
            </Link>{" "}
          </h1>
        </div>
        <div className="flex flex-col gap-y-4">
          <h1 className="text-blue-500 mb-4 mt-8">Company</h1>
          <h1 className="">
            {" "}
            <Link href="/about-us/team"> Our Team </Link>{" "}
          </h1>
          <h1 className="">
            {" "}
            <Link href="/career"> Careers </Link>{" "}
          </h1>
          <h1 className="">
            {" "}
            <Link href="/support"> Support </Link>{" "}
          </h1>
          <h1 className="">
            {" "}
            <Link href="/contact"> Contact </Link>{" "}
          </h1>
        </div>
        <div className="flex flex-col gap-y-4">
          <h1 className="text-blue-500 mb-4 mt-8">Legal</h1>
          <h1 className="">
            {" "}
            <Link href="/terms-of-service"> Terms Of Services </Link>{" "}
          </h1>
          <h1 className="">
            {" "}
            <Link href="/privacy-policy"> Privacy Policy </Link>{" "}
          </h1>
        </div>
      </div>
    </section>
  );
}

export default Links;
