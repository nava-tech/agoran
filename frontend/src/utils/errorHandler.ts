// frontend/src/utils/errorHandler.ts
import { AxiosError } from 'axios';

export const handleApiError = (error: unknown, defaultMessage: string = 'An error occurred'): string => {
  const err = error as AxiosError<{ detail?: string }>;

  if (err.response?.data?.detail) {
    return err.response.data.detail;
  }

  return defaultMessage;
};

export const handleConflictError = (error: unknown): string => {
  const err = error as AxiosError<{ detail?: string }>;

  if (err.response?.status === 409) {
    return err.response.data?.detail || 'Username or email already exists.';
  }

  return 'Registration failed. Please check the form data.';
};

export const handleUnauthorizedError = (error: unknown): string => {
  const err = error as AxiosError;

  if (err.response?.status === 401) {
    return 'Invalid username or password. Please try again.';
  }

  return 'An unexpected error occurred. Please try again.';
};
