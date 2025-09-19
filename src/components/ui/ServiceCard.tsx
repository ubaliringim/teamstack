import React, { useState } from 'react';
import { Card, Button } from './';
import { Service } from '../../types';
import { cn } from '../../utils/cn';

// Icon mapping for service icons
const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Code: ({ className }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
    </svg>
  ),
  Cloud: ({ className }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M9 19l3 3m0 0l3-3m-3 3V10" />
    </svg>
  ),
  Brain: ({ className }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
    </svg>
  ),
  Globe: ({ className }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
    </svg>
  ),
  Smartphone: ({ className }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a1 1 0 001-1V4a1 1 0 00-1-1H8a1 1 0 00-1 1v16a1 1 0 001 1z" />
    </svg>
  ),
  Users: ({ className }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
    </svg>
  )
};

export interface ServiceCardProps {
  service: Service;
  featured?: boolean;
  className?: string;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ service, featured = false, className }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const IconComponent = iconMap[service.icon] || iconMap.Code;

  const formatPrice = (price: number, type: string) => {
    if (type === 'hourly') return `$${price}/hr`;
    if (type === 'project') return `From $${price.toLocaleString()}`;
    return `$${price.toLocaleString()}`;
  };

  return (
    <Card 
      className={cn(
        'group relative overflow-hidden transition-all duration-300',
        featured && 'ring-2 ring-blue-500 ring-opacity-50',
        className
      )}
      hover
    >
      {featured && (
        <div className="absolute top-0 right-0 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-3 py-1 text-xs font-medium rounded-bl-lg">
          Popular
        </div>
      )}

      <div className="p-4 sm:p-6">
        {/* Icon and Title */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="flex-shrink-0 w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-blue-100 to-purple-100 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
              <IconComponent className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600" />
            </div>
            <div>
              <h3 className="text-lg sm:text-xl font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                {service.title}
              </h3>
              {service.pricing && (
                <p className="text-xs sm:text-sm font-medium text-green-600">
                  {formatPrice(service.pricing.startingPrice, service.pricing.priceType)}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Description */}
        <p className="text-gray-600 mb-4 leading-relaxed text-sm sm:text-base">
          {isExpanded ? service.fullDescription : service.shortDescription}
        </p>

        {/* Features */}
        <div className="mb-4 sm:mb-6">
          <h4 className="text-xs sm:text-sm font-semibold text-gray-900 mb-2 sm:mb-3">Key Features:</h4>
          <ul className="space-y-1 sm:space-y-2">
            {service.features.slice(0, isExpanded ? service.features.length : 3).map((feature, index) => (
              <li key={index} className="flex items-start space-x-2 text-xs sm:text-sm text-gray-600">
                <svg className="w-3 h-3 sm:w-4 sm:h-4 text-green-500 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>{feature}</span>
              </li>
            ))}
          </ul>
          {service.features.length > 3 && !isExpanded && (
            <button
              type="button"
              onClick={() => setIsExpanded(true)}
              className="text-xs sm:text-sm text-blue-600 hover:text-blue-700 mt-2 font-medium"
            >
              +{service.features.length - 3} more features
            </button>
          )}
        </div>

        {/* Technologies */}
        <div className="mb-4 sm:mb-6">
          <h4 className="text-xs sm:text-sm font-semibold text-gray-900 mb-2 sm:mb-3">Technologies:</h4>
          <div className="flex flex-wrap gap-1 sm:gap-2">
            {service.technologies.slice(0, isExpanded ? service.technologies.length : 4).map((tech, index) => (
              <span
                key={index}
                className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-md font-medium"
              >
                {tech}
              </span>
            ))}
            {service.technologies.length > 4 && !isExpanded && (
              <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-md font-medium">
                +{service.technologies.length - 4} more
              </span>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between space-y-2 sm:space-y-0 sm:space-x-3">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setIsExpanded(!isExpanded)}
            className="text-gray-600 hover:text-gray-900 text-xs sm:text-sm"
          >
            {isExpanded ? 'Show Less' : 'Learn More'}
          </Button>
          
          <Button
            variant="primary"
            size="sm"
            className="group text-xs sm:text-sm"
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Get Quote
            <svg className="ml-1 w-3 h-3 sm:w-4 sm:h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Button>
        </div>
      </div>

      {/* Hover effect overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-600/5 to-purple-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
    </Card>
  );
};

export default ServiceCard;