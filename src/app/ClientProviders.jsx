"use client";

import NextTopLoader from "nextjs-toploader";
import dynamic from "next/dynamic";

const ToastContainer = dynamic(
  () => import("react-toastify").then((m) => ({ default: m.ToastContainer })),
  { ssr: false }
);

const SendToTop = dynamic(() => import("@/components/layout/SendToTop"), {
  ssr: false,
});



const Chatwoot = dynamic(() => import("./Chatwoot"), {
  ssr: false,
});

const PixelAnalytics = dynamic(() => import("./PixelAnalytics"), {
  ssr: false,
});

export default function ClientProviders() {
  return (
    <>
      <NextTopLoader color="#2563eb" height={3} showSpinner={false} />

      {/* <OfferModal /> */}
      <SendToTop />

      {process.env.NODE_ENV === "production" && (
        <>
          <Chatwoot />
          <PixelAnalytics />
        </>
      )}

      <ToastContainer position="top-right" autoClose={5000} theme="light" />
    </>
  );
}
