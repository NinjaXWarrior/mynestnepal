import { poppinsfont } from "@/components/font/poppins";
import Link from "next/link";

export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "Nest Nepal Privacy Policy: Your Data Protection Guide",
  description:
    "Nest Nepal's Privacy Policy ensures the utmost confidentiality and security of your personal information. Learn about our commitment to protecting your data.",
  keywords:
    "Privacy Policy, Data Security, Confidentiality, Personal Information, Privacy Assurance, Information Protection, Data Privacy, User Data, Privacy Commitment",

  openGraph: {
    title: "Nest Nepal Privacy Policy: Your Data Protection Guide",
    description:
      "Nest Nepal's Privacy Policy ensures the utmost confidentiality and security of your personal information. Learn about our commitment to protecting your data.",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
  },
};

export default async function page() {
  return (
    <>
      <section>
        {/* <!-- First header --> */}
        <div
          class={
            "text-3xl md:text-5xl font-[600] text-[#E3E3E3] bg-[#1818B3] flex items-center justify-center flex-col text-center py-10 md:py-[84px] bg-[url(/images/other/journeybg.png)] bg-bottom bg-no-repeat bg-contain " +
            poppinsfont
          }
        >
          <div className="container">
            Privacy Policy
            <div
              className={
                "font-[400] text-[16px] mt-8 pb-4 leading-6 " + poppinsfont
              }
            >
              Please review this privacy policy diligently, as it holds crucial
              details concerning your rights and options under the law.
            </div>
          </div>
        </div>
        <div className="container flex flex-row flex-wrap my-10">
          <div
            className={
              "basis-full md:basis-3/12 w-full rounded-[8px] border-[1px] border-[#1818B3] h-fit p-5 flex flex-col items-start justify-center gap-3 text-[16px] text-[#393939] " +
              poppinsfont
            }
          >
            <Link href="/terms-of-service">Terms of Services</Link>
            <Link href="/privacy-policy" className="font-[600] text-[#1818B3]">
              Privacy Policy
            </Link>
          </div>
          <div className="hidden md:block basis-1/12"></div>
          <div className="basis-full md:basis-8/12 mt-8 md:mt-0">
            {/* <!-- First header --> */}
            <h2 class="font-semibold text-lg text-[#242424]">Overview</h2>

            <p class="font-light text-[#212529] text-sm mt-2">
              We only ask for and store the minimal personal information we need
              in order to provide an excellent service. This includes your email
              address, name and location.
            </p>
            <p class="font-light text-[#212529] text-sm mt-4">
              We take your privacy and security very seriously. We will never
              pass any of your details on to third parties for any purpose,
              except when we are required to by law enforcement agencies.
            </p>
            <p class="font-light text-[#212529] text-sm mt-4">
              Nest Nepal Hosting does not store credit card information. We use
              third-party payment processors who provide us with a token. If you
              remove a card from your account, we remove the card from the third
              party provider, and destroy any records of the token.
            </p>

            {/* <!-- Next section --> */}
            <h2 class="font-semibold text-lg text-[#242424] mt-5">
              The type of personal information we collect
            </h2>
            <p class="font-light text-[#212529] text-sm mt-2">
              Registration Information: All the Information you Put at the Time
              of Filling Up the Registration Form.
            </p>
            <p class="font-light text-[#212529] text-sm mt-4">
              Account Login Information: Information Regarding your login
              details, email address, Phone number and Order Login Credentials.
            </p>
            <p class="font-light text-[#212529] text-sm mt-4">
              Information Posted on Support Ticket or Live Chat: All the
              information are collected which are posted on ticket system or
              live chat system along with the Screenshot (if any).
            </p>
            <p class="font-light text-[#212529] text-sm mt-4">
              Product Information: All the information regarding the product
              subscribed by the customer from Nest Nepal may be collected for
              support purpose or legal purpose.
            </p>

            {/* <!-- Next section --> */}
            <h2 class="font-semibold text-lg text-[#242424] mt-5">
              Deletion of your Data
            </h2>
            <p class="font-light text-[#212529] text-sm mt-2">
              Users can request Data Deletion by Creating a Support Ticket at
              Nest Nepal. The Support ticket can be created by clicking the link
              here or by emailing us at support@nestnepal.com
            </p>

            {/* <!-- Next section --> */}
            <h2 class="font-semibold text-lg text-[#242424] mt-5">
              We use your personal information in the following cases:
            </h2>
            <p class="font-light text-[#212529] text-sm mt-2">
              Nest Nepal uses the information it collects about you in the
              following ways:
            </p>
            <p class="font-light text-[#212529] text-sm mt-4">
              1. To respond to any requests from you regarding sales and
              support.
            </p>
            <p class="font-light text-[#212529] text-sm mt-4">
              2. To contact you regarding any agreements or accepted terms that
              you may have with Nest Nepal for the Services.
            </p>
            <p class="font-light text-[#212529] text-sm mt-4">
              3. To provide you with marketing emails, special offers,
              advertising campaigns, or newsletters.
            </p>
            <p class="font-light text-[#212529] text-sm mt-4">
              4. To provide you with information logs associated with the use of
              Nest Nepal’s Services.
            </p>
            <p class="font-light text-[#212529] text-sm mt-4">
              5. To contact you regarding functionality changes to our Services
              or Website.
            </p>
            <p class="font-light text-[#212529] text-sm mt-4">
              6. To develop new features and functionality to our Services and
              Website.
            </p>
            <p class="font-light text-[#212529] text-sm mt-4">
              7. To collect payment and bill for our Services.
            </p>
            <p class="font-light text-[#212529] text-sm mt-4">
              8. To help personalize searches.
            </p>
            <p class="font-light text-[#212529] text-sm mt-4">
              9. To diagnose problems.
            </p>
            <p class="font-light text-[#212529] text-sm mt-4">
              10. To find and prevent fraud.
            </p>
            <p class="font-light text-[#212529] text-sm mt-4">
              11. To register your domain.
            </p>
            <p class="font-light text-[#212529] text-sm mt-4">
              12. To carry out other purposes as disclosed to you through the
              Website, or found in terms or an agreement between you and Nest
              Nepal.
            </p>
            <p class="font-light text-[#212529] text-sm mt-4">
              13. Process for other purposes for which we obtain your consent.
            </p>

            {/* <!-- Next section --> */}
            <h2 class="font-semibold text-lg text-[#242424] mt-5">
              We Share your personal information in the following cases:
            </h2>
            <p class="font-light text-[#212529] text-sm mt-2">
              NestNepal shares the information it collects about you in the
              following ways:
            </p>
            <p class="font-light text-[#212529] text-sm mt-4">
              1. Third Party Providers – NestNepal may share your information
              with third party providers that provide services on our behalf or
              resellers who provide Nest Nepal Services. These companies may
              assist with marketing support, processing credit card payments,
              content delivery, email, providing sales leads, and customer
              support. Third party providers may only process personal
              information pursuant to Nest Nepal’s instructions, and in
              compliance with the Privacy Policy.
            </p>
            <p class="font-light text-[#212529] text-sm mt-4">
              2. Advertising – Based on the cookies and other tracking devices,
              we may work with advertising companies to display ads that may be
              of interest to you.
            </p>
            <p class="font-light text-[#212529] text-sm mt-4">
              3. Business Transactions – To provide information to a third party
              in the event of any disposition of all or any portion of our
              business (e.g. reorganization, sale, assignment, bankruptcy).
            </p>
            <p class="font-light text-[#212529] text-sm mt-4">
              4. Aggregated or De-identified Data – We may disclose or use
              aggregated or de-identified information with third party providers
              for research purposes relating to our Services.
            </p>
            <p class="font-light text-[#212529] text-sm mt-4">
              5. As Required by Law or Similar Investigations – To comply with
              legal obligations (e.g. subpoena) or investigate potential legal
              violations. Nest Nepal may be required to share personal data in
              response to lawful requests from public authorities including to
              meet national security and/or law enforcement requirements.
            </p>
            <p class="font-light text-[#212529] text-sm mt-4">
              6. Safety – We may disclose your information to protect and defend
              the safety of Nest Nepal in connection with investigating and
              preventing fraud or security issues.
            </p>
            <p class="font-light text-[#212529] text-sm mt-4">
              7. Consent – NestNepal may share your information with your
              consent.
            </p>

            {/* <!-- Next section --> */}
            <h2 class="font-semibold text-lg text-[#242424] mt-5">
              Data Subject Rights
            </h2>
            <p class="font-light text-[#212529] text-sm mt-2">
              For individuals in the EEA, Nest Nepal’s legal basis for
              collecting and using your personal information will depend on the
              personal information collected and the specific context in which
              we collect it. Nest Nepal’s will process personal information from
              you where, a) we have your consent to do so, b) where processing
              is necessary for Nest Nepal’s to perform Services pursuant to an
              agreement, or c) where processing is in our legitimate interests
              and not overridden by your data protection interests or
              fundamental rights and freedoms. In some cases, we may also have a
              legal obligation to collect personal information, or may otherwise
              need the personal information to protect your vital interests or
              those of another person. At any time, you have the right to
              withdraw or decline consent. If you do not provide the requested
              information, Nest Nepal will not be able to perform Services for
              you. Also, you have the right to object where we rely on our
              legitimate interests to process your personal information.
            </p>

            {/* <!-- Next section --> */}
            <h2 class="font-semibold text-lg text-[#242424] mt-5">
              Amendments
            </h2>
            <p class="font-light text-[#212529] text-sm mt-2">
              Nest Nepal reserves the right to modify this Privacy Policy at any
              time, however, should we change the Privacy Policy in a material
              way, a notice will be posted on our website along with the updated
              Privacy Policy. If you disagree with the changes, you may
              terminate your Services.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
