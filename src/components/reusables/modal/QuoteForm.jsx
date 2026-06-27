"use client";

import { memo } from "react";
import { Loader2 } from "lucide-react";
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
}) {
  return (
    <div className="col-span-1 lg:col-span-6 bg-white rounded-xl p-5 sm:p-6 md:p-8 shadow-inner">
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

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-[#146DE1] hover:bg-[#0f5ac2] text-white font-bold py-2.5 px-4 rounded-md flex items-center justify-center gap-2 transition-colors disabled:cursor-not-allowed disabled:opacity-70 cursor-pointer text-sm"
        >
          {loading ? (
            <>
              <Loader2 className="size-4 animate-spin" />
              Processing Quote Request...
            </>
          ) : (
            "Request a Quote"
          )}
        </button>
      </form>
    </div>
  );
}

export default memo(QuoteForm);
