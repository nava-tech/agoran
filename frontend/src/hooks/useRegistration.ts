// frontend/src/hooks/useRegistration.ts
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AxiosInstance } from 'axios';
import { UserCreate } from '../types/models';
import { validateEmail, validatePassword, validatePasswordMatch } from '../utils/validation';
import { handleConflictError } from '../utils/errorHandler';

export const useRegistration = (api: AxiosInstance) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState<UserCreate>({
    username: '',
    email: '',
    password: '',
  });
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const validateForm = (): boolean => {
    const passwordMatchResult = validatePasswordMatch(formData.password, confirmPassword);
    if (!passwordMatchResult.isValid) {
      setError(passwordMatchResult.error);
      return false;
    }

    const passwordResult = validatePassword(formData.password);
    if (!passwordResult.isValid) {
      setError(passwordResult.error);
      return false;
    }

    const emailResult = validateEmail(formData.email);
    if (!emailResult.isValid) {
      setError(emailResult.error);
      return false;
    }

    setError(null);
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setLoading(true);

    try {
      await api.post('/auth/register', formData);
      setSuccess(true);
      setError(null);
      setTimeout(() => navigate('/login'), 2000);
    } catch (e) {
      const errorMessage = handleConflictError(e);
      setError(errorMessage);
      console.error('Registration API error:', e);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return {
    formData,
    confirmPassword,
    setConfirmPassword,
    error,
    loading,
    success,
    handleChange,
    handleSubmit,
  };
};
