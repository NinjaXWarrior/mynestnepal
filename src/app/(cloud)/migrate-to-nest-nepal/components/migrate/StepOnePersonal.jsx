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

const PersonIcon = () => (
  <svg className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
  </svg>
);

const EmailIcon = () => (
  <svg className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
  </svg>
);

const PhoneIcon = () => (
  <svg className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
  </svg>
);

const StepOnePersonal = memo(({ formData, handleChange, errors }) => (
  <div className="space-y-5 animate-in fade-in slide-in-from-bottom-4 duration-500">
    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
      <Field label="First Name" error={errors.firstName}>
        <PersonIcon />
        <input
          type="text"
          name="firstName"
          value={formData.firstName}
          onChange={handleChange}
          placeholder="John"
          className={inputClass(!!errors.firstName)}
        />
      </Field>
      <Field label="Last Name" error={errors.lastName}>
        <PersonIcon />
        <input
          type="text"
          name="lastName"
          value={formData.lastName}
          onChange={handleChange}
          placeholder="Doe"
          className={inputClass(!!errors.lastName)}
        />
      </Field>
    </div>

    <Field label="Email Address" error={errors.email}>
      <EmailIcon />
      <input
        type="email"
        name="email"
        value={formData.email}
        onChange={handleChange}
        placeholder="john@example.com"
        className={inputClass(!!errors.email)}
      />
    </Field>

    <Field label="Phone Number" error={errors.phone}>
      <PhoneIcon />
      <input
        type="tel"
        name="phone"
        value={formData.phone}
        onChange={handleChange}
        placeholder="+977 98XXXXXXXX"
        className={inputClass(!!errors.phone)}
      />
    </Field>
  </div>
));

StepOnePersonal.displayName = 'StepOnePersonal';
export default StepOnePersonal;
