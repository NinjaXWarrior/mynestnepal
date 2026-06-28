"use client";

import { useState, useRef, useCallback } from "react";
import { parsePhoneNumberFromString } from "libphonenumber-js";
import { DEFAULT_COUNTRY, RECAPTCHA_SITE_KEY, getDialIso } from "./constants";

const EMPTY_ERRORS = {
  firstName: "",
  lastName: "",
  phoneNumber: "",
  email: "",
  productInterested: "",
  message: "",
  recaptcha: "",
};

const emptyQuote = (country) => ({
  firstName: "",
  lastName: "",
  phoneNumber: `${country.code} `,
  email: "",
  productInterested: "",
  message: "",
});

function validatePhone(phoneNumber, flagKey) {
  const dialIso = getDialIso(flagKey);
  const parsed = dialIso
    ? parsePhoneNumberFromString(phoneNumber, dialIso)
    : parsePhoneNumberFromString(phoneNumber);
  if (!parsed) return { valid: false, reason: "invalid" };
  if (!parsed.isPossible()) return { valid: false, reason: "length" };
  if (!parsed.isValid()) return { valid: false, reason: "invalid" };
  return { valid: true };
}

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function useQuoteForm({ onClose }) {
  const [quoteData, setQuoteData] = useState(() => emptyQuote(DEFAULT_COUNTRY));
  const [errors, setErrors] = useState(EMPTY_ERRORS);
  const [selectedProducts, setSelectedProducts] = useState([]);
  const [selectedCountry, setSelectedCountry] = useState(DEFAULT_COUNTRY);
  const [phoneValue, setPhoneValue] = useState(DEFAULT_COUNTRY.code + " ");
  const [loading, setLoading] = useState(false);
  const [reCaptchaToken, setReCaptchaToken] = useState(null);
  const recaptchaRef = useRef(null);
  const [statusModal, setStatusModal] = useState({ open: false, type: "success", message: "" });

  const clearError = useCallback((field) => {
    setErrors((prev) => (prev[field] ? { ...prev, [field]: "" } : prev));
  }, []);

  const setTextField = useCallback((field, value) => {
    setQuoteData((prev) => ({ ...prev, [field]: value }));
    if (value.trim()) clearError(field);
  }, [clearError]);

  const handlePhoneChange = useCallback((formatted) => {
    setPhoneValue(formatted);
    setQuoteData((prev) => ({ ...prev, phoneNumber: formatted.trim() }));
    clearError("phoneNumber");
  }, [clearError]);

  const handleCountryChange = useCallback((country) => {
    setSelectedCountry(country);
    const newPhone = `${country.code} `;
    setPhoneValue(newPhone);
    setQuoteData((prev) => ({ ...prev, phoneNumber: newPhone.trim() }));
  }, []);

  const handleProductToggle = useCallback((product) => {
    setSelectedProducts((prev) => {
      const next = prev.includes(product) ? prev.filter((p) => p !== product) : [...prev, product];
      setQuoteData((prevQ) => ({ ...prevQ, productInterested: next.join(", ") }));
      if (next.length) clearError("productInterested");
      return next;
    });
  }, [clearError]);

  const handleProductRemove = useCallback((product) => {
    setSelectedProducts((prev) => {
      const next = prev.filter((p) => p !== product);
      setQuoteData((prevQ) => ({ ...prevQ, productInterested: next.join(", ") }));
      return next;
    });
  }, []);

  const handleCaptcha = useCallback((token) => {
    if (token) {
      setReCaptchaToken(token);
      clearError("recaptcha");
    }
  }, [clearError]);

  const openStatusModal = useCallback((type, message) => {
    setStatusModal({ open: true, type, message });
    onClose();
  }, [onClose]);

  const closeStatusModal = useCallback(() => {
    setStatusModal((prev) => ({ ...prev, open: false }));
  }, []);

  const handleSubmit = useCallback(async () => {
    const nextErrors = { ...EMPTY_ERRORS };

    if (!quoteData.firstName.trim()) nextErrors.firstName = "Please enter your first name.";
    if (!quoteData.lastName.trim()) nextErrors.lastName = "Please enter your last name.";

    if (!quoteData.phoneNumber.trim()) {
      nextErrors.phoneNumber = "Please enter your phone number.";
    } else {
      const result = validatePhone(quoteData.phoneNumber.replace(/-/g, ""), selectedCountry.flagKey);
      if (!result.valid) {
        nextErrors.phoneNumber = result.reason === "length"
          ? "Phone number length does not match the selected country."
          : "Please enter a valid phone number for the selected country.";
      }
    }

    if (!quoteData.email.trim()) {
      nextErrors.email = "Please enter your email.";
    } else if (!validateEmail(quoteData.email)) {
      nextErrors.email = "Please enter a valid email address.";
    }

    if (!quoteData.productInterested.trim()) nextErrors.productInterested = "Please select a service type.";
    if (!quoteData.message.trim()) nextErrors.message = "Please enter your requirements.";

    if (!RECAPTCHA_SITE_KEY) {
      nextErrors.recaptcha = "Captcha is not configured. Please contact support.";
    } else if (!reCaptchaToken) {
      nextErrors.recaptcha = "Please verify that you are not a robot.";
    }

    if (Object.values(nextErrors).some(Boolean)) {
      setErrors(nextErrors);
      return;
    }

    setLoading(true);
    try {
      const response = await fetch("/api/quote", {
        method: "POST",
        body: JSON.stringify({
          fullName: `${quoteData.firstName.trim()} ${quoteData.lastName.trim()}`,
          phoneNumber: quoteData.phoneNumber.trim().replace(/-/g, ""),
          email: quoteData.email.trim(),
          productInterested: quoteData.productInterested.trim(),
          message: quoteData.message.trim(),
          agreeTerms: true,
          recaptcha: reCaptchaToken,
        }),
      });

      let json = {};
      try { json = await response.json(); } catch { /* empty */ }

      if (!response.ok) {
        return openStatusModal("error", json.error || json.message || "Something went wrong.");
      }

      setQuoteData(emptyQuote(selectedCountry));
      setErrors(EMPTY_ERRORS);
      setReCaptchaToken(null);
      recaptchaRef.current?.reset();
      setSelectedProducts([]);
      setPhoneValue(`${selectedCountry.code} `);
      openStatusModal("success", json.message || "Your request has been sent successfully. Our team will contact you shortly.");
    } catch {
      openStatusModal("error", "Something went wrong. Please try again shortly.");
    } finally {
      setLoading(false);
    }
  }, [quoteData, selectedCountry, reCaptchaToken, openStatusModal]);

  return {
    quoteData,
    errors,
    selectedProducts,
    selectedCountry,
    phoneValue,
    loading,
    recaptchaRef,
    statusModal,
    setTextField,
    handlePhoneChange,
    handleCountryChange,
    handleProductToggle,
    handleProductRemove,
    handleCaptcha,
    handleSubmit,
    closeStatusModal,
  };
}
