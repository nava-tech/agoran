// frontend/src/utils/validation.ts

export interface ValidationResult {
  isValid: boolean;
  error: string | null;
}

export const validateEmail = (email: string): ValidationResult => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return { isValid: false, error: 'Please enter a valid email address.' };
  }
  return { isValid: true, error: null };
};

export const validatePassword = (password: string, minLength: number = 8): ValidationResult => {
  if (password.length < minLength) {
    return { isValid: false, error: `Password must be at least ${minLength} characters long.` };
  }
  return { isValid: true, error: null };
};

export const validatePasswordMatch = (password: string, confirmPassword: string): ValidationResult => {
  if (password !== confirmPassword) {
    return { isValid: false, error: 'Passwords do not match.' };
  }
  return { isValid: true, error: null };
};

export const validateUsername = (username: string, minLength: number = 3): ValidationResult => {
  if (username.length < minLength) {
    return { isValid: false, error: `Username must be at least ${minLength} characters long.` };
  }
  return { isValid: true, error: null };
};
