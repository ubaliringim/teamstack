import React from 'react';
import { companyInfo } from '../../data/company';

interface ContactInfoProps {
  variant?: 'default' | 'compact' | 'inline';
  showIcons?: boolean;
  className?: string;
}

const ContactInfo: React.FC<ContactInfoProps> = ({ 
  variant = 'default', 
  showIcons = true, 
  className = '' 
}) => {
  const phoneIcon = (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
    </svg>
  );

  const locationIcon = (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  );

  const emailIcon = (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
  );

  if (variant === 'inline') {
    return (
      <div className={`flex flex-wrap items-center gap-4 ${className}`}>
        <a 
          href={`tel:${companyInfo.contact.phone}`}
          className="flex items-center space-x-2 text-gray-600 hover:text-blue-600 transition-colors"
        >
          {showIcons && <span className="text-blue-600">{phoneIcon}</span>}
          <span className="font-medium">{companyInfo.contact.phone}</span>
        </a>
        <span className="text-gray-300">|</span>
        <span className="flex items-center space-x-2 text-gray-600">
          {showIcons && <span className="text-blue-600">{locationIcon}</span>}
          <span>{companyInfo.address.street}, {companyInfo.address.city}</span>
        </span>
      </div>
    );
  }

  if (variant === 'compact') {
    return (
      <div className={`space-y-2 ${className}`}>
        <div className="flex items-center space-x-3">
          {showIcons && <span className="text-blue-600">{phoneIcon}</span>}
          <a 
            href={`tel:${companyInfo.contact.phone}`}
            className="text-gray-700 hover:text-blue-600 transition-colors font-medium"
          >
            {companyInfo.contact.phone}
          </a>
        </div>
        <div className="flex items-center space-x-3">
          {showIcons && <span className="text-blue-600">{locationIcon}</span>}
          <span className="text-gray-600">
            {companyInfo.address.street}, {companyInfo.address.city}
          </span>
        </div>
        <div className="flex items-center space-x-3">
          {showIcons && <span className="text-blue-600">{emailIcon}</span>}
          <a 
            href={`mailto:${companyInfo.contact.email}`}
            className="text-gray-700 hover:text-blue-600 transition-colors font-medium"
          >
            {companyInfo.contact.email}
          </a>
        </div>
      </div>
    );
  }

  // Default variant
  return (
    <div className={`space-y-4 ${className}`}>
      <div className="flex items-start space-x-4">
        {showIcons && (
          <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
            <span className="text-blue-600">{phoneIcon}</span>
          </div>
        )}
        <div>
          <h4 className="font-semibold text-gray-900 mb-1">Call Us</h4>
          <a 
            href={`tel:${companyInfo.contact.phone}`}
            className="text-gray-600 hover:text-blue-600 transition-colors font-medium text-lg"
          >
            {companyInfo.contact.phone}
          </a>
          <p className="text-sm text-gray-500 mt-1">
            Monday - Friday, 9:00 AM - 6:00 PM (WAT)
          </p>
        </div>
      </div>

      <div className="flex items-start space-x-4">
        {showIcons && (
          <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
            <span className="text-green-600">{locationIcon}</span>
          </div>
        )}
        <div>
          <h4 className="font-semibold text-gray-900 mb-1">Our Location</h4>
          <p className="text-gray-600">
            {companyInfo.address.street}, {companyInfo.address.city}, {companyInfo.address.state}
          </p>
          <p className="text-sm text-gray-500 mt-1">
            Available for in-person meetings and consultations
          </p>
        </div>
      </div>

      <div className="flex items-start space-x-4">
        {showIcons && (
          <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
            <span className="text-purple-600">{emailIcon}</span>
          </div>
        )}
        <div>
          <h4 className="font-semibold text-gray-900 mb-1">Email Us</h4>
          <a 
            href={`mailto:${companyInfo.contact.email}`}
            className="text-gray-600 hover:text-blue-600 transition-colors font-medium text-lg"
          >
            {companyInfo.contact.email}
          </a>
          <p className="text-sm text-gray-500 mt-1">
            We'll respond within 24 hours
          </p>
        </div>
      </div>
    </div>
  );
};

export default ContactInfo;