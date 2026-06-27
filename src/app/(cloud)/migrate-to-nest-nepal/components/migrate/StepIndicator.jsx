import React, { memo } from 'react';

const CheckIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
  </svg>
);

const progressWidth = (step) => {
  if (step === 1) return '0%';
  if (step === 2) return 'calc(50% - 1.25rem)';
  return 'calc(100% - 5rem)';
};

const StepIndicator = memo(({ step, steps }) => (
  <div className="relative mb-10  w-full mx-auto">
    {/* Gray background track */}
    <div className="absolute top-5 left-10 right-10 h-[2px] bg-gray-200 hidden sm:block" />
    {/* Blue progress fill */}
    <div
      className="absolute top-5 right-15! left-10 h-[2px] bg-[#2f55e5] transition-all duration-500 hidden sm:block"
      style={{ width: progressWidth(step) }}
    />

    <div className="flex justify-between">
      {steps.map((s) => {
        const isActive = step === s.num;
        const isCompleted = step > s.num;
        return (
          <div key={s.num} className="flex flex-col items-center">
            <div
              className={`relative z-10 w-10 h-10 rounded-xl flex items-center justify-center font-semibold text-sm transition-colors duration-300
                ${isCompleted ? 'bg-[#1c3db8] text-white border-2 border-[#1c3db8]' : ''}
                ${isActive ? 'bg-white text-[#1c3db8] border-2 border-[#1c3db8]' : ''}
                ${!isActive && !isCompleted ? 'bg-white text-gray-400 border-2 border-gray-200' : ''}
              `}
            >
              {isCompleted ? <CheckIcon /> : s.num}
            </div>
            <div className="text-center mt-3 hidden sm:block">
              <p className={`text-sm font-bold ${isActive || isCompleted ? 'text-[#1c3db8]' : 'text-gray-400'}`}>
                {s.title}
              </p>
              <p className="text-sm text-gray-400 mt-0.5">{s.sub}</p>
            </div>
          </div>
        );
      })}
    </div>
  </div>
));

StepIndicator.displayName = 'StepIndicator';
export default StepIndicator;
