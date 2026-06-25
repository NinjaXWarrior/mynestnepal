"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { X, ChevronDown, Check, Search, Loader2 } from "lucide-react";
import {
  getCountryCallingCode,
  parsePhoneNumberFromString,
} from "libphonenumber-js";
import ReCAPTCHA from "react-google-recaptcha";
import { Icon } from "@iconify/react";
import { FLAG_KEYS, PRODUCTS } from "./appointmentModal";

// ─── Custom Dropdown ──────────────────────────────────────────────────────────

function Dropdown({ open, onClose, trigger, content }) {
  const ref = useRef(null);

  useEffect(() => {
    if (!open) return;
    const handleClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) onClose();
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [open, onClose]);

  return (
    <div ref={ref} className="relative">
      {trigger}
      {open && (
        <div className="absolute top-full left-0 mt-1 z-[1000] bg-white border border-gray-200 rounded-md shadow-lg">
          {content}
        </div>
      )}
    </div>
  );
}

// ─── Flag / Country helpers ───────────────────────────────────────────────────

const FLAG_KEY_TO_DIAL_ISO = {
  "gb-eng": "GB",
  "gb-nir": "GB",
  "gb-sct": "GB",
  "gb-wls": "GB",
  eu: "",
  um: "US",
};

const FLAG_KEY_TO_DISPLAY_ISO = {
  "gb-eng": "GB",
  "gb-nir": "GB",
  "gb-sct": "GB",
  "gb-wls": "GB",
  um: "US",
};

const DISPLAY_NAMES = new Intl.DisplayNames(["en"], { type: "region" });

const getDialCode = (flagKey) => {
  const dialIso = FLAG_KEY_TO_DIAL_ISO[flagKey] ?? flagKey.toUpperCase();
  if (!dialIso) return "+";
  try {
    return `+${getCountryCallingCode(dialIso)}`;
  } catch {
    return "+";
  }
};

const getDialIso = (flagKey) => {
  const dialIso = FLAG_KEY_TO_DIAL_ISO[flagKey] ?? flagKey.toUpperCase();
  return dialIso ? dialIso : null;
};

const getDisplayName = (flagKey) => {
  const displayIso = FLAG_KEY_TO_DISPLAY_ISO[flagKey] ?? flagKey.toUpperCase();
  return DISPLAY_NAMES.of(displayIso) ?? displayIso;
};

const getSearchText = (name, code, flagKey) =>
  [name, code, code.replace("+", ""), flagKey.replace(/-/g, " ")]
    .join(" ")
    .toLowerCase();

const COUNTRIES = FLAG_KEYS.map((flagKey) => {
  const name = getDisplayName(flagKey) ?? flagKey.toUpperCase();
  const code = getDialCode(flagKey);
  return {
    flagKey,
    name,
    code,
    flagSrc: `/revamp/svg/${flagKey}.svg`,
    searchText: getSearchText(name, code, flagKey),
  };
});

const DEFAULT_COUNTRY =
  COUNTRIES.find((country) => country.flagKey === "np") ?? COUNTRIES[0];

// ─── Component ────────────────────────────────────────────────────────────────

export default function Modal({ isOpen, onClose }) {
  useEffect(() => {
    if (typeof window === "undefined") return;

    const applyChatwootVisibility = () => {
      const chatwoot = window.$chatwoot;

      if (chatwoot?.setSettings) {
        chatwoot.setSettings({ hideMessageBubble: isOpen });
      } else {
        window.chatwootSettings = {
          ...(window.chatwootSettings ?? {}),
          hideMessageBubble: isOpen,
        };
      }

      if (chatwoot?.toggleBubbleVisibility) {
        chatwoot.toggleBubbleVisibility(isOpen ? "hide" : "show");
      }

      if (isOpen) {
        chatwoot?.toggle?.("close");
      }
    };

    window.addEventListener("chatwoot:ready", applyChatwootVisibility);
    applyChatwootVisibility();
    document.body.classList.toggle("chatwoot-hidden", isOpen);

    return () => {
      window.removeEventListener("chatwoot:ready", applyChatwootVisibility);
      document.body.classList.remove("chatwoot-hidden");
    };
  }, [isOpen]);

  const [errors, setErrors] = useState({
    fullName: "",
    phoneNumber: "",
    email: "",
    productInterested: "",
    message: "",
    recaptcha: "",
  });

  const [quoteData, setQuoteData] = useState(() => ({
    fullName: "",
    phoneNumber: `${DEFAULT_COUNTRY.code} `,
    email: "",
    productInterested: "",
    message: "",
  }));

  const [selectedProducts, setSelectedProducts] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [popoverOpen, setPopoverOpen] = useState(false);
  const [countryOpen, setCountryOpen] = useState(false);
  const [countryQuery, setCountryQuery] = useState("");
  const [selectedCountry, setSelectedCountry] = useState(DEFAULT_COUNTRY);
  const [phoneValue, setPhoneValue] = useState(DEFAULT_COUNTRY.code + " ");
  const [loading, setLoading] = useState(false);
  const [reCaptchaToken, setReCaptchaToken] = useState(null);
  const recaptchaRef = useRef(null);
  const [statusModal, setStatusModal] = useState({
    open: false,
    type: "success",
    message: "",
  });

  const recaptchaSiteKey = "6LfffegsAAAAAB1DkQPCGvCnH9AbddeYBpG3f4p8";

  const filteredProducts = useMemo(
    () =>
      PRODUCTS.filter((product) =>
        product.toLowerCase().includes(searchQuery.toLowerCase()),
      ),
    [searchQuery],
  );

  const removeProduct = (productToRemove) => {
    setSelectedProducts((prev) =>
      prev.filter((product) => product !== productToRemove),
    );
  };

  const filteredCountries = useMemo(() => {
    const q = countryQuery.trim().toLowerCase().replace(/^\+/, "");
    if (!q) return COUNTRIES;
    return COUNTRIES.filter((country) => country.searchText.includes(q));
  }, [countryQuery]);

  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  const updatePhoneValue = (nextValue) => {
    setPhoneValue(nextValue);
    setQuoteData((prev) => ({ ...prev, phoneNumber: nextValue.trim() }));
    if (errors.phoneNumber) {
      setErrors((prev) => ({ ...prev, phoneNumber: "" }));
    }
  };

  const openStatusModal = (type, message) => {
    setStatusModal({ open: true, type, message });
    onClose();
  };

  const closeStatusModal = () => {
    setStatusModal((prev) => ({ ...prev, open: false }));
  };

  const validatePhoneNumber = (phoneNumber, countryFlagKey) => {
    const dialIso = getDialIso(countryFlagKey);
    const parsed = dialIso
      ? parsePhoneNumberFromString(phoneNumber, dialIso)
      : parsePhoneNumberFromString(phoneNumber);

    if (!parsed) return { valid: false, reason: "invalid" };
    if (!parsed.isPossible()) return { valid: false, reason: "length" };
    if (!parsed.isValid()) return { valid: false, reason: "invalid" };
    return { valid: true };
  };

  const validateEmail = (email) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  };

  const onCaptchaChange = (token) => {
    if (token) {
      setReCaptchaToken(token);
      if (errors.recaptcha) {
        setErrors((prev) => ({ ...prev, recaptcha: "" }));
      }
    }
  };

  const handleGetQuote = async () => {
    const nextErrors = {
      fullName: "",
      phoneNumber: "",
      email: "",
      productInterested: "",
      message: "",
      recaptcha: "",
    };

    if (!quoteData.fullName || !quoteData.fullName.trim()) {
      nextErrors.fullName = "Please enter your full name.";
    } else if (
      quoteData.fullName.trim().split(/\s+/).filter(Boolean).length < 2
    ) {
      nextErrors.fullName = "Please enter your first and last name.";
    } else if (quoteData.fullName.trim().length < 4) {
      nextErrors.fullName = "Full name must be at least 4 characters.";
    }

    if (!quoteData.phoneNumber || !quoteData.phoneNumber.trim()) {
      nextErrors.phoneNumber = "Please enter your phone number.";
    } else {
      const phoneValidation = validatePhoneNumber(
        quoteData.phoneNumber.replace(/-/g, ""),
        selectedCountry.flagKey,
      );
      if (!phoneValidation.valid) {
        nextErrors.phoneNumber =
          phoneValidation.reason === "length"
            ? "Phone number length does not match the selected country."
            : "Please enter a valid phone number for the selected country.";
      }
    }

    if (!quoteData.email || !quoteData.email.trim()) {
      nextErrors.email = "Please enter your email.";
    } else if (!validateEmail(quoteData.email)) {
      nextErrors.email = "Please enter a valid email address.";
    }

    if (!quoteData.productInterested || !quoteData.productInterested.trim()) {
      nextErrors.productInterested =
        "Please enter the product you are interested in.";
    }

    if (!quoteData.message || !quoteData.message.trim()) {
      nextErrors.message = "Please enter a message.";
    }

    if (!recaptchaSiteKey) {
      nextErrors.recaptcha =
        "Captcha is not configured. Please contact support.";
    } else if (!reCaptchaToken) {
      nextErrors.recaptcha = "Please verify that you are not a robot.";
    }

    if (Object.values(nextErrors).some(Boolean)) {
      setErrors(nextErrors);
      return;
    }

    setLoading(true);

    const data = {
      fullName: quoteData.fullName.trim(),
      phoneNumber: quoteData.phoneNumber.trim().replace(/-/g, ""),
      email: quoteData.email.trim(),
      productInterested: quoteData.productInterested.trim(),
      message: quoteData.message.trim(),
      agreeTerms: true,
      recaptcha: reCaptchaToken,
    };

    try {
      const response = await fetch("/api/quote", {
        method: "POST",
        body: JSON.stringify(data),
      });

      let responseJson = {};
      try {
        responseJson = await response.json();
      } catch {
        responseJson = {};
      }

      if (!response.ok) {
        return openStatusModal(
          "error",
          responseJson.error || responseJson.message || "Something went wrong.",
        );
      }

      setQuoteData({
        fullName: "",
        phoneNumber: `${selectedCountry.code} `,
        email: "",
        productInterested: "",
        message: "",
      });
      setErrors({
        fullName: "",
        phoneNumber: "",
        email: "",
        productInterested: "",
        message: "",
        recaptcha: "",
      });
      setReCaptchaToken(null);
      recaptchaRef.current?.reset();
      setSelectedProducts([]);
      updatePhoneValue(`${selectedCountry.code} `);
      openStatusModal(
        "success",
        responseJson.message ||
          "Your request has been sent successfully. Our team will contact you shortly.",
      );
    } catch {
      openStatusModal("error", "Something went wrong. Please try again shortly.");
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen && !statusModal.open) return null;

  return (
    <>
      {isOpen && (
        <div className="fixed inset-0 z-999 flex items-center justify-center bg-black/60 backdrop-blur-sm px-2 sm:p-4">
          {/* Modal Container */}
          <div className="relative w-full max-w-270 bg-white rounded-lg sm:rounded-2xl shadow-2xl max-h-[95vh] overflow-y-auto">

            {/* Header — border-b removed */}
            <h2 className="text-lg sm:text-xl lg:text-2xl py-4 sm:py-5 px-4 sm:px-6 lg:px-12 flex justify-between items-center w-full font-bold text-slate-900">
              Book your appointment
              <button
                onClick={onClose}
                className="absolute top-3 sm:top-4 cursor-pointer right-3 sm:right-4 z-10 p-2 hover:text-gray-900 transition-colors"
              >
                <X size={22} className="sm:size-6" />
              </button>
            </h2>

            {/* Body — image hidden below lg, content centered */}
            <div className="flex flex-row items-center justify-center gap-6 sm:gap-8 lg:gap-12">

              {/* Left Side: only visible on lg+ */}
              <div className="hidden lg:block my-4 shrink-0 w-100 self-stretch relative">
                <div className="rounded-2xl">
                  <Image
                  src="/revamp/modal/modal.webp"
                  alt="Hosting Stats"
                  fill
                  className="object-cover rounded-2xl"
                />
                </div>
              </div>

              {/* Right Side: Form */}
              <div className="w-full lg:max-w-lg px-4 sm:px-6 lg:px-8 py-2 sm:py-4 pb-4 sm:pb-6">
                <form
                  className="space-y-4 sm:space-y-5"
                  onSubmit={(event) => {
                    event.preventDefault();
                    if (!loading) handleGetQuote();
                  }}
                >
                  {/* Full Name */}
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                      Your full Name
                    </label>
                    <input
                      type="text"
                      maxLength={55}
                      placeholder="e.g. Brad Doe"
                      value={quoteData.fullName}
                      onChange={(event) => {
                        const nextValue = event.target.value;
                        setQuoteData((prev) => ({ ...prev, fullName: nextValue }));
                        if (errors.fullName && nextValue.trim()) {
                          setErrors((prev) => ({ ...prev, fullName: "" }));
                        }
                      }}
                      className="w-full px-3 sm:px-4 text-sm placeholder:text-sm py-2 bg-white border border-gray-200 rounded-sm sm:rounded-md focus:ring-2 focus:ring-blue-400 focus:border-transparent outline-none transition-all placeholder:text-gray-300"
                    />
                    {errors.fullName && (
                      <p className="mt-1 text-xs text-red-600">{errors.fullName}</p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
                    {/* Email */}
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                        Your email address
                      </label>
                      <input
                        type="email"
                        placeholder="e.g. john@example.com"
                        value={quoteData.email}
                        onChange={(event) => {
                          const nextValue = event.target.value;
                          setQuoteData((prev) => ({ ...prev, email: nextValue }));
                          if (errors.email && nextValue.trim()) {
                            setErrors((prev) => ({ ...prev, email: "" }));
                          }
                        }}
                        className="w-full px-3 sm:px-4 text-sm placeholder:text-sm py-2 bg-white border border-gray-200 rounded-sm sm:rounded-md focus:ring-2 focus:ring-blue-400 focus:border-transparent outline-none transition-all placeholder:text-gray-300"
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs text-red-600">{errors.email}</p>
                      )}
                    </div>

                    {/* Phone */}
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                        Phone number
                      </label>
                      <div className="flex">
                        {/* Country Dropdown */}
                        <Dropdown
                          open={countryOpen}
                          onClose={() => setCountryOpen(false)}
                          trigger={
                            <button
                              type="button"
                              onClick={() => setCountryOpen((prev) => !prev)}
                              className="flex items-center gap-2 px-2 sm:px-3 border border-r-0 border-gray-200 rounded-l-sm sm:rounded-l-lg text-sm bg-white h-full"
                            >
                              <Image
                                src={selectedCountry.flagSrc}
                                alt={selectedCountry.name}
                                width={20}
                                height={20}
                              />
                              <ChevronDown size={14} className="text-gray-500" />
                            </button>
                          }
                          content={
                            <div className="w-[170px]">
                              <div className="flex items-center px-3 border-b border-gray-100">
                                <Search size={16} className="text-gray-400 mr-2 shrink-0" />
                                <input
                                  type="text"
                                  placeholder="Search country..."
                                  value={countryQuery}
                                  onChange={(e) => setCountryQuery(e.target.value)}
                                  className="w-full py-3 bg-transparent text-sm outline-none placeholder:text-gray-400"
                                />
                              </div>
                              <div className="max-h-60 overflow-y-auto p-1">
                                {filteredCountries.length === 0 ? (
                                  <div className="py-6 text-center text-sm text-gray-500">
                                    No country found.
                                  </div>
                                ) : (
                                  filteredCountries.map((country) => (
                                    <div
                                      key={country.flagKey}
                                      onClick={() => {
                                        setSelectedCountry(country);
                                        setCountryOpen(false);
                                        setCountryQuery("");
                                        updatePhoneValue(`${country.code} `);
                                      }}
                                      className={`flex items-center gap-2 px-2 py-2 text-sm cursor-pointer transition-colors rounded-sm ${
                                        selectedCountry.flagKey === country.flagKey
                                          ? "bg-blue-50 font-medium text-blue-900"
                                          : "hover:bg-gray-100/50"
                                      }`}
                                    >
                                      <Image
                                        src={country.flagSrc}
                                        alt={country.name}
                                        width={20}
                                        height={20}
                                      />
                                      <span className="truncate">{country.name}</span>
                                    </div>
                                  ))
                                )}
                              </div>
                            </div>
                          }
                        />

                        <input
                          type="tel"
                          placeholder="(000) 000-0000"
                          value={phoneValue}
                          onChange={(e) => {
                            const rawInput = e.target.value;
                            const prefix = selectedCountry.code + " ";

                            let local = rawInput.startsWith(prefix)
                              ? rawInput.slice(prefix.length)
                              : rawInput.replace(/^\+\d+\s*/, "");

                            local = local.replace(/[^0-9]/g, "");

                            let formatted = local;
                            if (selectedCountry.flagKey === "np") {
                              local = local.slice(0, 10);
                              formatted =
                                local.length > 3
                                  ? local.slice(0, 3) + "-" + local.slice(3)
                                  : local;
                            }

                            updatePhoneValue(prefix + formatted);
                          }}
                          className="w-full px-2 pl-2 text-sm placeholder:text-sm py-2 border border-gray-200 rounded-r-sm sm:rounded-r-lg focus:border-blue-400 focus:ring-1 focus:ring-inset focus:ring-blue-400 outline-none transition-colors placeholder:text-gray-300"
                        />
                      </div>
                      {errors.phoneNumber && (
                        <p className="mt-1 text-xs text-red-600">{errors.phoneNumber}</p>
                      )}
                    </div>
                  </div>

                  {/* Product Interested */}
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                      Product Interested
                    </label>
                    <Dropdown
                      open={popoverOpen}
                      onClose={() => setPopoverOpen(false)}
                      trigger={
                        <button
                          type="button"
                          onClick={() => setPopoverOpen((prev) => !prev)}
                          className="w-full flex items-center justify-between px-3 sm:px-4 py-2 border border-gray-200 rounded-sm sm:rounded-md focus:ring-2 focus:ring-blue-400 focus:border-transparent outline-none transition-all bg-white text-left text-gray-700"
                        >
                          <span
                            className={
                              selectedProducts.length
                                ? "text-gray-700 flex gap-2 flex-wrap"
                                : "text-gray-400"
                            }
                          >
                            {selectedProducts.length ? (
                              selectedProducts.map((p) => (
                                <span
                                  key={p}
                                  className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full mr-2 flex flex-row justify-center items-center gap-0.5"
                                >
                                  {p}
                                  <button
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      removeProduct(p);
                                    }}
                                  >
                                    <X
                                      size={12}
                                      className="text-blue-900/40 hover:text-red-400 cursor-pointer"
                                    />
                                  </button>
                                </span>
                              ))
                            ) : (
                              "Please select your option"
                            )}
                          </span>
                          <ChevronDown size={18} className="text-gray-400" />
                        </button>
                      }
                      content={
                        <div className="w-full min-w-[200px]">
                          <div className="flex items-center px-3 border-b border-gray-100">
                            <Search size={16} className="text-gray-400 mr-2 shrink-0" />
                            <input
                              type="text"
                              placeholder="Search products..."
                              value={searchQuery}
                              onChange={(e) => setSearchQuery(e.target.value)}
                              className="w-full py-3 bg-transparent text-sm outline-none placeholder:text-gray-400"
                            />
                          </div>
                          <div className="max-h-60 overflow-y-auto p-1">
                            {filteredProducts.length === 0 ? (
                              <div className="py-6 text-center text-sm text-gray-500">
                                No product found.
                              </div>
                            ) : (
                              filteredProducts.map((product) => (
                                <div
                                  key={product}
                                  onClick={() => {
                                    setSelectedProducts((prev) => {
                                      const exists = prev.includes(product);
                                      const next = exists
                                        ? prev.filter((p) => p !== product)
                                        : [...prev, product];
                                      setQuoteData((prevQ) => ({
                                        ...prevQ,
                                        productInterested: next.join(", "),
                                      }));
                                      if (errors.productInterested && next.length) {
                                        setErrors((prevE) => ({
                                          ...prevE,
                                          productInterested: "",
                                        }));
                                      }
                                      return next;
                                    });
                                    setSearchQuery("");
                                  }}
                                  className={`flex items-center justify-between px-2 py-2 text-sm rounded-sm cursor-pointer transition-colors ${
                                    selectedProducts.includes(product)
                                      ? "bg-blue-50 font-medium text-blue-900"
                                      : "hover:bg-gray-100/50"
                                  }`}
                                >
                                  {product}
                                  {selectedProducts.includes(product) && (
                                    <Check size={16} className="text-blue-600" />
                                  )}
                                </div>
                              ))
                            )}
                          </div>
                        </div>
                      }
                    />
                    {errors.productInterested && (
                      <p className="mt-1 text-xs text-red-600">
                        {errors.productInterested}
                      </p>
                    )}
                  </div>

                  {/* Requirement */}
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                      Requirement
                    </label>
                    <textarea
                      rows={3}
                      placeholder="e.g Need domain for high traffic website"
                      value={quoteData.message}
                      onChange={(event) => {
                        const nextValue = event.target.value;
                        setQuoteData((prev) => ({ ...prev, message: nextValue }));
                        if (errors.message && nextValue.trim()) {
                          setErrors((prev) => ({ ...prev, message: "" }));
                        }
                      }}
                      className="w-full px-3 sm:px-4 text-sm placeholder:text-sm py-2 border border-gray-200 rounded-sm sm:rounded-md focus:ring-2 focus:ring-blue-400 focus:border-transparent outline-none transition-all placeholder:text-gray-300 resize-none"
                    />
                    {errors.message && (
                      <p className="mt-1 text-xs text-red-600">{errors.message}</p>
                    )}
                  </div>

                  {/* reCAPTCHA */}
                  <div>
                    {recaptchaSiteKey ? (
                      <div className="w-[95%] overflow-hidden">
                        <ReCAPTCHA
                          ref={recaptchaRef}
                          sitekey={recaptchaSiteKey}
                          onChange={onCaptchaChange}
                          className="scale-80 sm:scale-100 object-left -translate-x-6 sm:translate-x-0!"
                        />
                      </div>
                    ) : (
                      <p className="text-xs text-red-600">
                        Captcha is not configured.
                      </p>
                    )}
                    {errors.recaptcha && (
                      <p className="mt-2 text-xs text-red-600">{errors.recaptcha}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="bg-[#146DE1] hover:bg-[#146DE1] text-white font-bold py-2.5 sm:py-3 px-5 sm:px-6 rounded-lg flex items-center gap-2 transition-colors disabled:cursor-not-allowed disabled:opacity-70 cursor-pointer"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="size-4 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        Book Your Call
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="14"
                          height="9"
                          viewBox="0 0 14 9"
                          fill="none"
                        >
                          <path
                            fillRule="evenodd"
                            clipRule="evenodd"
                            d="M9.00628 0.256282C9.34799 -0.0854272 9.90201 -0.0854272 10.2437 0.256282L13.7437 3.75628C14.0854 4.09799 14.0854 4.65201 13.7437 4.99372L10.2437 8.49372C9.90201 8.83543 9.34799 8.83543 9.00628 8.49372C8.66457 8.15201 8.66457 7.59799 9.00628 7.25628L11.0126 5.25H0.875001C0.391751 5.25 -2.11235e-08 4.85825 0 4.375C2.11235e-08 3.89175 0.391751 3.5 0.875001 3.5H11.0126L9.00628 1.49372C8.66457 1.15201 8.66457 0.59799 9.00628 0.256282Z"
                            fill="#ffffff"
                          />
                        </svg>
                      </>
                    )}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Status Modal */}
      {statusModal.open && (
        <div className="fixed inset-0 z-[1000] flex text-center items-center justify-center bg-black/60 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex items-center w-full justify-center gap-4">
              <div className="w-full flex justify-center flex-col items-center">
                {statusModal.type === "success" ? (
                  <Icon
                    icon="pajamas:check-circle-filled"
                    className="text-green-600 size-10"
                  />
                ) : (
                  <Icon
                    icon="oui:cross-in-circle-filled"
                    className="text-red-600 size-10"
                  />
                )}
                <p className="text-lg mt-4 font-semibold text-slate-900">
                  {statusModal.type === "success" ? "Request sent" : "Submission failed"}
                </p>
                <p className="mt-2 text-sm text-slate-600">{statusModal.message}</p>
              </div>
            </div>
            <div className="mt-6 flex justify-center">
              <button
                type="button"
                onClick={closeStatusModal}
                className="rounded-lg bg-primary text-black px-4 py-2 text-sm font-semibold hover:scale-105 transition-transform cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}