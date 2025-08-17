"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Star,
  Facebook,
  Instagram,
  Twitter,
  Calendar,
  Clock,
  Users,
  MapPin,
  Phone,
  CreditCard,
  CheckCircle,
} from "lucide-react";

interface BookingApiResponse {
  success: boolean;
  data: {
    id: string;
    booking_date: string;
    start_time: string;
    end_time: string;
    duration_hours: number;
    total_turf_fee: number;
    advance_amount: number;
    remaining_amount: number;
    status: string;
    razorpay_order_id?: string;
    payment_deadline?: string;
    turf?: {
      name: string;
      address: string;
      phone: string;
    };
    user?: {
      name: string;
      email: string;
      phone: string;
    };
    booking_type?: {
      name: string;
      players_count: number;
    };
  }[];
  message: string;
}

// Interface for booking data passed from previous page
interface BookingData {
  bookingId?: string;
  turfId: string;
  turfName: string;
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
  socialLinks: {
    facebook: string;
    instagram: string;
    twitter: string;
  };
  partOfDay: string;
  bookingStatus?: string;
}

const formatTime = (timeString: string): string => {
  try {
    const [hours, minutes] = timeString.split(":");
    const hour = Number.parseInt(hours);
    const period = hour >= 12 ? "PM" : "AM";
    const displayHour = hour === 0 ? 12 : hour > 12 ? hour - 12 : hour;
    return `${displayHour.toString().padStart(2, "0")}:${minutes} ${period}`;
  } catch {
    return timeString;
  }
};

const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
};

const BookingSummaryPage = () => {
  const router = useRouter();
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [bookingDetails, setBookingDetails] =
    useState<BookingApiResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const getBookingData = (): BookingData => {
    // In a real app, this would come from navigation state or props
    return {
      turfId: "default-turf-id",
      turfName: "SkyPlay Arena",
      date: new Date().toLocaleDateString("en-US", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
      }),
      timeSlot: "06:00 PM - 07:00 PM",
      duration: "1 hour",
      players: 6,
      turfFee: 1000,
      platformFee: 100,
      payableNow: 100,
      rating: 4.8,
      reviewCount: 312,
      connectAndPlay: false,
      turfImage: "/placeholder.svg?height=120&width=120",
      socialLinks: {
        facebook: "#",
        instagram: "#",
        twitter: "#",
      },
      partOfDay: "evening",
    };
  };

  const bookingData = getBookingData();

  useEffect(() => {
    const fetchBookingDetails = async () => {
      setLoading(true);
      setError(null);

      try {
        const response = await fetch(
          `https://play-arena-app-production.up.railway.app/v1/bookings`,
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
            },
            credentials: "include",
          }
        );

        if (response.ok) {
          const data = await response.json();
          setBookingDetails(data);
        } else {
          throw new Error("Failed to fetch booking details");
        }
      } catch (error) {
        console.error("Error fetching booking details:", error);
        setError("Failed to load booking details");
      } finally {
        setLoading(false);
      }
    };

    fetchBookingDetails();
  }, []);

  const getDisplayData = () => {
    if (bookingDetails?.success && bookingDetails.data.length > 0) {
      const booking = bookingDetails.data[0]; // Show first booking for now

      return {
        bookingId: booking.id,
        turfName: booking.turf?.name || bookingData.turfName,
        address: booking.turf?.address || "Address not available",
        phone: booking.turf?.phone || "Phone not available",
        date: booking.booking_date
          ? formatDate(booking.booking_date)
          : bookingData.date,
        timeSlot:
          booking.start_time && booking.end_time
            ? `${formatTime(booking.start_time)} - ${formatTime(
                booking.end_time
              )}`
            : bookingData.timeSlot,
        duration: booking.duration_hours
          ? `${booking.duration_hours} hour${
              booking.duration_hours > 1 ? "s" : ""
            }`
          : bookingData.duration,
        totalPrice: booking.total_turf_fee || bookingData.turfFee,
        advancePaid: booking.advance_amount || bookingData.platformFee,
        remainingAmount:
          booking.remaining_amount ||
          bookingData.turfFee - bookingData.platformFee,
        status: booking.status || bookingData.bookingStatus || "pending",
        players: booking.booking_type?.players_count || bookingData.players,
        bookingType: booking.booking_type?.name || "Standard",
        userName: booking.user?.name || "User",
        userEmail: booking.user?.email || "",
        userPhone: booking.user?.phone || "",
        razorpayOrderId: booking.razorpay_order_id,
        paymentDeadline: booking.payment_deadline,
        // Keep original data for fields not in API
        rating: bookingData.rating,
        reviewCount: bookingData.reviewCount,
        turfImage: bookingData.turfImage,
        socialLinks: bookingData.socialLinks,
        connectAndPlay: bookingData.connectAndPlay,
      };
    }

    // Fallback to original booking data
    return {
      bookingId: bookingData.bookingId || "N/A",
      turfName: bookingData.turfName,
      address: "Address not available",
      phone: "Phone not available",
      date: bookingData.date,
      timeSlot: bookingData.timeSlot,
      duration: bookingData.duration,
      totalPrice: bookingData.turfFee,
      advancePaid: bookingData.platformFee,
      remainingAmount: bookingData.turfFee - bookingData.platformFee,
      status: bookingData.bookingStatus || "pending",
      players: bookingData.players,
      bookingType: "Standard",
      userName: "User",
      userEmail: "",
      userPhone: "",
      rating: bookingData.rating,
      reviewCount: bookingData.reviewCount,
      turfImage: bookingData.turfImage,
      socialLinks: bookingData.socialLinks,
      connectAndPlay: bookingData.connectAndPlay,
    };
  };

  const displayData = getDisplayData();

  const handlePayment = async () => {
    if (!termsAccepted) return;

    try {
      setLoading(true);

      // Simulate payment processing
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // Navigate to confirmation page
      router.push("/booking-confirmation");
    } catch (error) {
      console.error("Payment failed:", error);
      setError("Payment failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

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
    switch (status.toLowerCase()) {
      case "confirmed":
        return "bg-green-100 text-green-800 border-green-200";
      case "pending":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "cancelled":
        return "bg-red-100 text-red-800 border-red-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  if (loading && !bookingDetails) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto mb-4"></div>
          <h2 className="text-xl font-semibold text-gray-800">
            Loading booking details...
          </h2>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white shadow-sm px-4 py-4 flex items-center sticky top-0 z-10 border-b border-gray-100">
        <button
          onClick={() => router.back()}
          className="mr-3 p-1 hover:bg-gray-100 rounded-full transition-colors"
        >
          <ArrowLeft className="w-6 h-6 text-gray-600" />
        </button>
        <div className="flex items-center space-x-3 flex-1 justify-center mr-10">
          <div className="w-8 h-8 bg-gradient-to-r from-[#00897B] to-[#4DB6AC] rounded-full flex items-center justify-center shadow-sm">
            <span className="text-white text-sm font-bold">PA</span>
          </div>
          <h1 className="text-xl font-bold text-gray-800">Booking Summary</h1>
        </div>
      </div>

      <div className="px-4 pb-24 max-w-md mx-auto">
        {/* Error Display */}
        {error && (
          <div className="mt-4 bg-red-50 border border-red-200 rounded-xl p-4">
            <p className="text-red-700 text-sm font-medium">{error}</p>
          </div>
        )}

        <div className="mt-4 flex justify-center">
          <div
            className={`px-4 py-2 rounded-full text-sm font-semibold border ${getStatusColor(
              displayData.status
            )} flex items-center space-x-2`}
          >
            <CheckCircle className="w-4 h-4" />
            <span>
              Booking{" "}
              {displayData.status.charAt(0).toUpperCase() +
                displayData.status.slice(1)}
            </span>
          </div>
        </div>

        <div className="mt-6 bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm">
          <div className="p-5">
            <div className="flex space-x-4">
              <img
                src={displayData.turfImage || "/placeholder.svg"}
                alt={displayData.turfName}
                className="w-24 h-24 object-cover flex-shrink-0 rounded-xl"
              />
              <div className="flex-1 min-w-0">
                <h2 className="text-lg font-bold text-gray-900 mb-2 truncate">
                  {displayData.turfName}
                </h2>
                <div className="flex items-center space-x-1 mb-2">
                  {renderStars(displayData.rating)}
                  <span className="text-sm text-gray-600 ml-1">
                    {displayData.rating} ({displayData.reviewCount})
                  </span>
                </div>
                <div className="flex items-center space-x-4 mt-3">
                  <a
                    href={displayData.socialLinks.facebook}
                    className="text-blue-600 hover:text-blue-700 transition-colors"
                  >
                    <Facebook className="w-5 h-5" />
                  </a>
                  <a
                    href={displayData.socialLinks.instagram}
                    className="text-pink-500 hover:text-pink-600 transition-colors"
                  >
                    <Instagram className="w-5 h-5" />
                  </a>
                  <a
                    href={displayData.socialLinks.twitter}
                    className="text-blue-400 hover:text-blue-500 transition-colors"
                  >
                    <Twitter className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 p-5 mt-4 shadow-sm">
          <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
            <Calendar className="w-5 h-5 mr-2 text-[#00897B]" />
            Booking Details
          </h3>
          <div className="space-y-4">
            {[
              { icon: MapPin, label: "Venue", value: displayData.turfName },
              { icon: MapPin, label: "Address", value: displayData.address },
              { icon: Phone, label: "Contact", value: displayData.phone },
              { icon: Calendar, label: "Date", value: displayData.date },
              { icon: Clock, label: "Time", value: displayData.timeSlot },
              { icon: Clock, label: "Duration", value: displayData.duration },
              { icon: Users, label: "Players", value: displayData.players },
              {
                icon: Users,
                label: "Game Type",
                value: displayData.bookingType,
              },
            ].map(({ icon: Icon, label, value }, i) => (
              <div key={i} className="flex items-center justify-between py-2">
                <div className="flex items-center space-x-3">
                  <Icon className="w-4 h-4 text-gray-500" />
                  <span className="text-sm font-medium text-gray-600">
                    {label}
                  </span>
                </div>
                <span className="text-sm font-semibold text-gray-900 text-right max-w-[60%] truncate">
                  {value}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 p-5 mt-4 shadow-sm">
          <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
            <CreditCard className="w-5 h-5 mr-2 text-[#00897B]" />
            Payment Details
          </h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center py-2 border-b border-gray-100">
              <span className="text-sm font-medium text-gray-600">
                Total Turf Fee
              </span>
              <span className="text-lg font-bold text-gray-900">
                ₹{displayData.totalPrice}
              </span>
            </div>
            <div className="flex justify-between items-center py-2 border-b border-gray-100">
              <div>
                <span className="text-sm font-medium text-gray-600">
                  Advance Amount
                </span>
                <div className="text-xs text-gray-500">Pay now online</div>
              </div>
              <span className="text-lg font-bold text-[#00897B]">
                ₹{displayData.advancePaid}
              </span>
            </div>
            <div className="flex justify-between items-center py-2 border-b border-gray-100">
              <div>
                <span className="text-sm font-medium text-gray-600">
                  Remaining Amount
                </span>
                <div className="text-xs text-gray-500">Pay at venue</div>
              </div>
              <span className="text-lg font-bold text-gray-900">
                ₹{displayData.remainingAmount}
              </span>
            </div>
            <div className="bg-[#00897B]/5 rounded-xl p-4 mt-4">
              <div className="flex justify-between items-center">
                <span className="text-base font-bold text-gray-900">
                  Payable Now
                </span>
                <span className="text-2xl font-bold text-[#00897B]">
                  ₹{displayData.advancePaid}
                </span>
              </div>
            </div>
          </div>
        </div>

        {(displayData.userName !== "User" ||
          displayData.userEmail ||
          displayData.userPhone) && (
          <div className="bg-white rounded-2xl border border-gray-100 p-5 mt-4 shadow-sm">
            <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
              <Users className="w-5 h-5 mr-2 text-[#00897B]" />
              User Information
            </h3>
            <div className="space-y-3">
              {displayData.userName !== "User" && (
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium text-gray-600">
                    Name
                  </span>
                  <span className="text-sm font-semibold text-gray-900">
                    {displayData.userName}
                  </span>
                </div>
              )}
              {displayData.userEmail && (
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium text-gray-600">
                    Email
                  </span>
                  <span className="text-sm font-semibold text-gray-900">
                    {displayData.userEmail}
                  </span>
                </div>
              )}
              {displayData.userPhone && (
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium text-gray-600">
                    Phone
                  </span>
                  <span className="text-sm font-semibold text-gray-900">
                    {displayData.userPhone}
                  </span>
                </div>
              )}
            </div>
          </div>
        )}

        {displayData.razorpayOrderId && (
          <div className="bg-blue-50 rounded-2xl border border-blue-100 p-5 mt-4">
            <h3 className="text-sm font-bold text-blue-900 mb-2">
              Payment Information
            </h3>
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-xs text-blue-700">Order ID</span>
                <span className="text-xs font-mono text-blue-900">
                  {displayData.razorpayOrderId}
                </span>
              </div>
              {displayData.paymentDeadline && (
                <div className="flex justify-between items-center">
                  <span className="text-xs text-blue-700">
                    Payment Deadline
                  </span>
                  <span className="text-xs font-semibold text-blue-900">
                    {new Date(displayData.paymentDeadline).toLocaleString()}
                  </span>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Terms & Conditions */}
        <div className="bg-white rounded-2xl border border-gray-100 p-5 mt-4 shadow-sm">
          <label className="flex items-start space-x-3 cursor-pointer">
            <input
              type="checkbox"
              checked={termsAccepted}
              onChange={(e) => setTermsAccepted(e.target.checked)}
              className="mt-1 w-5 h-5 text-[#00897B] border-gray-300 rounded focus:ring-[#00897B] focus:ring-2"
            />
            <div className="flex-1 text-sm text-gray-700 leading-relaxed">
              I accept the{" "}
              <button className="text-[#00897B] underline hover:text-[#00796B] font-medium">
                terms and conditions
              </button>{" "}
              and{" "}
              <button className="text-[#00897B] underline hover:text-[#00796B] font-medium">
                cancellation policy
              </button>
            </div>
          </label>
        </div>

        {/* Connect & Play Info */}
        {displayData.connectAndPlay && (
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl border border-blue-100 p-5 mt-4">
            <div className="flex items-center space-x-2 mb-2">
              <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
              <span className="text-sm font-bold text-blue-900">
                Connect & Play Enabled
              </span>
            </div>
            <p className="text-xs text-blue-700 leading-relaxed">
              You'll be connected with other players looking for teammates. Cost
              sharing and new connections await!
            </p>
          </div>
        )}
      </div>

      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 p-4 shadow-lg">
        <div className="max-w-md mx-auto">
          <button
            onClick={handlePayment}
            disabled={!termsAccepted || loading}
            className={`w-full py-4 rounded-2xl font-bold text-lg transition-all duration-200 ${
              termsAccepted && !loading
                ? "bg-gradient-to-r from-[#00897B] to-[#4DB6AC] text-white hover:from-[#00796B] hover:to-[#26A69A] shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                : "bg-gray-200 text-gray-500 cursor-not-allowed"
            }`}
          >
            {loading ? (
              <div className="flex items-center justify-center space-x-2">
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                <span>Processing...</span>
              </div>
            ) : (
              `Pay ₹${displayData.advancePaid} & Confirm Booking`
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default BookingSummaryPage;
