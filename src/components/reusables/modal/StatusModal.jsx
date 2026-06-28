"use client";

import { memo } from "react";
import { Icon } from "@iconify/react";

function StatusModal({ open, type, message, onClose }) {
  if (!open) return null;

  const isSuccess = type === "success";

  return (
    <div className="fixed inset-0 z-[1000] flex text-center items-center justify-center bg-black/60 p-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
        <div className="flex items-center w-full justify-center gap-4">
          <div className="w-full flex justify-center flex-col items-center">
            <Icon
              icon={isSuccess ? "pajamas:check-circle-filled" : "oui:cross-in-circle-filled"}
              className={`${isSuccess ? "text-green-600" : "text-red-600"} size-10`}
            />
            <p className="text-lg mt-4 font-semibold text-slate-900">
              {isSuccess ? "Request sent" : "Submission failed"}
            </p>
            <p className="mt-2 text-sm text-slate-600">{message}</p>
          </div>
        </div>
        <div className="mt-6 flex justify-center">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg bg-blue-600 text-white px-5 py-2 text-base font-semibold hover:scale-105 transition-transform cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

export default memo(StatusModal);
