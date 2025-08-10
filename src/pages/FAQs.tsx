"use client";

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, ChevronDown, ChevronUp } from "lucide-react";

const FAQs = () => {
  const navigate = useNavigate();
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);

  const handleGoBack = () => {
    navigate(-1);
  };

  const toggleFAQ = (index: number) => {
    setOpenFAQ(openFAQ === index ? null : index);
  };

  const faqs = [
    {
      question: "How can I reset my password?",
      answer:
        "To reset your password, go to the login page and click 'Forgot Password'. Enter your email address and we'll send you a reset link. Follow the instructions in the email to create a new password.",
    },
    {
      question: "How do I update my profile information?",
      answer:
        "You can update your profile information by going to your Profile page and clicking 'Edit Profile'. Make your changes and click 'Save' to update your information.",
    },
    {
      question: "What payment methods do you accept?",
      answer:
        "We accept all major credit cards (Visa, MasterCard, American Express), PayPal, and bank transfers. All payments are processed securely through our encrypted payment system.",
    },
    {
      question: "How can I cancel my subscription?",
      answer:
        "To cancel your subscription, go to your Account Settings and select 'Subscription'. Click 'Cancel Subscription' and follow the prompts. Your subscription will remain active until the end of your current billing period.",
    },
    {
      question: "Is my data secure?",
      answer:
        "Yes, we take data security very seriously. We use industry-standard encryption, secure servers, and follow best practices to protect your personal information. Read our Privacy Policy for more details.",
    },
    {
      question: "How do I contact customer support?",
      answer:
        "You can contact our customer support team through email at support@earth2.0.com, phone at +1 (800) EARTH-20, or use our live chat feature available during business hours.",
    },
    {
      question: "Can I use the app offline?",
      answer:
        "Some features of the app work offline, including viewing previously loaded content. However, most features require an internet connection to sync data and access real-time information.",
    },
    {
      question: "How do I delete my account?",
      answer:
        "To delete your account, please contact our support team. We'll help you through the process and ensure all your data is properly removed from our systems according to our data retention policy.",
    },
  ];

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
          <span className="text-lg font-bold text-gray-900">
            Frequently Asked Questions
          </span>
        </div>
        <div className="w-9"></div> {/* Spacer for centering */}
      </nav>

      {/* Main Content */}
      <div className="px-4 py-8 max-w-3xl mx-auto">
        {/* Page Title */}
        <div className=" mb-4">
          {/* <h1 className="text-2xl font-bold text-gray-900 mb-2">
            Frequently Asked Questions
          </h1> */}
          <p className="text-gray-600">
            Find answers to common questions about our platform.
          </p>
        </div>

        {/* FAQ Items */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow-sm border border-gray-200"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
              >
                <h3 className="font-semibold text-gray-900 pr-4">
                  {faq.question}
                </h3>
                {openFAQ === index ? (
                  <ChevronUp className="w-5 h-5 text-gray-500 flex-shrink-0" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-gray-500 flex-shrink-0" />
                )}
              </button>

              {openFAQ === index && (
                <div className="px-6 pb-4">
                  <div className="border-t border-gray-100 pt-4">
                    <p className="text-gray-700 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Still have questions section */}
        <div className="mt-8 text-center bg-white rounded-lg shadow-sm border border-gray-200 p-8">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            Still have questions?
          </h3>
          <p className="text-gray-600 mb-4">
            Can't find what you're looking for? Our support team is here to
            help.
          </p>
          <button
            onClick={() => navigate("/contact-us")}
            className="bg-primary-100 text-white px-6 py-2 rounded-lg hover:bg-primary-200 transition-colors font-medium"
          >
            Contact Support
          </button>
        </div>
      </div>
    </div>
  );
};

export default FAQs;
