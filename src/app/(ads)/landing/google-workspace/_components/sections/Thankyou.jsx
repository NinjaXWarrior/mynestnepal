
"use client";

import Header from "./Header";
import Footer from "./Footer";
import Faq from "./Faq";
import Sales from "./Sales";

export default function Thankyou() {
  return (
    <>
      <Header />

      <main className="bg-gray-50 min-h-screen">

        {/* Blue Success Banner */}
        <section className="px-4 mt-6">
          <div className=" h-full w-full">
            <div className="bg-linear-to-r from-blue-700 to-blue-900 rounded-xl py-16 text-center">
              <h1 className="text-white text-4xl md:text-6xl font-semibold">
                All Done
              </h1>
            </div>
          </div>
        </section>

        {/* Thank You Message */}
        <section className="px-4 md:px-6 mt-12 text-center">
          <div className="max-w-2xl mx-auto space-y-6">
            <h2 className="text-2xl font-medium text-gray-800">
              Thank you for the submission
            </h2>

            <p className="text-gray-600 leading-relaxed">
              Our team has received your quotation request for Google Workspace.
              One of our certified specialists will contact you shortly to
              understand your requirements and provide the best pricing and
              plan options for your business.
            </p>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="mt-16 px-4 sm:px-6">
          <div className="max-w-4xl mx-auto">
            <Faq />
          </div>
        </section>

        {/* Sales Contact Card */}

        <Sales />
      </main>

      <Footer />
    </>
  );
}