import React, { memo } from 'react';

const inputClass = (hasError) =>
  `w-full pl-10 pr-4 py-2.5 bg-gray-50/50 border rounded-lg text-base focus:outline-none focus:ring-1 transition-colors ${
    hasError
      ? 'border-red-400 focus:border-red-400 focus:ring-red-400'
      : 'border-gray-200 focus:border-[#2f55e5] focus:ring-[#2f55e5]'
  }`;

const Field = ({ label, error, children }) => (
  <div className="space-y-1">
    <label className="text-base font-medium text-gray-700">{label}</label>
    <div className="relative mt-1.5">{children}</div>
    {error && <p className="text-red-500 text-xs">{error}</p>}
  </div>
);

const ServerIcon = () => (
  <svg className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />
  </svg>
);

const GlobeIcon = () => (
  <svg className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
  </svg>
);

const PlanIcon = () => (
  <svg className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
  </svg>
);

const ChevronIcon = () => (
  <svg className="w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
  </svg>
);

const NoteIcon = () => (
  <svg className="w-5 h-5 absolute left-3 top-3 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
  </svg>
);

const StepTwoHosting = memo(({ formData, handleChange, errors }) => (
  <div className="space-y-5 animate-in fade-in slide-in-from-right-4 duration-500">
    <Field label="Current Hosting Provider" error={errors.provider}>
      <ServerIcon />
      <input
        type="text"
        name="provider"
        value={formData.provider}
        onChange={handleChange}
        placeholder="e.g. GoDaddy, Bluehost"
        className={inputClass(!!errors.provider)}
      />
    </Field>

    <Field label="Current Website URL" error={errors.url}>
      <GlobeIcon />
      <input
        type="url"
        name="url"
        value={formData.url}
        onChange={handleChange}
        placeholder="https://yourwebsite.com"
        className={inputClass(!!errors.url)}
      />
    </Field>

    <Field label="Select Hosting Plan">
      <PlanIcon />
      <select
        name="plan"
        value={formData.plan}
        onChange={handleChange}
        className="w-full pl-10 pr-8 py-2.5 bg-gray-50/50 border border-gray-200 rounded-lg text-base focus:outline-none focus:border-[#2f55e5] focus:ring-1 focus:ring-[#2f55e5] transition-colors appearance-none"
      >
        <option>Cheapest Shared Hosting</option>
        <option>Premium Shared Hosting</option>
        <option>Dedicated Server</option>
      </select>
      <ChevronIcon />
    </Field>

    <Field label="Project Requirements">
      <NoteIcon />
      <textarea
        name="requirements"
        value={formData.requirements}
        onChange={handleChange}
        rows="3"
        placeholder="Describe any special requirements or notes..."
        className="w-full pl-10 pr-4 py-2.5 bg-gray-50/50 border border-gray-200 rounded-lg text-base focus:outline-none focus:border-[#2f55e5] focus:ring-1 focus:ring-[#2f55e5] transition-colors resize-none"
      />
    </Field>
  </div>
));

StepTwoHosting.displayName = 'StepTwoHosting';
export default StepTwoHosting;
