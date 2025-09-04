"use client";

import { useRouter } from "next/navigation";
import React from "react";
import jobData from "../../../career/components/CurrentVacancy.json";
import Link from "next/link";
import {
  Briefcase,
  ChevronLeft,
  Clock4,
  IndianRupee,
  MapPin,
} from "lucide-react";
import { useState } from "react";
import { useRef } from "react";
import { useEffect } from "react";
import { toast } from "react-toastify";
import { poppinsfont } from "@/components/font/poppins";
import { montserratfont } from "@/components/font/montserrat";
import { dmsansfont } from "@/components/font/dmsans";
import Image from "next/image";

const Hero = ({ job_id }) => {
  const jobIndex = jobData.findIndex((job) => job.id === parseInt(job_id));
  const router = useRouter();

  if (jobIndex === -1) {
    router.push("/career");
    return null;
  }

  const [selectedFile, setSelectedFile] = useState(null);
  const [selectedCoverFile, setSelectedCoverFile] = useState(null);
  const [cvContainerHover, setCvContainerHover] = useState(false);
  const [coverContainerHover, setCoverContainerHover] = useState(false);
  const [loadingApply, setLoadingApply] = useState(false);
  const [errorApply, setErrorApply] = useState(null);
  const [responseApply, setResponseApply] = useState(null);

  const cvInputRef = useRef(null);
  const cvDropZoneRef = useRef(null);
  const coverInputRef = useRef(null);
  const coverDropZoneRef = useRef(null);

  const [applicantDetails, setApplicantDetails] = useState({
    fullName: "",
    email: "",
    phoneNumber: "",
    countryRegion: "",
    coverLetter: "",
    agreeTerms: false,
  });

  useEffect(() => {
    if (errorApply) {
      toast.error(errorApply);
    }
  }, [errorApply]);

  useEffect(() => {
    if (responseApply) {
      toast.success(responseApply);
      setSelectedFile(null);
      setSelectedCoverFile(null);
      setApplicantDetails({
        fullName: "",
        email: "",
        phoneNumber: "",
        countryRegion: "",
        coverLetter: "",
        agreeTerms: false,
      });
    }
  }, [responseApply]);

  useEffect(() => {
    const dropZone = cvDropZoneRef.current;

    const preventDefaults = (e) => {
      e.preventDefault();
      e.stopPropagation();
    };

    const handleDragEnter = () => setCvContainerHover(true);
    const handleDragLeave = () => setCvContainerHover(false);
    const handleDrop = (e) => {
      setCvContainerHover(false);
      const files = e.dataTransfer.files;
      if (files.length > 1) {
        toast.error("Please upload only one file.");
      } else {
        handleCvUpload(files);
      }
    };

    ["dragenter", "dragover", "dragleave", "drop"].forEach((eventName) => {
      dropZone.addEventListener(eventName, preventDefaults, false);
    });

    dropZone.addEventListener("dragenter", handleDragEnter, false);
    dropZone.addEventListener("dragleave", handleDragLeave, false);
    dropZone.addEventListener("drop", handleDrop, false);

    return () => {
      ["dragenter", "dragover", "dragleave", "drop"].forEach((eventName) => {
        dropZone.removeEventListener(eventName, preventDefaults, false);
      });
      dropZone.removeEventListener("dragenter", handleDragEnter, false);
      dropZone.removeEventListener("dragleave", handleDragLeave, false);
      dropZone.removeEventListener("drop", handleDrop, false);
    };
  }, []);

  useEffect(() => {
    const dropZone = coverDropZoneRef.current;

    const preventDefaults = (e) => {
      e.preventDefault();
      e.stopPropagation();
    };

    const handleDragEnter = () => setCoverContainerHover(true);
    const handleDragLeave = () => setCoverContainerHover(false);
    const handleDrop = (e) => {
      setCoverContainerHover(false);
      const files = e.dataTransfer.files;
      if (files.length > 1) {
        toast.error("Please upload only one file.");
      } else {
        handleCoverUpload(files);
      }
    };

    ["dragenter", "dragover", "dragleave", "drop"].forEach((eventName) => {
      dropZone.addEventListener(eventName, preventDefaults, false);
    });

    dropZone.addEventListener("dragenter", handleDragEnter, false);
    dropZone.addEventListener("dragleave", handleDragLeave, false);
    dropZone.addEventListener("drop", handleDrop, false);

    return () => {
      ["dragenter", "dragover", "dragleave", "drop"].forEach((eventName) => {
        dropZone.removeEventListener(eventName, preventDefaults, false);
      });
      dropZone.removeEventListener("dragenter", handleDragEnter, false);
      dropZone.removeEventListener("dragleave", handleDragLeave, false);
      dropZone.removeEventListener("drop", handleDrop, false);
    };
  }, []);

  const handleCvUpload = (files) => {
    if (files.length > 0) {
      const file = files[0];

      if (
        file.type !== "application/pdf" &&
        file.type !== "image/jpeg" &&
        file.type !== "image/png"
      ) {
        toast.error("File type should be pdf, jpg or png.");
        return;
      }

      if (file.size > 20 * 1024 * 1024) {
        toast.error("File size should be less than 20 MB.");
      } else {
        setSelectedFile(file);
      }
    }
  };

  const handleCoverUpload = (files) => {
    if (files.length > 0) {
      const file = files[0];

      if (
        file.type !== "application/pdf" &&
        file.type !== "image/jpeg" &&
        file.type !== "image/png"
      ) {
        toast.error("File type should be pdf, jpg or png.");
        return;
      }

      if (file.size > 20 * 1024 * 1024) {
        toast.error("File size should be less than 20 MB.");
      } else {
        setSelectedCoverFile(file);
      }
    }
  };

  const handleSubmit = async () => {
    if (
      applicantDetails.fullName === "" ||
      applicantDetails.email === "" ||
      applicantDetails.countryRegion === ""
    ) {
      toast.error("Please fill all the required fields.");
      return;
    }

    if (!applicantDetails.agreeTerms) {
      toast.error("Please agree to the terms and conditions.");
      return;
    }

    if (!selectedFile) {
      toast.error("Please select a CV first.");
      return;
    }

    const formData = new FormData();
    formData.append("file", selectedFile);
    formData.append("coverLetter", selectedCoverFile);
    formData.append("fullName", applicantDetails.fullName);
    formData.append("email", applicantDetails.email);
    formData.append("phoneNumber", applicantDetails.phoneNumber);
    formData.append("countryRegion", applicantDetails.countryRegion);
    formData.append("job", jobData[jobIndex].post);

    try {
      setLoadingApply(true);
      setErrorApply(null);
      setResponseApply(null);

      const request = await fetch("/api/apply", {
        method: "POST",
        body: formData,
      });

      const response = await request.json();

      if (request.ok) {
        setResponseApply(response.message);
      } else {
        setErrorApply(response.message);
      }

      setLoadingApply(false);
    } catch (error) {
      setErrorApply(error.message);
      setLoadingApply(false);
    }
  };

  return (
    <div className="container py-10">
      <div className="grid lg:grid-cols-10 gap-8">
        <div className="lg:col-span-6">
          <Link
            href="/career"
            className="text-[#707070] font-medium text-sm flex items-center gap-1 group"
          >
            <ChevronLeft size={20} strokeWidth={1} color="#707070" />
            <span className="border-b border-transparent group-hover:border-[#707070] transition">
              View all Job Vacancies
            </span>
          </Link>

          <div className="mt-4">
            <Image
              src="/images/optimized/career/apply.png"
              alt="Apply"
              height={284}
              width={351}
              className="w-full h-auto"
            />
          </div>

          <h1
            className={`mt-6 text-[22px] sm:text-3xl lg:text-[32px] font-extrabold leading-tight text-black ${montserratfont}`}
          >
            {jobData[jobIndex].post}
          </h1>

          <div className="mt-4 flex items-center gap-2">
            <Clock4 />{" "}
            <p className={`text-base sm:text-lg font-medium ${poppinsfont}`}>
              {jobData[jobIndex].type} | {jobData[jobIndex].location}
            </p>
          </div>
          <div className="mt-4 flex items-center gap-2">
            <MapPin />{" "}
            <p className={`text-base sm:text-lg font-medium ${poppinsfont}`}>
              {jobData[jobIndex].location}
            </p>
          </div>
          <div className="mt-4 flex items-center gap-2">
            <IndianRupee />
            <p className={`text-base sm:text-lg font-medium ${poppinsfont}`}>
              {jobData[jobIndex].salary || "Not specified"}
            </p>
          </div>

          <div className="mt-10">
            <p
              className={
                "font-bold text-[22px] sm:text-3xl lg:text-[32px] !leading-[130%] text-black " +
                montserratfont
              }
            >
              About this role
            </p>
            <p
              className={
                "font-normal text-base sm:text-[20px] leading-[130%] text-black mt-2 " +
                dmsansfont
              }
            >
              {jobData[jobIndex].post_desc}
            </p>
          </div>

          <div className="mt-10">
            <h3
              className={
                "font-bold text-[22px] sm:text-3xl lg:text-[32px] leading-[130%] text-black " +
                montserratfont
              }
            >
              Key Responsibilities
            </h3>
            <ul
              className={
                "mt-4 list-disc list-inside font-normal text-base sm:text-[20px] leading-[130%] text-black space-y-2 " +
                dmsansfont
              }
            >
              {jobData[jobIndex].job_requirement.map((req, index) => (
                <li key={index}>{req}</li>
              ))}
            </ul>
          </div>

          {jobData[jobIndex].other_requirement && (
            <div className="mt-10">
              <h3
                className={
                  "font-bold text-[22px] sm:text-3xl lg:text-[40px] leading-[130%] text-black " +
                  montserratfont
                }
              >
                Additional Requirements
              </h3>
              <ul
                className={
                  "mt-4 list-disc list-inside font-normal text-base sm:text-[22px] leading-[130%] text-black space-y-2 " +
                  dmsansfont
                }
              >
                {jobData[jobIndex].other_requirement.map((req, index) => (
                  <li key={index}>{req}</li>
                ))}
              </ul>
            </div>
          )}

          <div className="mt-10">
            <p
              className={
                "font-normal text-base sm:text-[20px] leading-[130%] text-black mt-2 " +
                dmsansfont
              }
            >
              Or apply via email{" "}
              <a href="mailto:hr@nestnepal.com.np" className="text-blue-600">
                hr@nestnepal.com.np
              </a>{" "}
              with subject line &ldquo;{jobData[jobIndex]?.post}&rdquo;
            </p>
          </div>
        </div>

        <div className="lg:col-span-4 self-start">
          <div className="sticky top-10 bg-[#F5F5F5] p-6 rounded-lg">
            <h2 className={`text-2xl font-bold ${poppinsfont}`}>
              Apply for this role
            </h2>

            <label className={`block mt-6 text-sm font-medium ${poppinsfont}`}>
              Full Name *
              <input
                type="text"
                value={applicantDetails.fullName}
                onChange={(e) =>
                  setApplicantDetails({
                    ...applicantDetails,
                    fullName: e.target.value,
                  })
                }
                className="w-full mt-2 border border-[#E6E6E6] p-3 rounded-lg outline-none text-sm"
                placeholder="Enter your full name"
              />
            </label>

            <label className={`block mt-4 text-sm font-medium ${poppinsfont}`}>
              Email Address *
              <input
                type="email"
                value={applicantDetails.email}
                onChange={(e) =>
                  setApplicantDetails({
                    ...applicantDetails,
                    email: e.target.value,
                  })
                }
                className="w-full mt-2 border border-[#E6E6E6] p-3 rounded-lg outline-none text-sm"
                placeholder="Enter your email"
              />
            </label>

            <div className="flex gap-4">
              <label
                className={`block mt-4 text-sm font-medium ${poppinsfont} w-full`}
              >
                Phone Number
                <input
                  type="number"
                  value={applicantDetails.phoneNumber}
                  onChange={(e) =>
                    setApplicantDetails({
                      ...applicantDetails,
                      phoneNumber: e.target.value,
                    })
                  }
                  className="w-full mt-2 border border-[#E6E6E6] p-3 rounded-lg outline-none text-sm"
                  placeholder="Enter your phone"
                />
              </label>
              <label
                className={`block mt-4 text-sm font-medium ${poppinsfont} w-full`}
              >
                Country/Region *
                <input
                  type="text"
                  value={applicantDetails.countryRegion}
                  onChange={(e) =>
                    setApplicantDetails({
                      ...applicantDetails,
                      countryRegion: e.target.value,
                    })
                  }
                  className="w-full mt-2 border border-[#E6E6E6] p-3 rounded-lg outline-none text-sm"
                  placeholder="Enter your country"
                />
              </label>
            </div>

            <div className="mt-4">
              <p className={`text-sm font-medium ${poppinsfont}`}>
                Cover Letter
              </p>
              <div
                onClick={() => coverInputRef.current.click()}
                ref={coverDropZoneRef}
                className={`${
                  coverContainerHover &&
                  "!border-blue-500 !border-2 !border-dashed"
                } mt-2 border bg-white border-[#E6E6E6] px-2 py-8 rounded-lg text-center text-sm text-[#707070] cursor-pointer`}
              >
                <input
                  type="file"
                  ref={coverInputRef}
                  className="hidden"
                  onChange={(e) => handleCoverUpload(e.target.files)}
                />
                {selectedCoverFile ? (
                  <div className="text-[#707070] text-sm">
                    <span className="font-bold text-blue-600">
                      Selected File:
                    </span>{" "}
                    {selectedCoverFile.name}
                  </div>
                ) : (
                  <>
                    <span className="text-blue-600 font-bold cursor-pointer">
                      Upload a file
                    </span>{" "}
                    or drag and drop here. <br />
                    Accepted: jpg, png, pdf up to 20 MB
                  </>
                )}
              </div>
            </div>

            <div className="mt-4">
              <p className={`text-sm font-medium ${poppinsfont}`}>
                Upload CV *
              </p>
              <div
                onClick={() => cvInputRef.current.click()}
                ref={cvDropZoneRef}
                className={`${
                  cvContainerHover &&
                  "!border-blue-500 !border-2 !border-dashed"
                } mt-2 border bg-white border-[#E6E6E6] px-2 py-8 rounded-lg text-center text-sm text-[#707070] cursor-pointer`}
              >
                <input
                  type="file"
                  ref={cvInputRef}
                  className="hidden"
                  onChange={(e) => handleCvUpload(e.target.files)}
                />
                {selectedFile ? (
                  <div className="text-[#707070] text-sm">
                    <span className="font-bold text-blue-600">
                      Selected File:
                    </span>{" "}
                    {selectedFile.name}
                  </div>
                ) : (
                  <>
                    <span className="text-blue-600 font-bold cursor-pointer">
                      Upload a file
                    </span>{" "}
                    or drag and drop here. <br />
                    Accepted: jpg, png, pdf up to 20 MB
                  </>
                )}
              </div>
            </div>

            <div className="mt-4 flex items-center gap-2">
              <input
                type="checkbox"
                checked={applicantDetails.agreeTerms}
                onChange={(e) =>
                  setApplicantDetails({
                    ...applicantDetails,
                    agreeTerms: e.target.checked,
                  })
                }
                className=""
              />
              <p className="text-xs text-[#474747]">
                I've read and agree with{" "}
                <Link
                  href="/terms-of-service"
                  className="text-blue-600 underline"
                >
                  Terms of Service
                </Link>{" "}
                and{" "}
                <Link
                  href="/privacy-policy"
                  className="text-blue-600 underline"
                >
                  Privacy Policy
                </Link>
              </p>
            </div>

            <button
              onClick={handleSubmit}
              disabled={loadingApply}
              className="w-full mt-6 bg-[#2F7EFF] disabled:bg-gray-400 text-white py-3 rounded-lg font-medium"
            >
              {loadingApply ? "Submitting..." : "Submit Application"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
