"use client";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Mail, Phone, Clock } from "lucide-react";

const ContactUs = () => {
  const navigate = useNavigate();

  const handleGoBack = () => {
    navigate(-1);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Navbar */}
      <nav className="bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between">
        <button
          onClick={handleGoBack}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-gray-700" />
        </button>
        <div className="flex items-center space-x-2">
          <span className="text-lg font-bold text-gray-900">PLAY ARENA</span>
        </div>
        <div className="w-9"></div> {/* Spacer for centering */}
      </nav>

      {/* Main Content */}
      <div className="px-4 py-6 max-w-2xl mx-auto">
        {/* Page Title */}
        <div className="px-2 mb-4">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Contact Us</h1>
          <p className="text-gray-600">We're here to help you.</p>
          <p className="text-gray-600"> Get in touch with our support team.</p>
        </div>

        {/* Contact Methods */}
        <div className="space-y-4 mb-8">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center space-x-4 mb-4">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <Mail className="w-6 h-6 text-primary-100" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Email Support</h3>
                <p className="text-sm text-gray-600">Get help via email</p>
              </div>
            </div>
            <p className="text-gray-700 mb-3">
              Send us an email and we'll get back to you within 24 hours.
            </p>
            <a
              href="mailto:support@earth2.0.com"
              className="text-primary-100 font-medium hover:text-primary-200"
            >
              support@gmail.com
            </a>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center space-x-4 mb-4">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <Phone className="w-6 h-6 text-primary-100" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Phone Support</h3>
                <p className="text-sm text-gray-600">Speak with our team</p>
              </div>
            </div>
            <p className="text-gray-700 mb-3">
              Call us during business hours for immediate assistance.
            </p>
            <a
              href="tel:+91"
              className="text-primary-100 font-medium hover:text-green-700"
            >
              +91 1234567890
            </a>
          </div>
        </div>

        {/* Business Hours */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center space-x-3 mb-4">
            <Clock className="w-5 h-5 text-gray-600" />
            <h3 className="font-semibold text-gray-900">
              <u>Business Hours:</u>
            </h3>
          </div>
          <div className="space-y-2 text-gray-700">
            <div className="flex justify-between">
              <span>Monday - Friday</span>
              <span>10:00 AM - 9:00 PM</span>
            </div>
            <div className="flex justify-between">
              <span>Saturday - Sunday</span>
              <span>10:00 AM - 6:00 PM</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;
