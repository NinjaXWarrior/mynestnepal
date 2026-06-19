"use client";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import ReCAPTCHA from "react-google-recaptcha";
import React, { useRef, useEffect, useCallback } from "react";
import { cn } from "@/lib/utils";
import { toast } from "react-toastify";
import { PulseLoader } from "react-spinners";
import Image from "next/image";

const Modal = ({ isModalOpen, setIsModalOpen }) => {
  const [reCaptchaToken, setReCaptchaToken] = React.useState(null);
  const [loading, setLoading] = React.useState(false);
  const [sent, setSent] = React.useState(false);
  const recaptcha = useRef(null);
  const modalRef = useRef(null);

  const [quoteData, setQuoteData] = React.useState({
    fullName: "",
    phoneNumber: "",
    email: "",
    productInterested: "",
    message: "",
  });

  // ───── MODERN & STABLE SCROLL LOCK ─────────────────────────────────────────
  useEffect(() => {
    if (!isModalOpen) return;

    // Calculate scrollbar width to prevent page from shifting sideways
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;

    // Save existing inline styles to cleanly revert them back later
    const originalOverflow = document.documentElement.style.overflow;
    const originalBodyOverflow = document.body.style.overflow;
    const originalPaddingRight = document.body.style.paddingRight;

    // Apply the standard freeze parameters
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    return () => {
      // Revert back immediately to standard values on modal close
      document.documentElement.style.overflow = originalOverflow;
      document.body.style.overflow = originalBodyOverflow;
      document.body.style.paddingRight = originalPaddingRight;
    };
  }, [isModalOpen]);

  // ───── PREVENT TOUCH-MOVE ON BACKDROP ──────────────────────────────
  const preventBackgroundScroll = useCallback((e) => {
    if (modalRef.current && modalRef.current.contains(e.target)) return;
    e.preventDefault();
  }, []);

  useEffect(() => {
    if (!isModalOpen) return;
    document.addEventListener("touchmove", preventBackgroundScroll, {
      passive: false,
    });
    return () =>
      document.removeEventListener("touchmove", preventBackgroundScroll);
  }, [isModalOpen, preventBackgroundScroll]);

  // ────────────── CAPTCHA & VALIDATION ──────────────────────────────
  const onCaptchaChange = (token) => {
    if (token) setReCaptchaToken(token);
  };

  function validatePhoneNumber(phoneNumber) {
    return /^\d{10}$/.test(phoneNumber);
  }

  function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  const handleGetQuote = async () => {
    if (!quoteData.fullName?.trim())
      return toast.error("Please enter your full name!");
    if (!quoteData.phoneNumber?.trim())
      return toast.error("Please enter your phone number!");
    if (!validatePhoneNumber(quoteData.phoneNumber))
      return toast.error("Please enter a valid phone number!");
    if (!quoteData.email?.trim())
      return toast.error("Please enter your email!");
    if (!validateEmail(quoteData.email))
      return toast.error("Please enter a valid email address!");
    if (!reCaptchaToken)
      return toast.error("Please verify that you are not a robot!");
    if (!quoteData.productInterested?.trim())
      return toast.error("Please enter the product you are interested in!");
    if (!quoteData.message?.trim())
      return toast.error("Please enter a message!");

    setLoading(true);

    const data = {
      fullName: quoteData.fullName,
      phoneNumber: quoteData.phoneNumber,
      email: quoteData.email,
      productInterested: quoteData.productInterested,
      message: quoteData.message,
      agreeTerms: true,
      recaptcha: reCaptchaToken,
    };

    const response = await fetch("/api/quote", {
      method: "POST",
      body: JSON.stringify(data),
    });

    const responseJson = await response.json();

    if (!response.ok) {
      toast.error(responseJson.error || responseJson.message);
    } else {
      setQuoteData({
        fullName: "",
        phoneNumber: "",
        email: "",
        productInterested: "",
        message: "",
      });
      if (recaptcha.current) recaptcha.current.reset();
      setSent(true);
    }

    setLoading(false);
  };

  const closeModal = () => {
    setSent(false);
    setIsModalOpen(false);
  };

  // ───── ANIMATION VARIANTS ───────────────────────────────────────────
  const backdropVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  };

  const modalVariants = {
    hidden: { opacity: 0, scale: 0.95, y: 10 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { duration: 0.2, ease: "easeOut" },
    },
    exit: {
      opacity: 0,
      scale: 0.95,
      y: 10,
      transition: { duration: 0.15, ease: "easeIn" },
    },
  };

  return (
    <AnimatePresence>
      {isModalOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            variants={backdropVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
            transition={{ duration: 0.15 }}
            className="fixed inset-0 bg-black/50 z-100"
            onClick={closeModal}
          />

          {/* Modal – fixed height to enable scrolling */}
          <motion.div
            key="modal"
            ref={modalRef}
            variants={modalVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className={cn(
              "fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2",
              "z-[101] w-[90%] sm:w-[60%] lg:w-[90%] md:max-w-[1100px]",
              "h-[85vh] flex flex-col",
              "bg-white shadow-md rounded-xl overflow-hidden"
            )}
            style={{
              willChange: "transform, opacity",
            }}
          >
            {/* Close button – fixed position */}
            <div className="absolute top-6 right-6 w-[30px] h-[30px] bg-[#146DE1] rounded-full text-white flex items-center justify-center z-[102]">
              <button className="cursor-pointer" onClick={closeModal}>
                <X size={16} />
              </button>
            </div>

            {/* Scrollable content wrapper – fills the modal and scrolls */}
            <div
              className="flex-1 overflow-y-auto overscroll-contain px-6 pt-6 pb-6"
              style={{
                touchAction: "pan-y",
                WebkitOverflowScrolling: "touch",
              }}
            >
              {/* Form view */}
              {!sent && (
                <div className="grid lg:grid-cols-2">
                  <div className="hidden rounded-xl lg:flex items-center justify-center overflow-hidden relative m-6">
                    <Image
                      src="/images/optimized/home/newmodalgirl.png"
                      fill
                      style={{ objectFit: "contain", objectPosition: "center" }}
                      alt="contact us"
                    />
                  </div>
                  <div className="p-0">
                    <div className="font-semibold text-xl lg:text-4xl">
                      Book your appointment
                    </div>
                    <div className="text-sm sm:mt-2 text-gray-600">
                      Schedule Easily, Connect Instantly.
                    </div>
                    <div className="grid grid-cols-2 mt-4 md:mt-8 gap-4 text-sm">
                      <div className="flex flex-col items-start w-full col-span-2">
                        <span className="font-medium text-sm">Full Name</span>
                        <input
                          value={quoteData.fullName}
                          onChange={(e) =>
                            setQuoteData({
                              ...quoteData,
                              fullName: e.target.value,
                            })
                          }
                          placeholder="eg. Ramesh Tiwari"
                          type="text"
                          className="w-full border border-gray-300 outline-none rounded-md p-2 mt-2"
                        />
                      </div>
                      <div className="flex flex-col items-start w-full col-span-2">
                        <span className="font-medium text-sm">Email Address</span>
                        <input
                          value={quoteData.email}
                          onChange={(e) =>
                            setQuoteData({ ...quoteData, email: e.target.value })
                          }
                          placeholder="eg. ramesh@example.com"
                          type="email"
                          className="w-full border border-gray-300 outline-none rounded-md p-2 mt-2"
                        />
                      </div>
                      <div className="flex flex-col items-start w-full col-span-1">
                        <span className="font-medium text-sm">Phone no.</span>
                        <input
                          value={quoteData.phoneNumber}
                          onChange={(e) =>
                            setQuoteData({
                              ...quoteData,
                              phoneNumber: e.target.value,
                            })
                          }
                          placeholder="eg. 9876543210"
                          type="text"
                          className="w-full border border-gray-300 outline-none rounded-md p-2 mt-2"
                        />
                      </div>
                      <div className="flex flex-col items-start w-full col-span-1">
                        <span className="font-medium text-sm">
                          Product Interested
                        </span>
                        <input
                          value={quoteData.productInterested}
                          onChange={(e) =>
                            setQuoteData({
                              ...quoteData,
                              productInterested: e.target.value,
                            })
                          }
                          type="text"
                          placeholder="eg. Web Hosting"
                          className="w-full border border-gray-300 outline-none rounded-md p-2 mt-2"
                        />
                      </div>
                      <div className="flex flex-col items-start w-full col-span-2">
                        <span className="font-medium text-sm">Requirement</span>
                        <textarea
                          rows={5}
                          value={quoteData.message}
                          onChange={(e) =>
                            setQuoteData({
                              ...quoteData,
                              message: e.target.value,
                            })
                          }
                          placeholder="Tell us more about your requirements..."
                          className="w-full border border-gray-300 outline-none rounded-md p-2 mt-2"
                        />
                      </div>
                    </div>
                    <div className="flex flex-col w-full mt-6">
                      <ReCAPTCHA
                        size="normal"
                        sitekey="6LdztvopAAAAAHaFoLAZA9_HVBysK9wmJYee6yol"
                        onChange={onCaptchaChange}
                        ref={recaptcha}
                      />
                      <button
                        onClick={handleGetQuote}
                        className="bg-blue-600 text-white font-medium text-[14px] py-3 px-[15px] rounded-lg sm:w-fit mt-6"
                      >
                        {loading ? (
                          <PulseLoader size={10} color="white" />
                        ) : (
                          "Book Your Call"
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Success view */}
              {sent && (
                <div className="flex flex-col items-center justify-center min-h-[50vh]">
                  <Image
                    src="/images/optimized/home/checktick.jpg"
                    width={200}
                    height={200}
                    alt="success"
                  />
                  <div className="font-semibold text-4xl mt-4 text-center">
                    Your request has been sent!
                  </div>
                  <div className="text-[14.5px] mt-4 text-gray-600 text-center">
                    <div className="max-w-[550px]">
                      Our team will get back to you within a few hours,{" "}
                      <span className="font-medium">
                        meanwhile we have sent you our company profile to your
                        email.
                      </span>
                    </div>
                  </div>
                  <div className="mt-10">
                    <button
                      onClick={closeModal}
                      className="border-2 border-blue-600 bg-transparent text-black font-medium text-[13px] py-3 px-[15px] rounded-[8px]"
                    >
                      Close
                    </button>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default Modal;