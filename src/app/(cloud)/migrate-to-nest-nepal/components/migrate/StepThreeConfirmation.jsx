import React, { memo } from 'react';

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

const ChevronIcon = () => (
  <svg className="w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
  </svg>
);

const LockIcon = () => (
  <svg className="w-5 h-5 absolute left-3 top-3 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
  </svg>
);

const StepThreeConfirmation = memo(({ formData, handleChange, errors }) => (
  <div className="space-y-5 animate-in fade-in slide-in-from-right-4 duration-500">
    <Field label="Migration Option" error={errors.migrationOption}>
      <ServerIcon />
      <select
        name="migrationOption"
        value={formData.migrationOption}
        onChange={handleChange}
        className={`w-full pl-10 pr-8 py-2.5 rounded-lg text-base focus:outline-none transition-colors appearance-none ${
          errors.migrationOption
            ? 'bg-red-50 border-2 border-red-400 focus:ring-1 focus:ring-red-400'
            : 'bg-[#f0f4ff] border-2 border-[#2f55e5]'
        }`}
      >
        <option disabled value="Select migration option">Select migration option</option>
        <option>Full Website Migration</option>
        <option>Database Only</option>
        <option>Email &amp; Files</option>
      </select>
      <ChevronIcon />
    </Field>

    <Field label="Hosting Credentials" error={errors.credentials}>
      <LockIcon />
      <textarea
        name="credentials"
        value={formData.credentials}
        onChange={handleChange}
        placeholder="Enter your hosting credentials (cPanel login, FTP details, etc.)"
        rows="5"
        className={`w-full pl-10 pr-4 py-3 bg-gray-50/50 border rounded-lg text-base focus:outline-none focus:ring-1 transition-colors resize-none ${
          errors.credentials
            ? 'border-red-400 focus:border-red-400 focus:ring-red-400'
            : 'border-gray-200 focus:border-[#2f55e5] focus:ring-[#2f55e5]'
        }`}
      />
    </Field>

    <p className="text-xs text-gray-400">
      Your credentials are encrypted in transit and used solely for migration purposes.
    </p>
  </div>
));

StepThreeConfirmation.displayName = 'StepThreeConfirmation';
export default StepThreeConfirmation;
