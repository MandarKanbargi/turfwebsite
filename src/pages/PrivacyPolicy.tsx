"use client";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Shield, Eye, Database, Calendar } from "lucide-react";

const PrivacyPolicy = () => {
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
          <span className="text-lg font-bold text-gray-900">
            Privacy Policy
          </span>
        </div>
        <div className="w-9"></div> {/* Spacer for centering */}
      </nav>

      {/* Main Content */}
      <div className="px-4 py-8 max-w-4xl mx-auto">
        {/* Page Title */}
        <div className="text-center mb-4">
          <div className="flex items-left justify-left space-x-2 text-sm text-gray-600">
            <Calendar className="w-4 h-4" />
            <span>Last updated: July 1, 2025</span>
          </div>
        </div>

        {/* Privacy Content */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
          <div className="prose max-w-none">
            <section className="mb-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-3">
                Our Commitment to Privacy
              </h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                At The PLAY ARENA, we are committed to protecting your privacy
                and ensuring the security of your personal information. This
                Privacy Policy explains how we collect, use, disclose, and
                safeguard your information when you use our service.
              </p>
            </section>

            {/* Horizontal Divider */}
            <div className="my-5 border-t border-gray-300"></div>

            <section className="mb-8">
              <div className="flex items-center space-x-3 mb-2">
                <Database className="w-6 h-6 text-primary-100" />
                <h2 className="text-xl font-semibold text-gray-900">
                  Information We Collect
                </h2>
              </div>
              <p className="text-gray-700 leading-relaxed mb-4">
                We collect information you provide directly to us, such as when
                you:
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-2 mb-4 ml-4">
                <li>Create an account or update your profile</li>
                <li>Make a purchase or transaction</li>
                <li>Contact us for support or feedback</li>
                <li>Subscribe to our newsletter or marketing communications</li>
                <li>Participate in surveys or promotional activities</li>
              </ul>
              <p className="text-gray-700 leading-relaxed mb-4">
                This may include your name, email address, phone number, payment
                information, and any other information you choose to provide.
              </p>
            </section>

            {/* Horizontal Divider */}
            <div className="my-5 border-t border-gray-300"></div>

            <section className="mb-8">
              <div className="flex items-center space-x-3 mb-4">
                <Eye className="w-6 h-6 text-primary-100" />
                <h2 className="text-xl font-semibold text-gray-900">
                  How We Use Your Information
                </h2>
              </div>
              <p className="text-gray-700 leading-relaxed mb-2">
                We use the information we collect to:
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-2 mb-4 ml-4">
                <li>Provide, maintain, and improve our services</li>
                <li>Process transactions and send related information</li>
                <li>
                  Send you technical notices, updates, and support messages
                </li>
                <li>
                  Respond to your comments, questions, and customer service
                  requests
                </li>
                <li>
                  Communicate with you about products, services, and events
                </li>
                <li>Monitor and analyze trends, usage, and activities</li>
                <li>
                  Detect, investigate, and prevent fraudulent transactions
                </li>
              </ul>
            </section>

            {/* Horizontal Divider */}
            <div className="my-5 border-t border-gray-300"></div>

            <section className="mb-8">
              <div className="flex items-center space-x-3 mb-2">
                <Shield className="w-7 h-7 text-primary-100 " />
                <h2 className="text-xl font-semibold text-gray-900">
                  Information Sharing and Disclosure
                </h2>
              </div>
              <p className="text-gray-700 leading-relaxed mb-4">
                We do not sell, trade, or otherwise transfer your personal
                information to third parties without your consent, except in the
                following circumstances:
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-2 mb-4 ml-4">
                <li>
                  With service providers who assist us in operating our platform
                </li>
                <li>
                  To comply with legal obligations or respond to legal requests
                </li>
                <li>
                  To protect our rights, property, or safety, or that of our
                  users
                </li>
                <li>
                  In connection with a merger, acquisition, or sale of assets
                </li>
              </ul>
            </section>

            {/* Horizontal Divider */}
            <div className="my-5 border-t border-gray-300"></div>

            <section className="mb-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-2">
                Data Security
              </h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                We implement appropriate technical and organizational security
                measures to protect your personal information against
                unauthorized access, alteration, disclosure, or destruction.
                These measures include:
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-2 mb-4 ml-4">
                <li>Encryption of data in transit and at rest</li>
                <li>Regular security assessments and updates</li>
                <li>Access controls and authentication measures</li>
                <li>Employee training on data protection practices</li>
              </ul>
            </section>

            {/* Horizontal Divider */}
            <div className="my-5 border-t border-gray-300"></div>

            <section className="mb-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-2">
                Your Rights and Choices
              </h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                You have the right to:
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-2 mb-4 ml-4">
                <li>Access, update, or delete your personal information</li>
                <li>Opt out of marketing communications</li>
                <li>Request a copy of your data</li>
                <li>Object to certain processing of your information</li>
                <li>Request data portability</li>
              </ul>
              <p className="text-gray-700 leading-relaxed mb-4">
                To exercise these rights, please contact us using the
                information provided below.
              </p>
            </section>

            {/* Horizontal Divider */}
            <div className="my-5 border-t border-gray-300"></div>

            <section className="mb-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-2">
                Cookies and Tracking
              </h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                We use cookies and similar tracking technologies to collect and
                use personal information about you. You can control cookies
                through your browser settings and other tools.
              </p>
            </section>

            {/* Horizontal Divider */}
            <div className="my-5 border-t border-gray-300"></div>

            <section className="mb-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-2">
                Children's Privacy
              </h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                Our service is not intended for children under 13 years of age.
                We do not knowingly collect personal information from children
                under 13.
              </p>
            </section>

            {/* Horizontal Divider */}
            <div className="my-5 border-t border-gray-300"></div>

            <section className="mb-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-2">
                Changes to This Policy
              </h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                We may update this Privacy Policy from time to time. We will
                notify you of any changes by posting the new Privacy Policy on
                this page and updating the "Last updated" date.
              </p>
            </section>

            {/* Horizontal Divider */}
            <div className="my-5 border-t border-gray-300"></div>

            <section className="mb-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-2">
                Contact Us
              </h2>
              <p className="text-gray-700 leading-relaxed mb-6">
                If you have any questions about this Privacy Policy, please
                contact us:
              </p>
              <div className="bg-gray-100 p-4 rounded-lg">
                <p className="text-gray-700">
                  <strong>Email:</strong> privacy@gmail.com
                  <br />
                  <strong>Phone:</strong> +91 1234567890
                  <br />
                  <strong>Address:</strong> Belgaum
                </p>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
