"use client";

import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  User,
  Clock,
  MapPin,
  CreditCard,
  Edit,
  XCircle,
  CheckCircle,
  AlertTriangle,
  Bell,
  FileText,
  RefreshCw,
} from "lucide-react";

const UserBookingDetails = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  // Mock booking data - in real app, fetch based on ID
  const booking = {
    id: id,
    userName: "John Doe",
    userEmail: "john.doe@email.com",
    userPhone: "+1 234-567-8901",
    sport: "Football",
    date: "2024-01-15",
    time: "10:00 AM - 12:00 PM",
    duration: "2 hours",
    status: "booked",
    turf: "Main Field A",
    paymentStatus: "paid",
    paymentAmount: "$50.00",
    paymentMethod: "Credit Card",
    bookingDate: "2024-01-10",
    specialRequests: "Need extra lighting for evening session",
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "booked":
        return "bg-green-100 text-green-800 border-green-200";
      case "cancelled":
        return "bg-red-100 text-red-800 border-red-200";
      case "pending":
        return "bg-gray-100 text-gray-800 border-gray-200";
      case "completed":
        return "bg-blue-100 text-blue-800 border-blue-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const getPaymentStatusColor = (status: string) => {
    switch (status) {
      case "paid":
        return "bg-green-100 text-green-800";
      case "pending":
        return "bg-yellow-100 text-yellow-800";
      case "failed":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Navigation */}
      <nav className="bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between">
        <button
          onClick={() => navigate("/turf-bookings")}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-gray-700" />
        </button>
        <h1 className="text-xl font-bold text-gray-900">
          User-Booking Details
        </h1>
        <div className="w-9"></div>
      </nav>

      {/* Main Content */}
      <div className="px-4 py-6 max-w-4xl mx-auto space-y-6">
        {/* Booking Status Header */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold text-gray-900">
              Booking #{booking.id}
            </h2>
            <span
              className={`px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(
                booking.status
              )}`}
            >
              {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
            </span>
          </div>
          <p className="text-gray-600">
            Booked on {new Date(booking.bookingDate).toLocaleDateString()}
          </p>
        </div>

        {/* User Information */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center space-x-3 mb-4">
            <User className="w-6 h-6 text-gray-600" />
            <h3 className="text-lg font-semibold text-gray-900">
              User Information
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Name
              </label>
              <p className="text-gray-900">{booking.userName}</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email
              </label>
              <p className="text-gray-900">{booking.userEmail}</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Phone
              </label>
              <p className="text-gray-900">{booking.userPhone}</p>
            </div>
          </div>
        </div>

        {/* Time Slot & Turf Information */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Time Slot */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center space-x-3 mb-4">
              <Clock className="w-6 h-6 text-gray-600" />
              <h3 className="text-lg font-semibold text-gray-900">Time Slot</h3>
            </div>
            <div className="space-y-3">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Date
                </label>
                <p className="text-gray-900">
                  {new Date(booking.date).toLocaleDateString()}
                </p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Time
                </label>
                <p className="text-gray-900">{booking.time}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Duration
                </label>
                <p className="text-gray-900">{booking.duration}</p>
              </div>
            </div>
          </div>

          {/* Turf Information */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center space-x-3 mb-4">
              <MapPin className="w-6 h-6 text-gray-600" />
              <h3 className="text-lg font-semibold text-gray-900">
                Turf & Sport
              </h3>
            </div>
            <div className="space-y-3">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Turf Name
                </label>
                <p className="text-gray-900">{booking.turf}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Sport
                </label>
                <p className="text-gray-900">{booking.sport}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Special Requests
                </label>
                <p className="text-gray-900">
                  {booking.specialRequests || "None"}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Payment Information */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center space-x-3 mb-4">
            <CreditCard className="w-6 h-6 text-gray-600" />
            <h3 className="text-lg font-semibold text-gray-900">
              Payment Details
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Amount
              </label>
              <p className="text-gray-900 font-semibold">
                {booking.paymentAmount}
              </p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Payment Method
              </label>
              <p className="text-gray-900">{booking.paymentMethod}</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Payment Status
              </label>
              <span
                className={`px-2 py-1 rounded-full text-xs font-medium ${getPaymentStatusColor(
                  booking.paymentStatus
                )}`}
              >
                {booking.paymentStatus.charAt(0).toUpperCase() +
                  booking.paymentStatus.slice(1)}
              </span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Actions</h3>

          {/* Primary Actions */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-3 mb-6">
            <button className="flex items-center justify-center space-x-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
              <Edit className="w-4 h-4" />
              <span>Edit Booking</span>
            </button>
            <button className="flex items-center justify-center space-x-2 px-4 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors">
              <AlertTriangle className="w-4 h-4" />
              <span>Mark Unavailable</span>
            </button>
            <button className="flex items-center justify-center space-x-2 px-4 py-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors">
              <CheckCircle className="w-4 h-4" />
              <span>Mark Complete</span>
            </button>
            <button className="flex items-center justify-center space-x-2 px-4 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors">
              <XCircle className="w-4 h-4" />
              <span>Cancel Booking</span>
            </button>
          </div>

          {/* Admin Actions */}
          <div className="border-t border-gray-200 pt-4">
            <h4 className="text-sm font-medium text-gray-700 mb-3">
              Admin Actions
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <button className="flex items-center justify-center space-x-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
                <Bell className="w-4 h-4" />
                <span>Send Notification</span>
              </button>
              <button className="flex items-center justify-center space-x-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
                <FileText className="w-4 h-4" />
                <span>Generate Report</span>
              </button>
              <button className="flex items-center justify-center space-x-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
                <RefreshCw className="w-4 h-4" />
                <span>Refund Payment</span>
              </button>
            </div>
          </div>
        </div>

        {/* Slot Availability */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Slot Availability Management
          </h3>
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <div className="flex items-center space-x-3">
              <AlertTriangle className="w-5 h-5 text-yellow-600" />
              <div>
                <p className="text-sm font-medium text-yellow-800">
                  Slot Availability Control
                </p>
                <p className="text-sm text-yellow-700">
                  Mark this time slot as unavailable to prevent future bookings
                  for maintenance or other reasons.
                </p>
              </div>
            </div>
            <button className="mt-3 px-4 py-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 transition-colors text-sm font-medium">
              Mark Slot Unavailable
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserBookingDetails;
