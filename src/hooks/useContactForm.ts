import { useState } from 'react';
import { ContactFormData } from '../types';
import { isValidEmail, isValidPhone, isValidMessage, isValidName, sanitizeInput } from '../utils';

interface UseContactFormReturn {
  formData: ContactFormData;
  errors: Partial<ContactFormData>;
  isSubmitting: boolean;
  isSubmitted: boolean;
  handleChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => void;
  handleSubmit: (e: React.FormEvent) => Promise<void>;
  resetForm: () => void;
}

const initialFormData: ContactFormData = {
  name: '',
  email: '',
  company: '',
  phone: '',
  projectType: '',
  budget: '',
  message: ''
};

export default function useContactForm(): UseContactFormReturn {
  const [formData, setFormData] = useState<ContactFormData>(initialFormData);
  const [errors, setErrors] = useState<Partial<ContactFormData>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validateForm = (): boolean => {
    const newErrors: Partial<ContactFormData> = {};

    // Name validation
    if (!formData.name.trim()) {
      newErrors.name = 'Full name is required';
    } else if (!isValidName(formData.name)) {
      newErrors.name = 'Please enter a valid name (letters, spaces, hyphens, and apostrophes only)';
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters long';
    } else if (formData.name.trim().length > 50) {
      newErrors.name = 'Name must be less than 50 characters';
    }

    // Email validation
    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!isValidEmail(formData.email.trim())) {
      newErrors.email = 'Please enter a valid email address (e.g., john@example.com)';
    }

    // Phone validation (optional but must be valid if provided)
    if (formData.phone && formData.phone.trim()) {
      if (!isValidPhone(formData.phone)) {
        newErrors.phone = 'Please enter a valid phone number (e.g., 09068664886 or +2349068664886)';
      }
    }

    // Project type validation
    if (!formData.projectType) {
      newErrors.projectType = 'Please select a project type to help us understand your needs';
    }

    // Budget validation
    if (!formData.budget) {
      newErrors.budget = 'Please select a budget range for project planning';
    }

    // Message validation
    if (!formData.message.trim()) {
      newErrors.message = 'Project details are required';
    } else if (!isValidMessage(formData.message, 10)) {
      if (formData.message.trim().length < 10) {
        newErrors.message = 'Please provide at least 10 characters describing your project';
      } else {
        newErrors.message = 'Message is too long (maximum 2000 characters)';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    
    // Sanitize input for security
    const sanitizedValue = sanitizeInput(value);
    
    setFormData(prev => ({
      ...prev,
      [name]: sanitizedValue
    }));

    // Clear error when user starts typing
    if (errors[name as keyof ContactFormData]) {
      setErrors(prev => ({
        ...prev,
        [name]: undefined
      }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      // Scroll to first error field
      const firstErrorField = Object.keys(errors)[0];
      if (firstErrorField) {
        const element = document.querySelector(`[name="${firstErrorField}"]`) as HTMLElement;
        if (element) {
          element.focus();
          element.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }
      return;
    }

    setIsSubmitting(true);

    try {
      // Prepare sanitized data for submission
      const sanitizedData = {
        ...formData,
        name: sanitizeInput(formData.name.trim()),
        email: sanitizeInput(formData.email.trim().toLowerCase()),
        company: formData.company ? sanitizeInput(formData.company.trim()) : '',
        phone: formData.phone ? sanitizeInput(formData.phone.trim()) : '',
        message: sanitizeInput(formData.message.trim())
      };

      // Simulate form submission with realistic delay
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Here you would typically send the data to your backend
      // Example: await submitContactForm(sanitizedData);
      console.log('Form submitted successfully:', sanitizedData);
      
      setIsSubmitted(true);
      
      // Reset form after 5 seconds to give user time to read success message
      setTimeout(() => {
        setIsSubmitted(false);
        setFormData(initialFormData);
        setErrors({});
      }, 5000);
      
    } catch (error) {
      console.error('Form submission error:', error);
      
      // Set a general error message
      setErrors({
        message: 'There was an error sending your message. Please try again or contact us directly.'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setFormData(initialFormData);
    setErrors({});
    setIsSubmitting(false);
    setIsSubmitted(false);
  };

  return {
    formData,
    errors,
    isSubmitting,
    isSubmitted,
    handleChange,
    handleSubmit,
    resetForm
  };
}