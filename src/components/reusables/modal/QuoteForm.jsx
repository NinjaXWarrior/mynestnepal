"use client";

import { memo, Suspense } from "react";
import { Loader2, X } from "lucide-react";
import ReCAPTCHA from "react-google-recaptcha";
import CountrySelector from "./CountrySelector";
import ProductSelector from "./ProductSelector";
import { RECAPTCHA_SITE_KEY } from "./constants";

function QuoteForm({
  quoteData,
  errors,
  selectedProducts,
  selectedCountry,
  phoneValue,
  loading,
  recaptchaRef,
  setTextField,
  handlePhoneChange,
  handleCountryChange,
  handleProductToggle,
  handleProductRemove,
  handleCaptcha,
  handleSubmit,
  onClose,
}) {
  return (
    <div className="col-span-1 lg:col-span-6 bg-white  p-5 sm:p-6 md:p-8 shadow-inner">
      <div className="flex gap-4 justify-between items-center mb-8 border-b border-gray-200 pb-4">
        <h3 className="text-2xl font-medium ">Enter Your Details</h3>
        <button
          onClick={onClose}
          className="  hover:scale-110  duration-300 rounded-full text-gray-500 transition-all cursor-pointer"
        >
          <X size={25} />
        </button>
      </div>
      <form
        className="space-y-4"
        onSubmit={(e) => { e.preventDefault(); if (!loading) handleSubmit(); }}
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-base font-bold text-gray-700 mb-1">
              First Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              maxLength={30}
              placeholder="First Name"
              value={quoteData.firstName}
              onChange={(e) => setTextField("firstName", e.target.value)}
              className="w-full px-3 py-2 text-base bg-white border border-gray-200 rounded-md focus:ring-1 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all placeholder:text-gray-400"
            />
            {errors.firstName && <p className="mt-0.5 text-xs text-red-600">{errors.firstName}</p>}
          </div>

          <div>
            <label className="block text-base font-bold text-gray-700 mb-1">
              Last Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              maxLength={30}
              placeholder="Last Name"
              value={quoteData.lastName}
              onChange={(e) => setTextField("lastName", e.target.value)}
              className="w-full px-3 py-2 text-base bg-white border border-gray-200 rounded-md focus:ring-1 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all placeholder:text-gray-400"
            />
            {errors.lastName && <p className="mt-0.5 text-xs text-red-600">{errors.lastName}</p>}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <CountrySelector
            selectedCountry={selectedCountry}
            onCountryChange={handleCountryChange}
            phoneValue={phoneValue}
            onPhoneChange={handlePhoneChange}
            error={errors.phoneNumber}
          />

          <div>
            <label className="block text-base font-bold text-gray-700 mb-1">
              Email Address <span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              placeholder="Email Address"
              value={quoteData.email}
              onChange={(e) => setTextField("email", e.target.value)}
              className="w-full px-3 py-2 text-base bg-white border border-gray-200 rounded-md focus:ring-1 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all placeholder:text-gray-400"
            />
            {errors.email && <p className="mt-0.5 text-xs text-red-600">{errors.email}</p>}
          </div>
        </div>

        <ProductSelector
          selectedProducts={selectedProducts}
          onToggle={handleProductToggle}
          onRemove={handleProductRemove}
          error={errors.productInterested}
        />

        <div>
          <label className="block text-base font-bold text-gray-700 mb-1">
            Requirements <span className="text-red-500">*</span>
          </label>
          <textarea
            rows={3}
            placeholder="Enter your requirements"
            value={quoteData.message}
            onChange={(e) => setTextField("message", e.target.value)}
            className="w-full px-3 py-2 text-base border border-gray-200 rounded-md focus:ring-1 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all placeholder:text-gray-400 resize-none"
          />
          {errors.message && <p className="mt-0.5 text-xs text-red-600">{errors.message}</p>}
        </div>

        <Suspense fallback={<div className="w-20"></div>
        }>
          <div className="py-1">
            {RECAPTCHA_SITE_KEY ? (
              <div className="w-full overflow-hidden max-w-[304px]">
                <ReCAPTCHA
                  ref={recaptchaRef}
                  sitekey={RECAPTCHA_SITE_KEY}
                  onChange={handleCaptcha}
                  className="scale-90 origin-left"
                />
              </div>
            ) : (
              <p className="text-xs text-red-600">Captcha is not configured.</p>
            )}
            {errors.recaptcha && <p className="mt-1 text-xs text-red-600">{errors.recaptcha}</p>}
          </div>
        </Suspense>


        <div className="flex border-t border-gray-200 mt-5 pt-6 gap-4 xl:gap-6 items-center">
          <button onClick={onClose} className="border  hover:border-red-500 hover:text-red-500 hover:scale-110 transition-all duration-100! rounded-lg border-gray-200 px-8 py-3">
            Cancel
          </button>

          <button
            type="submit"
            disabled={loading}
            className="rounded-lg flex gap-2 items-center  hover:scale-110 transition-all duration-200  bg-[linear-gradient(116deg,#1A326D_28.88%,#045DC3_98.12%)] shadow-[0_1px_2px_0_rgba(16,24,40,0.04),0_1px_2px_0_rgba(16,24,40,0.04)] px-4 py-3 text-white"        >
            {loading ? (
              <>
                <Loader2 className="size-4 animate-spin" />
                Processing Quote Request...
              </>
            ) : (
              <>
                Request a Quote
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M13.3333 1.66602V4.99935M6.66667 1.66602V4.99935M2.5 8.33268H17.5M4.16667 3.33268H15.8333C16.7538 3.33268 17.5 4.07887 17.5 4.99935V16.666C17.5 17.5865 16.7538 18.3327 15.8333 18.3327H4.16667C3.24619 18.3327 2.5 17.5865 2.5 16.666V4.99935C2.5 4.07887 3.24619 3.33268 4.16667 3.33268Z" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}

export default memo(QuoteForm);
