import React from 'react';
import Card from '../ui/Card';
import ContactForm from '../ui/ContactForm';
import { companyInfo } from '../../data/company';

const ContactSection: React.FC = () => {
  return (
    <section id="contact" className="py-20 bg-gradient-to-b from-blue-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 sm:mb-16 px-4 sm:px-0">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4 sm:mb-6">
            Get in <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Touch</span>
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Ready to start your project? Let's discuss how we can help you achieve your business goals 
            through innovative technology solutions.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 sm:gap-12">
          {/* Contact Information */}
          <div className="space-y-6 sm:space-y-8 px-4 sm:px-0">
            <div>
              <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4 sm:mb-6">Let's Start a Conversation</h3>
              <p className="text-gray-600 leading-relaxed mb-6 sm:mb-8 text-sm sm:text-base">
                We're here to help you transform your ideas into reality. Whether you need a custom application, 
                cloud migration, or AI-powered solution, our team is ready to deliver exceptional results.
              </p>
            </div>

            {/* Contact Details */}
            <div className="space-y-4 sm:space-y-6">
              {/* Prominent Contact Information Cards */}
              <Card className="p-4 sm:p-6 hover:shadow-lg transition-shadow border-2 border-blue-100">
                <div className="flex items-start space-x-3 sm:space-x-4">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <svg className="w-5 h-5 sm:w-6 sm:h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1 text-sm sm:text-base">Call Us Now</h4>
                    <a 
                      href={`tel:${companyInfo.contact.phone}`}
                      className="text-lg sm:text-2xl font-bold text-blue-600 hover:text-blue-700 transition-colors"
                    >
                      {companyInfo.contact.phone}
                    </a>
                    <p className="text-xs sm:text-sm text-gray-500 mt-1">
                      Monday - Friday, 9:00 AM - 6:00 PM (WAT)
                    </p>
                    <p className="text-xs sm:text-sm text-green-600 font-medium mt-1">
                      ✓ Free consultation available
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="p-4 sm:p-6 hover:shadow-lg transition-shadow border-2 border-purple-100">
                <div className="flex items-start space-x-3 sm:space-x-4">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <svg className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1 text-sm sm:text-base">Visit Our Office</h4>
                    <p className="text-base sm:text-lg font-semibold text-gray-700">
                      {companyInfo.address.street}
                    </p>
                    <p className="text-gray-600 text-sm sm:text-base">
                      {companyInfo.address.city}, {companyInfo.address.state}
                    </p>
                    <p className="text-xs sm:text-sm text-gray-500 mt-1">
                      Available for in-person meetings and consultations
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="p-4 sm:p-6 hover:shadow-lg transition-shadow border-2 border-green-100">
                <div className="flex items-start space-x-3 sm:space-x-4">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <svg className="w-5 h-5 sm:w-6 sm:h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1 text-sm sm:text-base">Email Us</h4>
                    <a 
                      href={`mailto:${companyInfo.contact.email}`}
                      className="text-base sm:text-lg font-semibold text-purple-600 hover:text-purple-700 transition-colors break-all"
                    >
                      {companyInfo.contact.email}
                    </a>
                    <p className="text-xs sm:text-sm text-gray-500 mt-1">
                      We'll respond within 24 hours
                    </p>
                    <p className="text-xs sm:text-sm text-purple-600 font-medium mt-1">
                      ✓ Detailed project proposals provided
                    </p>
                  </div>
                </div>
              </Card>
            </div>

            {/* Why Choose Us */}
            <div className="space-y-4">
              <h4 className="text-lg font-semibold text-gray-900">Why Work With Us?</h4>
              <div className="grid grid-cols-1 gap-4">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">24-Hour Response</p>
                    <p className="text-sm text-gray-600">Quick turnaround on all inquiries</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Secure & Confidential</p>
                    <p className="text-sm text-gray-600">Your project details are safe with us</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-4 h-4 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Expert Consultation</p>
                    <p className="text-sm text-gray-600">Free initial project assessment</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Response Time Guarantee */}
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-6 text-white">
              <h4 className="font-semibold mb-2 flex items-center">
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Quick Response Guarantee
              </h4>
              <p className="text-blue-100">
                We typically respond to all inquiries within 24 hours. For urgent matters, 
                please call us directly at {companyInfo.contact.phone}.
              </p>
            </div>
          </div>

          {/* Enhanced Contact Form */}
          <Card className="p-6 sm:p-8 lg:p-10">
            <ContactForm />
          </Card>
        </div>

        {/* Additional Trust Indicators */}
        <div className="mt-12 sm:mt-16 pt-12 sm:pt-16 border-t border-gray-200 px-4 sm:px-0">
          <div className="text-center">
            <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-6 sm:mb-8">Trusted by Businesses Across Nigeria</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8">
              <div className="text-center">
                <div className="text-2xl sm:text-3xl font-bold text-blue-600 mb-2">50+</div>
                <p className="text-gray-600 text-sm sm:text-base">Projects Completed</p>
              </div>
              <div className="text-center">
                <div className="text-2xl sm:text-3xl font-bold text-green-600 mb-2">24hrs</div>
                <p className="text-gray-600 text-sm sm:text-base">Average Response Time</p>
              </div>
              <div className="text-center">
                <div className="text-2xl sm:text-3xl font-bold text-purple-600 mb-2">100%</div>
                <p className="text-gray-600 text-sm sm:text-base">Client Satisfaction</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;