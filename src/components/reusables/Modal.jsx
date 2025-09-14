// "use client";

// //packages
// import React from "react";
// import { useEffect } from "react";
// import { motion } from "framer-motion";
// import { X } from "lucide-react";
// import { AnimatePresence } from "framer-motion";
// import ReactSlider from "react-slider";
// import Image from "next/image";
// import Slider from "react-slick";
// import styled from "styled-components";
// import { useRef } from "react";
// import { CheckCircle, ChevronDown } from "lucide-react";
// import { toast } from "react-toastify";
// import ReCAPTCHA from "react-google-recaptcha";
// import PulseLoader from "react-spinners/PulseLoader";

// //fonts
// import { poppinsfont } from "../font/poppins";
// import { montserratfont } from "../font/montserrat";

// //stylesheets
// import "./Modal.css";
// import "slick-carousel/slick/slick.css";
// import "slick-carousel/slick/slick-theme.css";

// //custom components
// import ModalCard from "./ModalCard";

// //data
// import productData from "./ModalProductData.json";

// const Modal = ({
//   isModalOpen,
//   setIsModalOpen,
//   activeTab,
//   setActiveTab,
//   customProduct,
// }) => {
//   const [activeProduct, setActiveProduct] = React.useState(null);
//   const [sending, setSending] = React.useState(false);
//   const [loading, setLoading] = React.useState(false);
//   const windowSize = useRef([]);

//   if (typeof window !== "undefined") {
//     windowSize.current[0] = window.innerWidth;
//     windowSize.current[1] = window.innerHeight;
//   }

//   const recaptcha = useRef(null);
//   const [reCaptchaToken, setReCaptchaToken] = React.useState(null);

//   const onCaptchaChange = (token) => {
//     if (token) {
//       setReCaptchaToken(token);
//     }
//   };

//   const fullNameRef = useRef(null);
//   const phoneNumberRef = useRef(null);
//   const emailRef = useRef(null);
//   const companyNameRef = useRef(null);
//   const countryRegionRef = useRef(null);
//   const additionalInfoRef = useRef(null);
//   const agreeTermsRef = useRef(false);
//   const noUsersRef = useRef(null);
//   const wantMigrateRef = useRef(null);
//   const currentWorkspaceRef = useRef(null);
//   const [productDataObject, setProductDataObject] = React.useState({
//     billingCycle: "tri-annually",
//     category: "",
//     title: "",
//     description: "",
//     price: "",
//   });

//   var settings = {
//     dots: true,
//     dotsClass: "custom-dots",
//     infinite: false,
//     speed: 500,
//     slidesToShow: 3,
//     slidesToScroll: 1,
//     autoplay: false,
//     autoplaySpeed: 5000,
//     pauseOnHover: true,
//     adaptiveHeight: true,
//     arrows: false,
//     initialSlide:
//       windowSize.current[0] > 768
//         ? activeProduct < 2
//           ? 0
//           : activeProduct - 2
//         : activeProduct
//         ? activeProduct
//         : 0,
//     responsive: [
//       {
//         breakpoint: 768,
//         settings: {
//           slidesToShow: 1,
//           slidesToScroll: 1,
//           initialSlide: 3,
//         },
//       },
//     ],
//   };

//   const ref = useRef(null);

//   const SliderWrap = styled.div`
//     .slick-slider {
//       margin-top: 3.5rem;
//       -webkit-user-select: text;
//       -khtml-user-select: text;
//       -moz-user-select: text;
//       -ms-user-select: text;
//       user-select: text;

//       .slick-list {
//         overflow: hidden !important;
//         .slick-track {
//           display: flex !important;
//           .slick-slide {
//             height: inherit !important;
//             div {
//               height: 100% !important;
//             }
//           }
//         }
//       }

//       .custom-dots {
//         display: flex !important;
//         align-items: center !important;
//         justify-content: center !important;
//         margin-top: 2.5rem !important;
//         position: absolute !important;
//         left: calc(43%);
//       }

//       @media only screen and (max-width: 768px) {
//         .custom-dots {
//           top: 0;
//           left: 0;
//           right: 0;
//           margin-top: -3.5rem !important;
//         }
//       }

//       .custom-dots li:not(.slick-active) {
//         width: 60px !important;
//       }

//       .custom-dots li {
//         display: flex !important;
//         align-items: center !important;
//         justify-content: center !important;
//       }

//       .custom-dots li button {
//         width: 35px !important;
//         height: 7px !important;
//         padding: 0 !important;
//         background-color: black !important;
//         border-radius: 10px !important;
//         opacity: 0.25 !important;
//         text-indent: -9999px;
//       }

//       .custom-dots li.slick-active button {
//         width: 60px !important;
//         opacity: 1 !important;
//       }
//     }
//   `;

//   useEffect(() => {
//     const body = document.querySelector("html");

//     if (isModalOpen) {
//       body.classList.add("overflow-hidden");
//       if (customProduct >= 0) {
//         setActiveProduct(customProduct);
//       }
//     } else {
//       body.classList.remove("overflow-hidden");
//     }
//   }, [isModalOpen]);

//   useEffect(() => {
//     productData.map((d, index) => {
//       if (d.category === activeTab) {
//         if (activeProduct != null) {
//           setProductDataObject({
//             ...productDataObject,
//             category: d.category,
//           });
//           d.data.map((d, index) => {
//             if (d.productKey === activeProduct) {
//               setProductDataObject({
//                 ...productDataObject,
//                 title: d.title,
//                 description: d.description,
//                 price: d.price,
//               });
//             }
//           });
//         } else {
//           setProductDataObject({
//             billingCycle: "tri-annually",
//             category: d.category,
//             title: "",
//             description: "",
//             price: "",
//           });
//         }
//       }
//     });
//   }, [activeProduct, activeTab]);

//   const handleGetQuote = async () => {
//     setLoading(true);

//     const data = {
//       fullName: fullNameRef.current.value,
//       phoneNumber: phoneNumberRef.current.value,
//       email: emailRef.current.value,
//       companyName: companyNameRef.current.value,
//       countryRegion: countryRegionRef.current.value,
//       additionalInfo: additionalInfoRef.current.value,
//       noUsers:
//         (activeTab === "gsuite" ||
//           activeTab === "zoho" ||
//           activeTab === "microsoft") &&
//         noUsersRef.current.state.valueNow,
//       wantMigrate:
//         (activeTab === "gsuite" ||
//           activeTab === "zoho" ||
//           activeTab === "microsoft") &&
//         wantMigrateRef.current.checked,
//       currentWorkspace:
//         (activeTab === "gsuite" ||
//           activeTab === "zoho" ||
//           activeTab === "microsoft") &&
//         currentWorkspaceRef.current.checked,
//       agreeTerms: agreeTermsRef.current.checked,
//       recaptcha: reCaptchaToken,
//       selectedProduct: {
//         billingCycle: productDataObject.billingCycle,
//         category: productDataObject.category,
//         title: productDataObject.title,
//         description: productDataObject.description,
//       },
//     };
//     const response = await fetch("/api/quote", {
//       method: "POST",
//       body: JSON.stringify(data),
//     });

//     const responseJson = await response.json();

//     if (response.ok) {
//       setSending(true);
//     } else {
//       toast.error(responseJson.error || responseJson.message);
//     }

//     setLoading(false);
//   };

//   function validatePhoneNumber(phoneNumber) {
//     const regex = /^\d{10}$/;
//     return regex.test(phoneNumber);
//   }

//   function validateEmail(email) {
//     const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//     return regex.test(email);
//   }

//   const [scrollArrowVisible, setScrollArrowVisible] = React.useState(true);

//   return (
//     <AnimatePresence>
//       {isModalOpen && (
//         <div>
//           <div
//             className="fixed top-0 left-0 right-0 bottom-0 bg-black bg-opacity-50 z-[100]"
//             onClick={() => {
//               setSending(false);
//               setIsModalOpen(false);
//             }}
//           ></div>
//           <motion.div
//             initial={{ x: 0, y: 0 }}
//             animate={{ x: "-50%", y: "-50%" }}
//             exit={{ x: 0, y: 0 }}
//             transition={{ duration: 0.3 }}
//             className={
//               sending
//                 ? "top-[50%] left-[50%] right-[auto] bottom-[auto] z-[101] max-h-[85vh] shadow-md rounded-2xl overflow-hidden fixed bg-white max-w-[90%] w-full md:w-auto md:max-w-[80%] p-8 md:px-20 md:py-10"
//                 : "top-[50%] left-[50%] right-[auto] bottom-[auto] z-[101] max-h-[85vh] shadow-md rounded-2xl overflow-hidden fixed bg-white max-w-[90%] w-full md:w-[80%] md:max-w-[80%] p-8 md:px-20 md:py-10"
//             }
//           >
//             <div className="absolute top-6 right-6 w-[30px] h-[30px] bg-[#1919B3] rounded-[50%] text-white flex items-center justify-center z-[102]">
//               <button
//                 onClick={() => {
//                   setSending(false);
//                   setIsModalOpen(false);
//                 }}
//               >
//                 <X />
//               </button>
//             </div>
//             {scrollArrowVisible && (
//               <div
//                 onClick={() => {
//                   document.getElementById("get_quote_scroll_area").scrollTo({
//                     top: 300,
//                     behavior: "smooth",
//                   });
//                 }}
//                 className={`absolute bottom-6 left-[50%] -translate-x-[50%] h-[50px] w-[50px] rounded-[50%] bg-[rgba(24,24,179,0.2)] backdrop-blur-sm flex items-center justify-center z-[105] cursor-pointer`}
//               >
//                 <ChevronDown size={20} />
//               </div>
//             )}
//             {!sending && (
//               <div
//                 id="get_quote_scroll_area"
//                 className="custom-scrollbar overflow-y-scroll overflow-x-hidden max-h-[80vh] md:max-h-[76vh]"
//                 onScroll={(e) => {
//                   if (e.target.scrollTop > 300) {
//                     setScrollArrowVisible(false);
//                   } else {
//                     setScrollArrowVisible(true);
//                   }
//                 }}
//               >
//                 <div className="flex items-center justify-center flex-col relative">
//                   <div className="mt-14">
//                     <div
//                       className={
//                         "text-3xl md:text-5xl font-[600] text-[#1D2A3B] text-center " +
//                         poppinsfont
//                       }
//                     >
//                       Get a Quotation !
//                     </div>
//                     <div
//                       className={
//                         "text-[#7A7A7A] font-[400] text-[14px] md:text-[16px] text-center flex w-full items-center justify-center mt-4 " +
//                         poppinsfont
//                       }
//                     >
//                       <span className="max-w-[650px]">
//                         Streamlined Solutions for Your Budget: Secure Accurate
//                         Quotes with Confidence on Our Quotation Platform
//                       </span>
//                     </div>
//                   </div>
//                   <div className="w-full">
//                     <div
//                       className={
//                         "rounded-[24px] bg-[#F4F4F4] py-2 px-2 mt-6 w-full shadow-md grid grid-col-1 md:grid-cols-7 items-center justify-between gap-0 " +
//                         poppinsfont
//                       }
//                     >
//                       <button
//                         onClick={() => {
//                           setActiveTab("gsuite");
//                           setActiveProduct(null);
//                         }}
//                         className={
//                           activeTab === "gsuite"
//                             ? "text-[14px] w-full rounded-[24px] py-[10px] px-[12px] bg-white border-[1px] border-[#1919B3]"
//                             : "text-[14px] w-full rounded-[24px] py-[10px] px-[12px] text-start md:text-center"
//                         }
//                       >
//                         G Workspace
//                       </button>
//                       <button
//                         onClick={() => {
//                           setActiveTab("zoho");
//                           setActiveProduct(null);
//                         }}
//                         className={
//                           activeTab === "zoho"
//                             ? "text-[14px] w-full rounded-[24px] py-[10px] px-[12px] bg-white border-[1px] border-[#1919B3]"
//                             : "text-[14px] w-full rounded-[24px] py-[10px] px-[12px] text-start md:text-center"
//                         }
//                       >
//                         Zoho Mail
//                       </button>
//                       <button
//                         onClick={() => {
//                           setActiveTab("microsoft");
//                           setActiveProduct(null);
//                         }}
//                         className={
//                           activeTab === "microsoft"
//                             ? "text-[14px] w-full rounded-[24px] py-[10px] px-[12px] bg-white border-[1px] border-[#1919B3]"
//                             : "text-[14px] w-full rounded-[24px] py-[10px] px-[12px] text-start md:text-center"
//                         }
//                       >
//                         Microsoft 365
//                       </button>
//                       <div className="group relative">
//                         <button
//                           className={
//                             activeTab === "web-hosting" ||
//                             activeTab === "wordpress-hosting" ||
//                             activeTab === "ecommerce-hosting" ||
//                             activeTab === "cloud-hosting"
//                               ? "text-[14px] flex items-center justify-start md:justify-center gap-2 w-full rounded-[24px] py-[10px] px-[12px] bg-white border-[1px] border-[#1919B3]"
//                               : "text-[14px] flex items-center justify-start md:justify-center gap-2 w-full rounded-[24px] py-[10px] px-[12px] text-start md:text-center"
//                           }
//                         >
//                           Hosting <ChevronDown size={20} />
//                         </button>
//                         <div
//                           className={
//                             "hidden group-hover:flex flex-col absolute bg-white px-3 py-2 shadow-md rounded-lg z-[103] gap-2 text-[14px] left-1 " +
//                             poppinsfont
//                           }
//                         >
//                           <div
//                             className={
//                               activeTab === "web-hosting"
//                                 ? "bg-[#b2b2ff45] p-2 rounded-lg cursor-pointer"
//                                 : "hover:bg-[#b2b2ff45] p-2 rounded-lg cursor-pointer"
//                             }
//                             onClick={() => {
//                               setActiveTab("web-hosting");
//                               setActiveProduct(null);
//                             }}
//                           >
//                             Web Hosting
//                           </div>
//                           <div
//                             className={
//                               activeTab === "wordpress-hosting"
//                                 ? "bg-[#b2b2ff45] p-2 rounded-lg cursor-pointer"
//                                 : "hover:bg-[#b2b2ff45] p-2 rounded-lg cursor-pointer"
//                             }
//                             onClick={() => {
//                               setActiveTab("wordpress-hosting");
//                               setActiveProduct(null);
//                             }}
//                           >
//                             Wordpress Hosting
//                           </div>
//                           <div
//                             className={
//                               activeTab === "ecommerce-hosting"
//                                 ? "bg-[#b2b2ff45] p-2 rounded-lg cursor-pointer"
//                                 : "hover:bg-[#b2b2ff45] p-2 rounded-lg cursor-pointer"
//                             }
//                             onClick={() => {
//                               setActiveTab("ecommerce-hosting");
//                               setActiveProduct(null);
//                             }}
//                           >
//                             eCommerce Hosting
//                           </div>
//                           <div
//                             className={
//                               activeTab === "cloud-hosting"
//                                 ? "bg-[#b2b2ff45] p-2 rounded-lg cursor-pointer"
//                                 : "hover:bg-[#b2b2ff45] p-2 rounded-lg cursor-pointer"
//                             }
//                             onClick={() => {
//                               setActiveTab("cloud-hosting");
//                               setActiveProduct(null);
//                             }}
//                           >
//                             Cloud Hosting
//                           </div>
//                         </div>
//                       </div>
//                       <button
//                         onClick={() => {
//                           setActiveTab("reseller");
//                           setActiveProduct(null);
//                         }}
//                         className={
//                           activeTab === "reseller"
//                             ? "text-[14px] w-full rounded-[24px] py-[10px] px-[12px] bg-white border-[1px] border-[#1919B3]"
//                             : "text-[14px] w-full rounded-[24px] py-[10px] px-[12px] text-start md:text-center"
//                         }
//                       >
//                         Reseller
//                       </button>
//                       <div className="group relative">
//                         <button
//                           className={
//                             activeTab === "nepal-vps" || activeTab === "int-vps"
//                               ? "text-[14px] flex items-center justify-start md:justify-center gap-2 w-full rounded-[24px] py-[10px] px-[12px] bg-white border-[1px] border-[#1919B3]"
//                               : "text-[14px] flex items-center justify-start md:justify-center gap-2 w-full rounded-[24px] py-[10px] px-[12px] text-start md:text-center"
//                           }
//                         >
//                           VPS <ChevronDown size={20} />
//                         </button>
//                         <div
//                           className={
//                             "hidden group-hover:flex flex-col absolute bg-white px-3 py-2 shadow-md rounded-lg z-[103] gap-2 text-[14px] left-1 " +
//                             poppinsfont
//                           }
//                         >
//                           <div
//                             className={
//                               activeTab === "nepal-vps"
//                                 ? "bg-[#b2b2ff45] p-2 rounded-lg cursor-pointer"
//                                 : "hover:bg-[#b2b2ff45] p-2 rounded-lg cursor-pointer"
//                             }
//                             onClick={() => {
//                               setActiveTab("nepal-vps");
//                               setActiveProduct(null);
//                             }}
//                           >
//                             Nepal VPS
//                           </div>
//                           <div
//                             className={
//                               activeTab === "int-vps"
//                                 ? "bg-[#b2b2ff45] p-2 rounded-lg cursor-pointer"
//                                 : "hover:bg-[#b2b2ff45] p-2 rounded-lg cursor-pointer"
//                             }
//                             onClick={() => {
//                               setActiveTab("int-vps");
//                               setActiveProduct(null);
//                             }}
//                           >
//                             International VPS
//                           </div>
//                         </div>
//                       </div>
//                       <div className="group relative">
//                         <button
//                           className={
//                             activeTab === "google-cloud-platform" ||
//                             activeTab === "amazon-web-services"
//                               ? "text-[14px] flex items-center justify-start md:justify-center gap-2 w-full rounded-[24px] py-[10px] px-[12px] bg-white border-[1px] border-[#1919B3]"
//                               : "text-[14px] flex items-center justify-start md:justify-center gap-2 w-full rounded-[24px] py-[10px] px-[12px] text-start md:text-center"
//                           }
//                         >
//                           Cloud Services <ChevronDown size={20} />
//                         </button>
//                         <div
//                           className={
//                             "hidden group-hover:flex flex-col absolute bg-white px-3 py-2 shadow-md rounded-lg z-[103] gap-2 text-[14px] left-1 " +
//                             poppinsfont
//                           }
//                         >
//                           <div
//                             className={
//                               activeTab === "google-cloud-platform"
//                                 ? "bg-[#b2b2ff45] p-2 rounded-lg cursor-pointer"
//                                 : "hover:bg-[#b2b2ff45] p-2 rounded-lg cursor-pointer"
//                             }
//                             onClick={() => {
//                               setActiveTab("google-cloud-platform");
//                               setActiveProduct(null);
//                             }}
//                           >
//                             Google Cloud Platform
//                           </div>
//                           <div
//                             className={
//                               activeTab === "amazon-web-services"
//                                 ? "bg-[#b2b2ff45] p-2 rounded-lg cursor-pointer"
//                                 : "hover:bg-[#b2b2ff45] p-2 rounded-lg cursor-pointer"
//                             }
//                             onClick={() => {
//                               setActiveTab("amazon-web-services");
//                               setActiveProduct(null);
//                             }}
//                           >
//                             Amazon Web Services
//                           </div>
//                         </div>
//                       </div>
//                     </div>
//                   </div>

//                   <div className="w-full mt-12 md:mb-12 md:mt-0">
//                     <SliderWrap>
//                       {productData.map((data, index) => (
//                         <div
//                           initial={{ x: 2000 }}
//                           animate={{ x: 0 }}
//                           transition={{ duration: 0.25 }}
//                         >
//                           {activeTab === "gsuite" &&
//                             data.category === "gsuite" && (
//                               <Slider {...settings} ref={ref}>
//                                 {data.data.map((data, index) => (
//                                   <ModalCard
//                                     productKey={data.productKey}
//                                     title={data.title}
//                                     description={data.description}
//                                     price={data.price}
//                                     activeProduct={activeProduct}
//                                     setActiveProduct={setActiveProduct}
//                                   />
//                                 ))}
//                               </Slider>
//                             )}

//                           {activeTab === "zoho" && data.category === "zoho" && (
//                             <Slider {...settings} ref={ref}>
//                               {data.data.map((data, index) => (
//                                 <ModalCard
//                                   productKey={data.productKey}
//                                   title={data.title}
//                                   description={data.description}
//                                   price={data.price}
//                                   activeProduct={activeProduct}
//                                   setActiveProduct={setActiveProduct}
//                                 />
//                               ))}
//                             </Slider>
//                           )}

//                           {activeTab === "microsoft" &&
//                             data.category === "microsoft" && (
//                               <Slider {...settings} ref={ref}>
//                                 {data.data.map((data, index) => (
//                                   <ModalCard
//                                     productKey={data.productKey}
//                                     title={data.title}
//                                     description={data.description}
//                                     price={data.price}
//                                     activeProduct={activeProduct}
//                                     setActiveProduct={setActiveProduct}
//                                   />
//                                 ))}
//                               </Slider>
//                             )}

//                           {activeTab === "web-hosting" &&
//                             data.category === "web-hosting" && (
//                               <Slider {...settings} ref={ref}>
//                                 {data.data.map((data, index) => (
//                                   <ModalCard
//                                     productKey={data.productKey}
//                                     title={data.title}
//                                     description={data.description}
//                                     price={data.price}
//                                     activeProduct={activeProduct}
//                                     setActiveProduct={setActiveProduct}
//                                   />
//                                 ))}
//                               </Slider>
//                             )}

//                           {activeTab === "wordpress-hosting" &&
//                             data.category === "wordpress-hosting" && (
//                               <Slider {...settings} ref={ref}>
//                                 {data.data.map((data, index) => (
//                                   <ModalCard
//                                     productKey={data.productKey}
//                                     title={data.title}
//                                     description={data.description}
//                                     price={data.price}
//                                     activeProduct={activeProduct}
//                                     setActiveProduct={setActiveProduct}
//                                   />
//                                 ))}
//                               </Slider>
//                             )}

//                           {activeTab === "ecommerce-hosting" &&
//                             data.category === "ecommerce-hosting" && (
//                               <Slider {...settings} ref={ref}>
//                                 {data.data.map((data, index) => (
//                                   <ModalCard
//                                     productKey={data.productKey}
//                                     title={data.title}
//                                     description={data.description}
//                                     price={data.price}
//                                     activeProduct={activeProduct}
//                                     setActiveProduct={setActiveProduct}
//                                   />
//                                 ))}
//                               </Slider>
//                             )}

//                           {activeTab === "cloud-hosting" &&
//                             data.category === "cloud-hosting" && (
//                               <Slider {...settings} ref={ref}>
//                                 {data.data.map((data, index) => (
//                                   <ModalCard
//                                     productKey={data.productKey}
//                                     title={data.title}
//                                     description={data.description}
//                                     price={data.price}
//                                     activeProduct={activeProduct}
//                                     setActiveProduct={setActiveProduct}
//                                   />
//                                 ))}
//                               </Slider>
//                             )}

//                           {activeTab === "reseller" &&
//                             data.category === "reseller" && (
//                               <Slider {...settings} ref={ref}>
//                                 {data.data.map((data, index) => (
//                                   <ModalCard
//                                     productKey={data.productKey}
//                                     title={data.title}
//                                     description={data.description}
//                                     price={data.price}
//                                     activeProduct={activeProduct}
//                                     setActiveProduct={setActiveProduct}
//                                   />
//                                 ))}
//                               </Slider>
//                             )}

//                           {activeTab === "nepal-vps" &&
//                             data.category === "nepal-vps" && (
//                               <Slider {...settings} ref={ref}>
//                                 {data.data.map((data, index) => (
//                                   <ModalCard
//                                     productKey={data.productKey}
//                                     title={data.title}
//                                     description={data.description}
//                                     price={data.price}
//                                     activeProduct={activeProduct}
//                                     setActiveProduct={setActiveProduct}
//                                   />
//                                 ))}
//                               </Slider>
//                             )}

//                           {activeTab === "int-vps" &&
//                             data.category === "int-vps" && (
//                               <Slider {...settings} ref={ref}>
//                                 {data.data.map((data, index) => (
//                                   <ModalCard
//                                     productKey={data.productKey}
//                                     title={data.title}
//                                     description={data.description}
//                                     price={data.price}
//                                     activeProduct={activeProduct}
//                                     setActiveProduct={setActiveProduct}
//                                   />
//                                 ))}
//                               </Slider>
//                             )}
//                         </div>
//                       ))}
//                     </SliderWrap>
//                   </div>

//                   <div className={"font-[500] text-2xl mt-10 " + poppinsfont}>
//                     Lets Talk !
//                   </div>
//                   <div
//                     className={
//                       "font-[400] text-[#7A7A7A] mt-2 text-center text-[14px] md:text-base " +
//                       poppinsfont
//                     }
//                   >
//                     Let's Talk: Your voice matters. Share ideas, ask questions,
//                     and build connections with us!"
//                   </div>
//                   <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mt-10 w-full">
//                     <div className="w-full flex flex-col items-center justify-center md:ps-10">
//                       <div className="flex flex-col w-full">
//                         <span
//                           className={
//                             "font-[500] text-[13px] text-[#1A1A1A] " +
//                             poppinsfont
//                           }
//                         >
//                           Full Name*
//                         </span>
//                         <input
//                           ref={fullNameRef}
//                           type="text"
//                           className={
//                             "text-[14px] border border-[#E6E6E6] focus-within:border-[#676767] focus-within:outline-none duration-300 transition-all ease-in-out py-[10px] px-[15px] rounded-[8px] mt-2"
//                           }
//                         />
//                       </div>
//                       <div className="flex flex-col w-full mt-4">
//                         <span
//                           className={
//                             "font-[500] text-[13px] text-[#1A1A1A] " +
//                             poppinsfont
//                           }
//                         >
//                           Phone Number*
//                         </span>
//                         <input
//                           ref={phoneNumberRef}
//                           type="number"
//                           className="text-[14px] border border-[#E6E6E6] focus-within:border-[#676767] focus-within:outline-none duration-300 transition-all ease-in-out py-[10px] px-[15px] rounded-[8px] mt-2"
//                         />
//                       </div>
//                       <div className="flex flex-col w-full mt-4">
//                         <span
//                           className={
//                             "font-[500] text-[13px] text-[#1A1A1A] " +
//                             poppinsfont
//                           }
//                         >
//                           Email*
//                         </span>
//                         <input
//                           ref={emailRef}
//                           type="email"
//                           className="text-[14px] border border-[#E6E6E6] focus-within:border-[#676767] focus-within:outline-none duration-300 transition-all ease-in-out py-[10px] px-[15px] rounded-[8px] mt-2"
//                         />
//                       </div>
//                       <div className="flex flex-col w-full mt-4">
//                         <span
//                           className={
//                             "font-[500] text-[13px] text-[#1A1A1A] " +
//                             poppinsfont
//                           }
//                         >
//                           Company Name
//                         </span>
//                         <input
//                           ref={companyNameRef}
//                           type="text"
//                           className="text-[14px] border border-[#E6E6E6] focus-within:border-[#676767] focus-within:outline-none duration-300 transition-all ease-in-out py-[10px] px-[15px] rounded-[8px] mt-2"
//                         />
//                       </div>
//                       <div className="flex flex-col w-full mt-4">
//                         <span
//                           className={
//                             "font-[500] text-[13px] text-[#1A1A1A] " +
//                             poppinsfont
//                           }
//                         >
//                           Country / Region
//                         </span>
//                         <input
//                           ref={countryRegionRef}
//                           type="text"
//                           defaultValue={"Nepal"}
//                           className="text-[14px] border border-[#E6E6E6] focus-within:border-[#676767] focus-within:outline-none duration-300 transition-all ease-in-out py-[10px] px-[15px] rounded-[8px] mt-2"
//                         />
//                       </div>
//                       <div className="flex flex-col w-full mt-4">
//                         <span
//                           className={
//                             "font-[500] text-[13px] text-[#1A1A1A] " +
//                             poppinsfont
//                           }
//                         >
//                           Additional Notes
//                         </span>
//                         <textarea
//                           rows={8}
//                           ref={additionalInfoRef}
//                           type="text"
//                           placeholder={"I wanted to request for..."}
//                           className="text-[14px] border border-[#E6E6E6] focus-within:border-[#676767] focus-within:outline-none duration-300 transition-all ease-in-out py-[10px] px-[15px] rounded-[8px] mt-2"
//                         />
//                       </div>
//                       <div className="flex flex-col w-full mt-8">
//                         <span
//                           className={
//                             "font-[500] text-[13px] text-[#1A1A1A] " +
//                             poppinsfont
//                           }
//                         >
//                           Billing Cycle*
//                         </span>
//                         <div className="flex flex-row gap-2 mt-2">
//                           <div
//                             className={
//                               productDataObject.billingCycle === "monthly"
//                                 ? "text-[13px] px-[10px] py-[6px] rounded-lg border border-[#4352eb] bg-[#4352eb] text-white transition-all ease-in-out duration-300 cursor-pointer " +
//                                   poppinsfont
//                                 : "text-[13px] px-[10px] py-[6px] rounded-lg border border-[#cdcdcd] hover:bg-[#4352eb] hover:border-[#4352eb] hover:text-white transition-all ease-in-out duration-300 cursor-pointer " +
//                                   poppinsfont
//                             }
//                             onClick={() =>
//                               setProductDataObject({
//                                 ...productDataObject,
//                                 billingCycle: "monthly",
//                               })
//                             }
//                           >
//                             Monthly
//                           </div>
//                           <div
//                             className={
//                               productDataObject.billingCycle === "annually"
//                                 ? "text-[13px] px-[10px] py-[6px] rounded-lg border border-[#4352eb] bg-[#4352eb] text-white transition-all ease-in-out duration-300 cursor-pointer " +
//                                   poppinsfont
//                                 : "text-[13px] px-[10px] py-[6px] rounded-lg border border-[#cdcdcd] hover:bg-[#4352eb] hover:border-[#4352eb] hover:text-white transition-all ease-in-out duration-300 cursor-pointer " +
//                                   poppinsfont
//                             }
//                             onClick={() =>
//                               setProductDataObject({
//                                 ...productDataObject,
//                                 billingCycle: "annually",
//                               })
//                             }
//                           >
//                             Annually
//                           </div>
//                           <div
//                             className={
//                               productDataObject.billingCycle === "tri-annually"
//                                 ? "text-[13px] px-[10px] py-[6px] rounded-lg border border-[#4352eb] bg-[#4352eb] text-white transition-all ease-in-out duration-300 cursor-pointer " +
//                                   poppinsfont
//                                 : "text-[13px] px-[10px] py-[6px] rounded-lg border border-[#cdcdcd] hover:bg-[#4352eb] hover:border-[#4352eb] hover:text-white transition-all ease-in-out duration-300 cursor-pointer " +
//                                   poppinsfont
//                             }
//                             onClick={() =>
//                               setProductDataObject({
//                                 ...productDataObject,
//                                 billingCycle: "tri-annually",
//                               })
//                             }
//                           >
//                             Tri-Annually
//                           </div>
//                         </div>
//                       </div>
//                       {(activeTab === "gsuite" ||
//                         activeTab === "zoho" ||
//                         activeTab === "microsoft") && (
//                         <>
//                           <div className="flex flex-col w-full mt-8">
//                             <span
//                               className={
//                                 "font-[500] text-[13px] text-[#1A1A1A] " +
//                                 poppinsfont
//                               }
//                             >
//                               For How many users would you like to get the
//                               workspace ?
//                             </span>
//                             <ReactSlider
//                               className="customSlider mt-4"
//                               trackClassName="customSlider-track"
//                               thumbClassName="customSlider-thumb"
//                               defaultValue={0}
//                               max={300}
//                               ref={noUsersRef}
//                               onChange={(value) => {
//                                 noUsersRef.current.state.valueNow = value;
//                               }}
//                               renderThumb={(props, state) => (
//                                 <div {...props}>
//                                   {state.valueNow > 0 &&
//                                     state.valueNow < 300 && (
//                                       <div className="absolute top-4 -left-2 bg-[#1A1A1A] py-[2px] px-[6px] rounded-[4px]">
//                                         <div className="text-[12px] text-white font-[500]">
//                                           {state.valueNow}
//                                         </div>
//                                       </div>
//                                     )}
//                                 </div>
//                               )}
//                               withTracks={true}
//                             />
//                             <div
//                               className={
//                                 "w-full flex items-center justify-between mt-3 font-[400] text-[10px] text-[#7A7A7A] "
//                               }
//                             >
//                               <div>0</div>
//                               <div>300</div>
//                             </div>
//                           </div>
//                           <div className="flex flex-row gap-4 md:gap-10 w-full mt-10">
//                             <div className="flex flex-col w-full">
//                               <span
//                                 className={
//                                   "font-[500] text-[13px] text-[#1A1A1A] " +
//                                   poppinsfont
//                                 }
//                               >
//                                 Would you like to migrate email from any other
//                                 Platform to the workspace?
//                               </span>
//                               <div className="mt-4">
//                                 <label class="switch">
//                                   <input type="checkbox" ref={wantMigrateRef} />
//                                   <span class="slider"></span>
//                                   <span className="absolute top-2 right-4 text-[14px] font-[500] checked-text">
//                                     Yes
//                                   </span>
//                                   <span className="absolute top-2 left-[1.1rem] text-[14px] font-[500]">
//                                     No
//                                   </span>
//                                 </label>
//                               </div>
//                             </div>
//                             <div className="flex flex-col w-full">
//                               <span
//                                 className={
//                                   "font-[500] text-[13px] text-[#1A1A1A] " +
//                                   poppinsfont
//                                 }
//                               >
//                                 Do you currently have the any workspace
//                                 subscription ?
//                               </span>
//                               <div className="mt-4">
//                                 <label class="switch">
//                                   <input
//                                     type="checkbox"
//                                     ref={currentWorkspaceRef}
//                                   />
//                                   <span class="slider"></span>
//                                   <span className="absolute top-2 right-4 text-[14px] font-[500] checked-text">
//                                     Yes
//                                   </span>
//                                   <span className="absolute top-2 left-[1.1rem] text-[14px] font-[500]">
//                                     No
//                                   </span>
//                                 </label>
//                               </div>
//                             </div>
//                           </div>
//                         </>
//                       )}

//                       <div className="flex flex-col w-full mt-10">
//                         <ReCAPTCHA
//                           size="normal"
//                           sitekey="6LdztvopAAAAAHaFoLAZA9_HVBysK9wmJYee6yol"
//                           onChange={onCaptchaChange}
//                           ref={recaptcha}
//                         />
//                         <div className="text-[12px] text-[#676767] flex items-center justify-start ms-1 mt-8">
//                           <input
//                             type="checkbox"
//                             className="me-1 accent-black"
//                             ref={agreeTermsRef}
//                           />
//                           I agree to share my information for the purpose of
//                           this quotation.
//                         </div>
//                         <button
//                           onClick={() => {
//                             if (
//                               !(
//                                 productDataObject.billingCycle &&
//                                 productDataObject.title &&
//                                 productDataObject.category &&
//                                 productDataObject.title &&
//                                 productDataObject.category
//                               )
//                             )
//                               return toast.error("Please select a product !");

//                             if (!fullNameRef.current.value)
//                               return toast.error(
//                                 "Please enter your full name !"
//                               );

//                             if (!phoneNumberRef.current.value)
//                               return toast.error(
//                                 "Please enter your phone number !"
//                               );

//                             if (
//                               !validatePhoneNumber(phoneNumberRef.current.value)
//                             )
//                               return toast.error(
//                                 "Please enter a valid phone number !"
//                               );

//                             if (!emailRef.current.value)
//                               return toast.error("Please enter your email !");

//                             if (!validateEmail(emailRef.current.value))
//                               return toast.error(
//                                 "Please enter a valid email address !"
//                               );

//                             if (!agreeTermsRef.current.checked) {
//                               return toast.error(
//                                 "Please agree to the terms and conditions !"
//                               );
//                             }

//                             if (!reCaptchaToken)
//                               return toast.error(
//                                 "Please verify that you are not a robot !"
//                               );

//                             if (agreeTermsRef.current.checked) {
//                               handleGetQuote();
//                             }
//                           }}
//                           className={
//                             "bg-[#1A1A1A] text-white font-[500] text-[13px] py-[14px] px-[15px] rounded-[8px] mt-4 disabled:bg-[#595959] " +
//                             poppinsfont
//                           }
//                           disabled={loading}
//                         >
//                           {loading ? (
//                             <PulseLoader size={13} color="white" />
//                           ) : (
//                             "Submit"
//                           )}
//                         </button>
//                       </div>
//                     </div>
//                     <div className="w-full flex flex-col items-center justify-start">
//                       <div
//                         className={
//                           "text-[#7A7A7A] font-[500] text-[18px] max-w-[170px] text-center " +
//                           montserratfont
//                         }
//                       >
//                         Trusted by the Best Clientele List
//                       </div>
//                       <div className="mt-6">
//                         <Image
//                           src="/images/quote/bar.png"
//                           width={300}
//                           height={300}
//                           className="w-[250px]"
//                         />
//                       </div>

//                       <div className="grid grid-cols-2 gap-8 mt-7 items-center">
//                         <Image
//                           src="/images/trusted/tl1.png"
//                           width={200}
//                           height={200}
//                         />
//                         <Image
//                           src="/images/trusted/tl2.png"
//                           width={200}
//                           height={200}
//                         />
//                         <Image
//                           src="/images/trusted/tl4.png"
//                           width={200}
//                           height={200}
//                         />
//                         <Image
//                           src="/images/trusted/tl5.png"
//                           width={200}
//                           height={200}
//                         />
//                         <div className="w-full flex items-end justify-end">
//                           <Image
//                             src="/images/trusted/tl6.png"
//                             width={125}
//                             height={125}
//                           />
//                         </div>
//                         <Image
//                           src="/images/trusted/tl7.png"
//                           width={200}
//                           height={200}
//                         />
//                       </div>

//                       <div className="mt-16">
//                         <div class="flex flex-col gap-4 w-full items-center justify-center">
//                           <img
//                             src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/2a129794-477f-4fac-4e4f-5aead76f9300/public"
//                             alt="trustpilot"
//                             width="150px"
//                           />

//                           <img
//                             src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/8c15e762-1d8b-44d5-7612-27ce7d605500/public"
//                             alt="5 star rating"
//                             width="150px"
//                           />
//                         </div>
//                       </div>

//                       <div
//                         className={
//                           "text-[#7A7A7A] font-[500] text-[18px] max-w-[210px] text-center mt-10 " +
//                           montserratfont
//                         }
//                       >
//                         Award winning Web Hosting Company
//                       </div>
//                       <div className="mt-6">
//                         <Image
//                           src="/images/quote/bar.png"
//                           width={300}
//                           height={300}
//                           className="w-[250px]"
//                         />
//                       </div>
//                       <div className="mt-6">
//                         <ul className="flex flex-row justify-center self-center">
//                           <li>
//                             <img
//                               src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/13711a79-75df-431d-8188-518ac227fb00/coverimage"
//                               alt="awards"
//                             />
//                           </li>
//                           <li>
//                             <img
//                               src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/8fdb7049-9cff-407f-9bcf-4e0614f47900/coverimage"
//                               alt="awards"
//                             />
//                           </li>
//                           <li>
//                             <img
//                               src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/242c7945-ae2e-4005-6549-8c0ec7d7bb00/coverimage"
//                               alt="awards"
//                             />
//                           </li>
//                           <li>
//                             <img
//                               src="https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/dc67d28b-e8f1-4836-243b-85e5a94b3900/coverimage"
//                               alt="awards"
//                             />
//                           </li>
//                         </ul>
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             )}

//             {sending && (
//               <div
//                 className={
//                   "flex flex-col items-center justify-center mt-8 " +
//                   poppinsfont
//                 }
//               >
//                 <CheckCircle size={80} className="mb-4" />
//                 <div className="text-2xl font-[500] text-center">
//                   Your{" "}
//                   <span className="text-[#1919B3] font-bold">
//                     quotation request
//                   </span>{" "}
//                   has been sent!
//                 </div>
//                 <div className="mt-3 text-center">
//                   Our team will get back to you within 24 hours. <br />
//                   Thank you for your patience.
//                 </div>
//                 <div className="mt-8">
//                   <button
//                     onClick={() => {
//                       setIsModalOpen(false);
//                       setSending(false);
//                     }}
//                     className={
//                       "bg-[#1A1A1A] text-white font-[500] text-[13px] py-[14px] px-[15px] rounded-[8px] " +
//                       poppinsfont
//                     }
//                   >
//                     Return Home
//                   </button>
//                 </div>
//               </div>
//             )}
//           </motion.div>
//         </div>
//       )}
//     </AnimatePresence>
//   );
// };

// export default Modal;

import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import ReCAPTCHA from "react-google-recaptcha";
import React from "react";
import { useRef } from "react";
import { cn } from "@/lib/utils";
import { poppinsfont } from "../font/poppins";
import { toast } from "react-toastify";
import { PulseLoader } from "react-spinners";
import Image from "next/image";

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
          >
            <div className="absolute top-6 right-6 w-[30px] h-[30px] bg-[#1919B3] rounded-[50%] text-white flex items-center justify-center z-[102]">
              <button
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
                    src={"/images/optimized/home/modalgirl.png"}
                    fill
                    objectFit="contain"
                    objectPosition="center"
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
                    {/* <div className="text-[12px] text-[#676767] flex items-center justify-start ms-1 mt-8">
                      <input
                        type="checkbox"
                        className="me-1 accent-black"
                        ref={agreeTermsRef}
                      />
                      I agree to share my information for the purpose of this
                      quotation.
                    </div> */}
                    <button
                      // disabled={loading}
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
