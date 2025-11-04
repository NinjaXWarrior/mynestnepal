import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import ReCAPTCHA from "react-google-recaptcha";
import React from "react";
import { useRef } from "react";
import { cn } from "@/lib/utils";
import { toast } from "react-toastify";
import { PulseLoader } from "react-spinners";
import Image from "next/image";
import { poppinsfont } from "@/components/font/poppins";

const Modal = ({ isModalOpen, setIsModalOpen }) => {
  const [reCaptchaToken, setReCaptchaToken] = React.useState(null);
  const [loading, setLoading] = React.useState(false);
  const [sent, setSent] = React.useState(false);
  const recaptcha = useRef(null);
  const [quoteData, setQuoteData] = React.useState({
    fullName: "",
    phoneNumber: "",
    email: "",
    productInterested: "",
    message: "",
  });
  const agreeTermsRef = useRef(true);

  const onCaptchaChange = (token) => {
    if (token) {
      setReCaptchaToken(token);
    }
  };

  function validatePhoneNumber(phoneNumber) {
    const regex = /^\d{10}$/;
    return regex.test(phoneNumber);
  }

  function validateEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  }

  const handleGetQuote = async () => {
    if (!quoteData.fullName || !quoteData.fullName.trim()) {
      return toast.error("Please enter your full name !");
    } else if (!quoteData.phoneNumber || !quoteData.phoneNumber.trim()) {
      return toast.error("Please enter your phone number !");
    } else if (!validatePhoneNumber(quoteData.phoneNumber)) {
      return toast.error("Please enter a valid phone number !");
    } else if (!quoteData.email || !quoteData.email.trim()) {
      return toast.error("Please enter your email !");
    } else if (!validateEmail(quoteData.email)) {
      return toast.error("Please enter a valid email address !");
    } else if (!reCaptchaToken) {
      return toast.error("Please verify that you are not a robot !");
    } else if (
      !quoteData.productInterested ||
      !quoteData.productInterested.trim
    ) {
      return toast.error("Please enter the product you are interested in !");
    } else if (!quoteData.message || !quoteData.message.trim) {
      return toast.error("Please enter a message !");
    }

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
      recaptcha.current.reset();
      true;
      setSent(true);
    }

    setLoading(false);
  };

  return (
    <AnimatePresence>
      {isModalOpen && (
        <div>
          <div
            className="fixed top-0 left-0 right-0 bottom-0 bg-black bg-opacity-50 z-[100]"
            onClick={() => {
              setSent(false);
              setIsModalOpen(false);
            }}
          ></div>
          <motion.div
            initial={{ x: 0, y: 0 }}
            animate={{ x: "-50%", y: "-50%" }}
            exit={{ x: 0, y: 0 }}
            transition={{ duration: 0.3 }}
            className={
              sent
                ? "top-[50%] left-[50%] right-[auto] bottom-[auto] z-[101] max-h-[85vh] shadow-md rounded-2xl overflow- overflow-y-scroll fixed bg-white max-w-[90%] w-full md:w-auto md:max-w-[1200px]"
                : "top-[50%] left-[50%] right-[auto] bottom-[auto] z-[101] max-h-[85vh] shadow-md rounded-2xl overflow-hidden overflow-y-scroll fixed bg-white max-w-[90%] w-full md:max-w-[1200px]"
            }
            style={{scrollbarWidth:"none"}}
          >
            <div className="absolute top-6 right-6 w-[30px] h-[30px] bg-[#1919B3] rounded-[50%] text-white flex items-center justify-center z-[102]">
              <button className="cursor-pointer"
                onClick={() => {
                  setSent(false);
                  setIsModalOpen(false);
                }}
              >
                <X />
              </button>
            </div>
            {!sent && (
              <div className="grid md:grid-cols-2">
                <div className="hidden md:flex items-center justify-center overflow-hidden relative m-10">
                  <Image
                    src={"/images/optimized/home/newmodalgirl.png"}
                    fill
                    objectFit="contain"
                    objectPosition="center"
                    alt=""
                  />
                </div>
                <div className="p-10">
                  <div className={cn("font-semibold text-4xl", poppinsfont)}>
                    Book your appointment
                  </div>
                  <div
                    className={cn("text-sm mt-2 text-gray-600", poppinsfont)}
                  >
                    Schedule Easily, Connect Instantly.
                  </div>
                  <div
                    className={cn(
                      "grid grid-cols-2 mt-10 gap-4 text-sm",
                      poppinsfont
                    )}
                  >
                    <div className="flex flex-col items-start justify-center w-full col-span-2">
                      <span className={cn("font-medium text-xs", poppinsfont)}>
                        Full Name
                      </span>
                      <input
                        value={quoteData.fullName}
                        onChange={(e) =>
                          setQuoteData({
                            ...quoteData,
                            fullName: e.target.value,
                          })
                        }
                        type="text"
                        className="w-full border border-gray-300 outline-none rounded-md p-2 mt-2"
                      />
                    </div>
                    <div className="flex flex-col items-start justify-center w-full col-span-2">
                      <span className={cn("font-medium text-xs", poppinsfont)}>
                        Email Address
                      </span>
                      <input
                        value={quoteData.email}
                        onChange={(e) =>
                          setQuoteData({ ...quoteData, email: e.target.value })
                        }
                        type="email"
                        className="w-full border border-gray-300 outline-none rounded-md p-2 mt-2"
                      />
                    </div>
                    <div className="flex flex-col items-start justify-center w-full col-span-1">
                      <span className={cn("font-medium text-xs", poppinsfont)}>
                        Phone no.
                      </span>
                      <input
                        value={quoteData.phoneNumber}
                        onChange={(e) =>
                          setQuoteData({
                            ...quoteData,
                            phoneNumber: e.target.value,
                          })
                        }
                        type="text"
                        className="w-full border border-gray-300 outline-none rounded-md p-2 mt-2"
                      />
                    </div>
                    <div className="flex flex-col items-start justify-center w-full col-span-1">
                      <span className={cn("font-medium text-xs", poppinsfont)}>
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
                        className="w-full border border-gray-300 outline-none rounded-md p-2 mt-2"
                      />
                    </div>
                    <div className="flex flex-col items-start justify-center w-full col-span-2">
                      <span className={cn("font-medium text-xs", poppinsfont)}>
                        Requirement
                      </span>
                      <textarea
                        rows={5}
                        value={quoteData.message}
                        onChange={(e) =>
                          setQuoteData({
                            ...quoteData,
                            message: e.target.value,
                          })
                        }
                        type="text"
                        className="w-full border border-gray-300 outline-none rounded-md p-2 mt-2"
                      />
                    </div>
                  </div>
                  <div className="flex flex-col w-full mt-10">
                    <ReCAPTCHA
                      size="normal"
                      sitekey="6LdztvopAAAAAHaFoLAZA9_HVBysK9wmJYee6yol"
                      onChange={onCaptchaChange}
                      ref={recaptcha}
                    />

                    <button
                      onClick={() => {
                        handleGetQuote();
                      }}
                      className={
                        "bg-blue-600 text-white font-[500] text-[13px] py-[12px] px-[15px] rounded-[8px] w-fit mt-6 disabled:bg-blue-500 " +
                        poppinsfont
                      }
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
            {sent && (
              <div className="p-10 flex flex-col items-center justify-center">
                <div>
                  <Image
                    src="/images/optimized/home/checktick.jpg"
                    width={200}
                    height={200}
                  />
                </div>
                <div>
                  <div className="font-semibold text-4xl mt-4 text-center">
                    Your request has been sent!
                  </div>
                  <div className="text-[14.5px] mt-4 text-gray-600 text-center flex items-center justify-center">
                    <div className="max-w-[550px]">
                      Our team will get back to you within few hours,{" "}
                      <span className="font-[500]">
                        meanwhile we have sent you with your company profile in
                        your email.
                      </span>
                    </div>
                  </div>
                </div>
                <div className="mt-10 flex items-center justify-center w-full">
                  <button
                    disabled={loading}
                    onClick={() => {
                      setSent(false);
                      setIsModalOpen(false);
                    }}
                    className={
                      "border-2 border-blue-600 bg-transparent text-black font-[500] text-[13px] py-[12px] px-[15px] rounded-[8px] w-fit " +
                      poppinsfont
                    }
                  >
                    Close
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default Modal;
