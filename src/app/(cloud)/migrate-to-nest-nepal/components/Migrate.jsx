"use client";

import React, { useState, useCallback, useEffect } from 'react';
import LeftPanel from './migrate/LeftPanel';
import StepIndicator from './migrate/StepIndicator';
import StepOnePersonal from './migrate/StepOnePersonal';
import StepTwoHosting from './migrate/StepTwoHosting';
import StepThreeConfirmation from './migrate/StepThreeConfirmation';
import { validateStep1, validateStep2, validateStep3 } from './migrate/validation';

const STEPS = [
  { num: 1, title: 'Personal Details', sub: 'Basic Information' },
  { num: 2, title: 'Hosting Provider', sub: 'Hosting Details' },
  { num: 3, title: 'Confirmation', sub: 'Final Review' },
];

const INITIAL_FORM = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  provider: '',
  url: '',
  plan: 'Cheapest Shared Hosting',
  requirements: '',
  migrationOption: 'Select migration option',
  credentials: '',
};

const CloseIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
  </svg>
);

const ArrowLeftIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
  </svg>
);

const ArrowRightIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
  </svg>
);

const Migration = ({ isOpen, onClose }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [visible, setVisible] = useState(false);

  // Trigger slide-in animation after mount
  useEffect(() => {
    if (isOpen) {
      const id = requestAnimationFrame(() => setVisible(true));
      return () => cancelAnimationFrame(id);
    } else {
      setVisible(false);
    }
  }, [isOpen]);

  // Lock background scroll when modal is open
  useEffect(() => {
    if (!isOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = previous; };
  }, [isOpen]);

  // Reset form state when modal closes
  useEffect(() => {
    if (!isOpen) {
      setStep(1);
      setFormData(INITIAL_FORM);
      setErrors({});
    }
  }, [isOpen]);

  const handleChange = useCallback((e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  }, []);

  const handleNext = useCallback(() => {
    const validationErrors =
      step === 1 ? validateStep1(formData) :
      step === 2 ? validateStep2(formData) : {};

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setStep((prev) => Math.min(prev + 1, 3));
  }, [step, formData]);

  const handleBack = useCallback(() => {
    setErrors({});
    setStep((prev) => Math.max(prev - 1, 1));
  }, []);

  const handleSubmit = useCallback((e) => {
    e.preventDefault();
    const validationErrors = validateStep3(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    alert('Migration Request Submitted Successfully!');
    onClose?.();
  }, [formData, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className={`relative w-full max-w-6xl max-h-[90vh] overflow-y-auto rounded-2xl shadow-2xl transition-all duration-300 ease-out ${visible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 size-10 flex items-center justify-center rounded-full  text-red-500 hover:bg-white hover:scale-110 transition-all "
          aria-label="Close"
        >
          <CloseIcon className="text-2xl shrink-0" />
        </button>

        {/* Main card */}
        <div className="flex flex-col lg:flex-row w-full bg-white rounded-2xl overflow-hidden min-h-162.5">
          <LeftPanel />

          {/* Form side */}
          <div className="lg:w-[55%] p-6 md:p-12 flex flex-col bg-white">
            <StepIndicator step={step} steps={STEPS} />

            <div className="grow">
              {step === 1 && (
                <StepOnePersonal
                  formData={formData}
                  handleChange={handleChange}
                  errors={errors}
                />
              )}
              {step === 2 && (
                <StepTwoHosting
                  formData={formData}
                  handleChange={handleChange}
                  errors={errors}
                />
              )}
              {step === 3 && (
                <StepThreeConfirmation
                  formData={formData}
                  handleChange={handleChange}
                  errors={errors}
                />
              )}
            </div>

            {/* Navigation controls */}
            <div className={`mt-8 pt-6 border-t border-gray-100 flex gap-4 items-center ${step === 1 ? 'justify-end' : 'justify-between'}`}>
              {step == 1 && (
                 <button onClick={onClose}  className="border   hover:scale-105 transition-all duration-100! rounded-lg border-gray-200 px-8 py-2.5">
            Cancel
          </button>
              )}
              {step > 1 && (
                <button
                  onClick={handleBack}
                  className="px-5 py-2.5 rounded-lg text-base font-semibold text-[#1c3db8] bg-[#f0f4ff] hover:bg-[#e0e8ff] transition-colors flex items-center gap-2"
                >
                  <ArrowLeftIcon />
                  Back
                </button>
              )}

              {step < 3 ? (
                <button
                  onClick={handleNext}
            className="rounded-lg flex gap-2 items-center  hover:scale-110 transition-all duration-200  bg-[linear-gradient(116deg,#1A326D_28.88%,#045DC3_98.12%)] shadow-[0_1px_2px_0_rgba(16,24,40,0.04),0_1px_2px_0_rgba(16,24,40,0.04)] px-4 py-3 text-white"                        >
                  Next Step
                  <ArrowRightIcon />
                </button>
              ) : (
                <button
                  onClick={handleSubmit}
                  className="px-6 py-2.5 rounded-lg text-base font-semibold text-white bg-[linear-gradient(116deg,#1A326D_28.88%,#045DC3_98.12%)] shadow-[0_1px_2px_0_rgba(16,24,40,0.04),0_1px_2px_0_rgba(16,24,40,0.04)]  transition-colors flex items-center gap-2 shadow-blue-500/30"
                >
                  Submit Request
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Migration;
