"use client";

import { useRouter } from "next/navigation";
import React from "react";
import jobData from "../../../career/components/CurrentVacancy.json";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { poppinsfont } from "@/components/font/poppins";
import { useState } from "react";
import { useRef } from "react";
import { useEffect } from "react";
import { toast } from "react-toastify";

const Hero = ({ job_id }) => {
  const jobIndex = jobData.findIndex((job) => job.id === parseInt(job_id));

  const router = useRouter();

  if (jobIndex === -1) {
    router.push("/career");
  }

  if (jobIndex === -1) return null;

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
      toast.error("Please select a cv first.");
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
      <div className="grid grid-cols-2 w-full gap-20">
        <div className="col-span-2 md:col-span-1 flex flex-col items-start justify-center">
          <Link
            href="/career"
            className={`text-[#707070] font-[500] ${poppinsfont} text-[14px] flex items-center justify-start gap-1 group`}
          >
            <ChevronLeft size={20} strokeWidth={1} color={`#707070`} />
            <span className="group-hover:border-b group-hover:border-b-[#707070] border-b border-b-transparent transition-all ease-in-out duration-300">
              View all Job Vacancies
            </span>
          </Link>
          <div
            className={`text-[#242424] text-4xl font-[600] mt-4 ${poppinsfont}`}
          >
            {jobData[jobIndex].post}
          </div>
          <div
            className={`mt-4 text-[#393939] font-[500] text-[16px] leading-7 ${poppinsfont}`}
          >
            {jobData[jobIndex].post_desc}
          </div>
          <div className="grid grid-cols-2 w-full mt-10">
            <div className="flex flex-col items-start justify-center gap-2">
              <div
                className={`text-[#393939] font-[500] text-[16px] ${poppinsfont}`}
              >
                Employment
              </div>
              <div
                className={`text-[#242424] font-[600] text-[24px] ${poppinsfont}`}
              >
                {jobData[jobIndex].type}
              </div>
            </div>
            <div className="flex flex-col items-start justify-center gap-2">
              <div
                className={`text-[#393939] font-[500] text-[16px] ${poppinsfont}`}
              >
                Location
              </div>
              <div
                className={`text-[#242424] font-[600] text-[24px] ${poppinsfont}`}
              >
                {jobData[jobIndex].location}
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 w-full mt-10">
            <div className="flex flex-col items-start justify-center gap-2">
              <div
                className={`text-[#393939] font-[500] text-[16px] ${poppinsfont}`}
              >
                Salary
              </div>
              <div
                className={`text-[#242424] font-[600] text-[24px] ${poppinsfont}`}
              >
                {jobData[jobIndex].salary}
              </div>
            </div>
            <div className="flex flex-col items-start justify-center gap-2">
              <div
                className={`text-[#393939] font-[500] text-[16px] ${poppinsfont}`}
              >
                Start Date
              </div>
              <div
                className={`text-[#242424] font-[600] text-[24px] ${poppinsfont}`}
              >
                {jobData[jobIndex].start_date}
              </div>
            </div>
          </div>
          <div className="mt-12">
            <div
              className={`text-[#242424] font-[600] text-[20px] ${poppinsfont}`}
            >
              Job Description
            </div>
            <div
              className={`mt-6 text-[#242424] font-[500] text-[16px] ${poppinsfont}`}
            >
              About The Role
            </div>
            <div
              className={`mt-4 leading-7 text-[#707070] font-[500] ${poppinsfont}`}
            >
              {jobData[jobIndex].job_desc}
            </div>
          </div>
        </div>
        <div className="col-span-2 md:col-span-1 bg-[#F5F5F5] px-8 py-5 rounded-lg flex flex-col items-start justify-start">
          <div
            className={`text-[#000000] font-[500] text-[32px] ${poppinsfont}`}
          >
            Application Form
          </div>
          <div className="mt-6 w-full">
            <div
              className={`text-[#1A1A1A] font-[500] text-[13px] ${poppinsfont}`}
            >
              Full Name *
            </div>
            <input
              value={applicantDetails.fullName}
              onChange={(e) =>
                setApplicantDetails({
                  ...applicantDetails,
                  fullName: e.target.value,
                })
              }
              type="text"
              className={`w-full mt-2 border border-[#E6E6E6] p-3 rounded-lg outline-none ${poppinsfont} text-[14px] px-3`}
            />
          </div>
          <div className="mt-6 w-full">
            <div
              className={`text-[#1A1A1A] font-[500] text-[13px] ${poppinsfont}`}
            >
              Email Adress *
            </div>
            <input
              value={applicantDetails.email}
              onChange={(e) =>
                setApplicantDetails({
                  ...applicantDetails,
                  email: e.target.value,
                })
              }
              type="email"
              className={`w-full mt-2 border border-[#E6E6E6] p-3 rounded-lg outline-none ${poppinsfont} text-[14px] px-3`}
            />
          </div>
          <div className="mt-6 w-full">
            <div
              className={`text-[#1A1A1A] font-[500] text-[13px] ${poppinsfont}`}
            >
              Phone Number
            </div>
            <input
              value={applicantDetails.phoneNumber}
              onChange={(e) =>
                setApplicantDetails({
                  ...applicantDetails,
                  phoneNumber: e.target.value,
                })
              }
              type="number"
              className={`w-full mt-2 border border-[#E6E6E6] p-3 rounded-lg outline-none ${poppinsfont} text-[14px] px-3`}
            />
          </div>
          <div className="mt-6 w-full">
            <div
              className={`text-[#1A1A1A] font-[500] text-[13px] ${poppinsfont}`}
            >
              Country/ Region *
            </div>
            <input
              value={applicantDetails.countryRegion}
              onChange={(e) =>
                setApplicantDetails({
                  ...applicantDetails,
                  countryRegion: e.target.value,
                })
              }
              type="text"
              className={`w-full mt-2 border border-[#E6E6E6] p-3 rounded-lg outline-none ${poppinsfont} text-[14px] px-3`}
            />
          </div>
          <div className="mt-6 w-full">
            <div
              className={`text-[#1A1A1A] font-[500] text-[13px] ${poppinsfont}`}
            >
              Cover Letter*
            </div>
            <div
              onClick={() => coverInputRef.current.click()}
              ref={coverDropZoneRef}
              className={`${
                coverContainerHover &&
                "!border-primaryBlue !border-2 !border-dashed"
              } w-full mt-2 border bg-white border-[#E6E6E6] px-2 py-8 rounded-lg outline-none flex flex-col items-center justify-center`}
            >
              <input
                type="file"
                ref={coverInputRef}
                className="hidden"
                onChange={(e) => handleCoverUpload(e.target.files)}
              />
              {selectedCoverFile ? (
                <div className={`text-[#707070] text-[14px] font-[400]`}>
                  <span className="font-[700] text-primaryBlue">
                    Selected File:
                  </span>{" "}
                  {selectedCoverFile.name}
                </div>
              ) : (
                <>
                  <div className={`text-[#474747] text-[14px] font-[400]`}>
                    <span
                      className="text-[#4352EB] font-[700] cursor-pointer"
                      onClick={() => coverInputRef.current.click()}
                    >
                      Upload a file
                    </span>{" "}
                    or drag and drop here.
                  </div>
                  <div className={`text-[#707070] text-[14px] font-[400]`}>
                    Accepted files : jpg, png, pdf upto 20 MB
                  </div>
                </>
              )}
            </div>
          </div>
          <div className="mt-6 w-full">
            <div
              className={`text-[#1A1A1A] font-[500] text-[13px] ${poppinsfont}`}
            >
              Upload CV*
            </div>
            <div
              onClick={() => cvInputRef.current.click()}
              ref={cvDropZoneRef}
              className={`${
                cvContainerHover &&
                "!border-primaryBlue !border-2 !border-dashed"
              } w-full mt-2 border bg-white border-[#E6E6E6] px-2 py-8 rounded-lg outline-none flex flex-col items-center justify-center`}
            >
              <input
                type="file"
                ref={cvInputRef}
                className="hidden"
                id="cv-input"
                onChange={(e) => handleCvUpload(e.target.files)}
              />
              {selectedFile ? (
                <div className={`text-[#707070] text-[14px] font-[400]`}>
                  <span className="font-[700] text-primaryBlue">
                    Selected File:
                  </span>{" "}
                  {selectedFile.name}
                </div>
              ) : (
                <>
                  <div className={`text-[#474747] text-[14px] font-[400]`}>
                    <span
                      className="text-[#4352EB] font-[700] cursor-pointer"
                      onClick={() => cvInputRef.current.click()}
                    >
                      Upload a file
                    </span>{" "}
                    or drag and drop here.
                  </div>
                  <div className={`text-[#707070] text-[14px] font-[400]`}>
                    Accepted files : jpg, png, pdf upto 20 MB
                  </div>
                </>
              )}
            </div>
          </div>
          <div
            className={`mt-3 ps-1 text-[#474747] font-[500] text-[12px] flex items-center justify-center gap-1 ${poppinsfont}`}
          >
            <input
              checked={applicantDetails.agreeTerms}
              onChange={(e) => {
                setApplicantDetails({
                  ...applicantDetails,
                  agreeTerms: e.target.checked,
                });
              }}
              type="checkbox"
              name=""
              id=""
            />
            I’ve read and agree with{" "}
            <Link
              href={"/terms-of-service"}
              className="text-[#4352EB] underline"
            >
              Terms of Service
            </Link>{" "}
            and{" "}
            <Link href={"/privacy-policy"} className="text-[#4352EB] underline">
              Privacy Policy.
            </Link>
          </div>
          <button
            onClick={() => handleSubmit()}
            disabled={loadingApply}
            className={`mt-6 w-full bg-[#1A1A1A] disabled:bg-[#707070] text-white py-3 rounded-lg font-[500] ${poppinsfont}`}
          >
            {loadingApply ? "Loading, please wait..." : "Apply Now"}
          </button>
        </div>
      </div>
      <div className="mt-10">
        <div
          className={`mt-6 text-[#242424] font-[500] text-[16px] ${poppinsfont}`}
        >
          Job Requirements
        </div>
        <ul
          className={`mt-4 leading-7 text-[#707070] font-[500] ${poppinsfont}`}
        >
          {jobData[jobIndex].job_requirement.map((req, index) => (
            <li
              key={index}
              style={{ listStyleType: "circle", listStyle: "inside" }}
              className="mt-2"
            >
              {req}
            </li>
          ))}
        </ul>
      </div>
      {jobData[jobIndex].other_requirement && (
        <div className="mt-10">
          <div
            className={`mt-6 text-[#242424] font-[500] text-[16px] ${poppinsfont}`}
          >
            Other Requirements
          </div>
          <ul
            className={`mt-4 leading-7 text-[#707070] font-[500] ${poppinsfont}`}
          >
            {jobData[jobIndex].other_requirement.map((req, index) => (
              <li
                key={index}
                style={{ listStyleType: "circle", listStyle: "inside" }}
                className="mt-2"
              >
                {req}
              </li>
            ))}
          </ul>
        </div>
      )}
       {/* <a href={`mailto:${email}`} className="2xl:text-lg"></a> */}
      <h1 className={`mt-4 leading-7 text-[#707070] font-[500] ${poppinsfont}`}>
        Or Apply via email hr@nestnepal.com.np with subject line{" "}&#x201C;
        {jobData[jobIndex]?.post} &#x201D;
      </h1>
    </div>
  );
};

export default Hero;
