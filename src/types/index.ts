// Core type definitions for the company website

export interface CompanyInfo {
  name: string;
  tagline: string;
  description: string;
  address: {
    street: string;
    city: string;
    state: string;
    country: string;
  };
  contact: {
    phone: string;
    email: string;
    website: string;
  };
  socialMedia: {
    linkedin?: string;
    twitter?: string;
    github?: string;
  };
}

export interface Service {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  icon: string;
  features: string[];
  technologies: string[];
  pricing?: {
    startingPrice: number;
    priceType: 'fixed' | 'hourly' | 'project';
  };
}

export interface Project {
  id: string;
  title: string;
  client: string;
  description: string;
  challenge: string;
  solution: string;
  results: string[];
  technologies: string[];
  images: string[];
  liveUrl?: string;
  duration: string;
  teamSize: number;
  featured: boolean;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  image: string;
  skills: string[];
  socialLinks?: {
    linkedin?: string;
    github?: string;
    twitter?: string;
  };
}

export interface ContactFormData {
  name: string;
  email: string;
  company?: string;
  phone?: string;
  projectType: string;
  budget: string;
  message: string;
}

// Component Props Interfaces
export interface ServiceCardProps {
  service: Service;
  ctaText?: string;
  ctaLink?: string;
}

export interface ProjectCardProps {
  project: Project;
  showDetails?: boolean;
}

export interface TeamMemberCardProps {
  member: TeamMember;
  showBio?: boolean;
}

export interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  className?: string;
}

export interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}

export interface InputProps {
  type?: 'text' | 'email' | 'tel' | 'password';
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  required?: boolean;
  className?: string;
  label?: string;
  error?: string;
}