import { Link } from "react-router-dom";
import {
  ArrowLeft,
  Headphones,
  MessageSquare,
  FileText,
  Lock,
  ChevronRight,
  Home,
  Calendar,
  Users,
  UserCircle,
} from "lucide-react";

const ProfilePage = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Top Navbar */}
      <nav className="bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between">
        <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
          <ArrowLeft className="w-5 h-5 text-gray-700" />
        </button>
        <div className="flex items-center space-x-2">
          {/* <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
            <div className="w-3 h-3 bg-white rounded-full"></div>
          </div> */}
          <span className="text-lg font-bold text-gray-900">Profile Page</span>
        </div>
        <div className="w-9"></div> {/* Spacer for centering */}
      </nav>

      {/* Main Content */}
      <div className="flex-1 px-4 py-6 space-y-6">
        {/* Profile Info Section */}
        <div className="flex flex-col items-center space-y-4">
          {/* Avatar */}
          <div className="w-20 h-20 bg-gray-300 rounded-full flex items-center justify-center">
            <UserCircle className="w-12 h-12 text-gray-500" />
          </div>

          {/* User Info */}
          <div className="text-center">
            <h2 className="text-xl font-bold text-gray-900">Rahul Kumar</h2>
            <p className="text-sm text-gray-600 mt-1">rahul.kumar@email.com</p>
          </div>

          {/* Edit Profile Button */}
          <button className="px-4 py-1 border-2 border-primary-100 text-primary-200 rounded-lg hover:border-gray-400 hover:bg-gray-50 transition-colors font-medium">
            Edit Profile
          </button>
        </div>

        {/* Support & Policies Section */}
        <div className="space-y-2">
          <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wide">
            Support & Policies
          </h3>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 divide-y divide-gray-200">
            {/* Contact Support */}
            <Link
              to="/contact-us"
              className="w-full px-4 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors block"
            >
              <div className="flex items-center space-x-3">
                <Headphones className="w-5 h-5 text-gray-600" />
                <span className="text-gray-900 font-medium">
                  Contact Support
                </span>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </Link>

            {/* FAQs */}
            <Link
              to="/faqs"
              className="w-full px-4 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors block"
            >
              <div className="flex items-center space-x-3">
                <MessageSquare className="w-5 h-5 text-gray-600" />
                <span className="text-gray-900 font-medium">FAQs</span>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </Link>

            {/* Terms & Conditions */}
            <Link
              to="/terms-conditions"
              className="w-full px-4 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors block"
            >
              <div className="flex items-center space-x-3">
                <FileText className="w-5 h-5 text-gray-600" />
                <span className="text-gray-900 font-medium">
                  Terms & Conditions
                </span>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </Link>

            {/* Privacy Policy */}
            <Link
              to="/privacy-policy"
              className="w-full px-4 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors block"
            >
              <div className="flex items-center space-x-3">
                <Lock className="w-5 h-5 text-gray-600" />
                <span className="text-gray-900 font-medium">
                  Privacy Policy
                </span>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </Link>
          </div>
        </div>

        {/* Log Out Button */}
        <button className="w-full py-3 border-2 border-primary-100 text-primary-100 rounded-lg hover:border-primary-200 hover:bg-red-50 transition-colors font-medium">
          Log Out
        </button>
      </div>

      {/* Bottom Navigation */}
      <nav className="bg-white border-t border-gray-200 px-4 py-2 fixed bottom-0 left-0 right-0">
        <div className="flex justify-around items-center">
          {/* Home */}
          <button className="flex flex-col items-center space-y-1 p-2 hover:bg-gray-50 rounded-lg transition-colors">
            <Home className="w-5 h-5 text-gray-500" />
            <span className="text-xs text-gray-500">Home</span>
          </button>

          {/* Bookings */}
          <button className="flex flex-col items-center space-y-1 p-2 hover:bg-gray-50 rounded-lg transition-colors">
            <Calendar className="w-5 h-5 text-gray-500" />
            <span className="text-xs text-gray-500">Bookings</span>
          </button>

          {/* Connect */}
          <button className="flex flex-col items-center space-y-1 p-2 hover:bg-gray-50 rounded-lg transition-colors">
            <Users className="w-5 h-5 text-gray-500" />
            <span className="text-xs text-gray-500">Connect</span>
          </button>

          {/* Profile (Active) */}
          <button className="flex flex-col items-center space-y-1 p-2 bg-green-50 rounded-lg">
            <UserCircle className="w-5 h-5 text-primary-100" />
            <span className="text-xs text-primary-100 font-medium">
              Profile
            </span>
          </button>
        </div>
      </nav>

      {/* Bottom padding to account for fixed navigation */}
      <div className="h-16"></div>
    </div>
  );
};

export default ProfilePage;
