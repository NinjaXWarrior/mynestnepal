export const validateStep1 = (data) => {
  const errors = {};
  if (!data.firstName.trim() || data.firstName.trim().length < 2)
    errors.firstName = 'First name must be at least 2 characters';
  if (!data.lastName.trim() || data.lastName.trim().length < 2)
    errors.lastName = 'Last name must be at least 2 characters';
  if (!data.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email))
    errors.email = 'Please enter a valid email address';
  if (!data.phone.trim() || data.phone.trim().length < 7)
    errors.phone = 'Please enter a valid phone number';
  return errors;
};

export const validateStep2 = (data) => {
  const errors = {};
  if (!data.provider.trim())
    errors.provider = 'Please enter your current hosting provider';
  if (!data.url.trim() || !/^https?:\/\/.+\..+/.test(data.url))
    errors.url = 'Please enter a valid URL (e.g. https://example.com)';
  return errors;
};

export const validateStep3 = (data) => {
  const errors = {};
  if (!data.migrationOption || data.migrationOption === 'Select migration option')
    errors.migrationOption = 'Please select a migration option';
  if (!data.credentials.trim())
    errors.credentials = 'Please provide your hosting credentials';
  return errors;
};
