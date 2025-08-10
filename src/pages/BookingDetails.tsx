"use client";

import { useNavigate, useLocation } from "react-router-dom";
import {
  ArrowLeft,
  Star,
  Facebook,
  Instagram,
  Twitter,
  MapPin,
  Clock,
  Users,
  Calendar,
} from "lucide-react";

interface Booking {
  bookingId: string;
  turfName: string;
  location: string;
  sport: string;
  date: string;
  timeSlot: string;
  duration: string;
  players: number;
  turfFee: number;
  platformFee: number;
  payableNow: number;
  rating: number;
  reviewCount: number;
  connectAndPlay: boolean;
  turfImage: string;
  description: string;
  socialLinks: any;
  partOfDay: string;
  status: "active" | "completed" | "cancelled";
  bookingDate: string;
  paymentDate?: string;
  paymentAmount?: number;
  turfId: string;
}

const BookingDetails = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const booking = location.state as Booking;

  if (!booking) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-xl font-semibold text-gray-800 mb-2">
            Booking not found
          </h2>
          <button
            onClick={() => navigate("/my-bookings")}
            className="text-green-600 font-medium"
          >
            Go back to bookings
          </button>
        </div>
      </div>
    );
  }

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Star
        key={index}
        className={`w-4 h-4 ${
          index < Math.floor(rating)
            ? "text-yellow-400 fill-current"
            : "text-gray-300"
        }`}
      />
    ));
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-800";
      case "completed":
        return "bg-blue-100 text-blue-800";
      case "cancelled":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm px-4 py-3 flex items-center sticky top-0 z-10">
        <button onClick={() => navigate(-1)} className="mr-3">
          <ArrowLeft className="w-6 h-6 text-gray-600" />
        </button>
        <h1 className="text-lg font-semibold text-gray-800">Booking Details</h1>
      </div>

      <div className="px-4 py-4 pb-24">
        {/* Status Badge */}
        <div className="mb-4">
          <span
            className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(
              booking.status
            )}`}
          >
            {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
          </span>
        </div>

        {/* Turf Details */}
        <div className="bg-white rounded-lg border border-gray-200 overflow-hidden mb-4">
          <div className="flex p-4">
            <img
              src={booking.turfImage || "/placeholder.svg"}
              alt={booking.turfName}
              className="w-24 h-20 object-cover flex-shrink-0 rounded-lg"
            />
            <div className="flex-1 ml-4">
              <h2 className="text-lg font-semibold text-gray-800 mb-2">
                {booking.turfName}
              </h2>
              <div className="flex items-center space-x-1 mb-2">
                {renderStars(booking.rating)}
                <span className="text-sm text-gray-600 ml-1">
                  ({booking.rating}) • {booking.reviewCount} reviews
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <a
                  href={booking.socialLinks?.facebook || "#"}
                  className="text-blue-600"
                >
                  <Facebook className="w-4 h-4" />
                </a>
                <a
                  href={booking.socialLinks?.instagram || "#"}
                  className="text-pink-500"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a
                  href={booking.socialLinks?.twitter || "#"}
                  className="text-blue-400"
                >
                  <Twitter className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Booking Information */}
        <div className="bg-white rounded-lg border border-gray-200 p-4 mb-4">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">
            Booking Information
          </h3>
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                <span className="text-blue-600 font-bold text-sm">ID</span>
              </div>
              <div>
                <p className="text-sm text-gray-600">Booking ID</p>
                <p className="font-medium text-gray-800">{booking.bookingId}</p>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <MapPin className="w-5 h-5 text-gray-500" />
              <div>
                <p className="text-sm text-gray-600">Location</p>
                <p className="font-medium text-gray-800">{booking.location}</p>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <Calendar className="w-5 h-5 text-gray-500" />
              <div>
                <p className="text-sm text-gray-600">Date & Time</p>
                <p className="font-medium text-gray-800">{booking.date}</p>
                <p className="text-sm text-gray-600">
                  {booking.timeSlot} ({booking.partOfDay})
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <Clock className="w-5 h-5 text-gray-500" />
              <div>
                <p className="text-sm text-gray-600">Duration</p>
                <p className="font-medium text-gray-800">{booking.duration}</p>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <Users className="w-5 h-5 text-gray-500" />
              <div>
                <p className="text-sm text-gray-600">Players</p>
                <p className="font-medium text-gray-800">
                  {booking.players} players
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <span className="w-5 h-5 text-center">🏃</span>
              <div>
                <p className="text-sm text-gray-600">Sport</p>
                <p className="font-medium text-gray-800">{booking.sport}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Payment Information */}
        <div className="bg-white rounded-lg border border-gray-200 p-4 mb-4">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">
            Payment Details
          </h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Turf Fee</span>
              <span className="font-medium">₹{booking.turfFee}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Platform Fee</span>
              <span className="font-medium">₹{booking.platformFee}</span>
            </div>
            <div className="border-t pt-3">
              <div className="flex justify-between items-center">
                <span className="font-semibold text-gray-800">Amount Paid</span>
                <span className="font-bold text-[#00897B]">
                  ₹{booking.paymentAmount || booking.payableNow}
                </span>
              </div>
              {booking.paymentDate && (
                <p className="text-xs text-gray-500 mt-1">
                  Paid on {new Date(booking.paymentDate).toLocaleDateString()}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Connect & Play Info */}
        {booking.connectAndPlay && (
          <div className="bg-blue-50 rounded-lg border border-blue-200 p-4 mb-4">
            <h4 className="font-medium text-blue-800 mb-2">
              Connect & Play Enabled
            </h4>
            <p className="text-sm text-blue-700">
              This booking includes Connect & Play feature for finding
              teammates.
            </p>
          </div>
        )}
      </div>

      {/* Action Buttons */}
      {booking.status === "active" && (
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4">
          <div className="flex space-x-3">
            <button
              onClick={() => navigate(`/turf/${booking.turfId}`)}
              className="flex-1 py-3 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-colors"
            >
              View Turf
            </button>
            <button
              onClick={() => {
                // Handle booking cancellation
                if (confirm("Are you sure you want to cancel this booking?")) {
                  // Update booking status and navigate back
                  navigate("/my-bookings");
                }
              }}
              className="flex-1 py-3 bg-red-600 text-white font-medium rounded-lg hover:bg-red-700 transition-colors"
            >
              Cancel Booking
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default BookingDetails;
