"use client";

import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { ArrowLeft, Star, Facebook, Instagram, Twitter } from "lucide-react";

// Interface for the booking API response
interface BookingApiResponse {
  success: boolean;
  data: {
    booking: {
      id: string;
      userId: string;
      turfId: string;
      pricingShiftId: string;
      bookingDate: string;
      startTime: number;
      endTime: number;
      startTimeFormatted: string;
      endTimeFormatted: string;
      durationMinutes: number;
      totalPrice: string;
      advancePaid: string;
      remainingAmount: string;
      status: string;
      connectAndPlayEnabled: boolean;
      createdAt: string;
      turf: {
        name: string;
        address: string;
        phone: string;
      };
    };
    paymentDetails: {
      amountToPay: string;
      paymentMethod: string;
      nextStep: string;
    };
  };
  message: string;
  timestamp: string;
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

// Utility function to convert minutes to time format
const minutesToTimeFormat = (minutes: number): string => {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  const period = hours >= 12 ? "PM" : "AM";
  const displayHours = hours === 0 ? 12 : hours > 12 ? hours - 12 : hours;
  return `${displayHours.toString().padStart(2, "0")}:${mins
    .toString()
    .padStart(2, "0")} ${period}`;
};

// Utility function to format date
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
  const navigate = useNavigate();
  const location = useLocation();
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [bookingDetails, setBookingDetails] =
    useState<BookingApiResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Get booking data from navigation state
  const getBookingData = (): BookingData => {
    if (location.state) return location.state;

    // Fallback data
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
      turfImage: "/1.jpg",
      socialLinks: {
        facebook: "#",
        instagram: "#",
        twitter: "#",
      },
      partOfDay: "evening",
    };
  };

  const bookingData = getBookingData();

  // Fetch booking details and turf details
  useEffect(() => {
    const fetchBookingAndTurfDetails = async () => {
      setLoading(true);
      setError(null);

      try {
        let bookingDetailsData = null;

        // Fetch booking details if bookingId is available
        if (bookingData.bookingId) {
          const bookingResponse = await fetch(
            `https://temp-backend-production-5e2e.up.railway.app/api/v1/bookings/${bookingData.bookingId}`,
            {
              method: "GET",
              headers: {
                "Content-Type": "application/json",
              },
              credentials: "include",
            }
          );

          if (bookingResponse.ok) {
            bookingDetailsData = await bookingResponse.json();
          }
        }

        // Always fetch turf details to get address and other info
        const turfResponse = await fetch(
          `https://temp-backend-production-5e2e.up.railway.app/api/v1/turfs/${bookingData.turfId}`,
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
            },
            credentials: "include",
          }
        );

        if (turfResponse.ok) {
          const turfData = await turfResponse.json();

          // Combine booking details with turf details
          if (bookingDetailsData) {
            bookingDetailsData.data.booking.turf = {
              ...bookingDetailsData.data.booking.turf,
              address: turfData.data.address,
              phone:
                turfData.data.phone ||
                bookingDetailsData.data.booking.turf.phone,
            };
          } else {
            // Create a mock booking response structure with turf details
            bookingDetailsData = {
              success: true,
              data: {
                booking: {
                  id: bookingData.bookingId || "N/A",
                  turf: {
                    name: bookingData.turfName,
                    address: turfData.data.address,
                    phone: turfData.data.phone || "N/A",
                  },
                },
              },
            };
          }
        }

        setBookingDetails(bookingDetailsData);
      } catch (error) {
        console.error("Error fetching details:", error);
        setError("Failed to load booking details");
      } finally {
        setLoading(false);
      }
    };

    fetchBookingAndTurfDetails();
  }, [bookingData.bookingId, bookingData.turfId]);

  // Get display data (either from API or fallback to passed data)
  const getDisplayData = () => {
    if (bookingDetails?.success) {
      const booking = bookingDetails.data.booking;

      // Handle cases where booking might not have all the time data
      let timeSlot = bookingData.timeSlot;
      let duration = bookingData.duration;

      if (booking.startTime !== undefined && booking.endTime !== undefined) {
        const startTime = minutesToTimeFormat(booking.startTime);
        const endTime = minutesToTimeFormat(booking.endTime);
        timeSlot = `${startTime} - ${endTime}`;

        if (booking.durationMinutes) {
          duration = `${booking.durationMinutes} minutes`;
        }
      }

      return {
        bookingId: booking.id,
        turfName: booking.turf?.name || bookingData.turfName,
        address: booking.turf?.address || "Address not available",
        phone: booking.turf?.phone || "Phone not available",
        date: booking.bookingDate
          ? formatDate(booking.bookingDate)
          : bookingData.date,
        timeSlot: timeSlot,
        duration: duration,
        totalPrice: booking.totalPrice
          ? parseFloat(booking.totalPrice)
          : bookingData.turfFee,
        advancePaid: booking.advancePaid
          ? parseFloat(booking.advancePaid)
          : bookingData.platformFee,
        remainingAmount: booking.remainingAmount
          ? parseFloat(booking.remainingAmount)
          : bookingData.turfFee - bookingData.platformFee,
        status: booking.status || bookingData.bookingStatus || "active",
        connectAndPlay:
          booking.connectAndPlayEnabled !== undefined
            ? booking.connectAndPlayEnabled
            : bookingData.connectAndPlay,
        paymentDetails: bookingDetails.data.paymentDetails || {
          amountToPay: bookingData.payableNow.toString(),
          paymentMethod: "razorpay",
          nextStep: "payment",
        },
        // Keep original data for fields not in API
        players: bookingData.players,
        rating: bookingData.rating,
        reviewCount: bookingData.reviewCount,
        turfImage: bookingData.turfImage,
        socialLinks: bookingData.socialLinks,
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
      status: bookingData.bookingStatus || "active",
      connectAndPlay: bookingData.connectAndPlay,
      paymentDetails: {
        amountToPay: bookingData.payableNow.toString(),
        paymentMethod: "razorpay",
        nextStep: "payment",
      },
      players: bookingData.players,
      rating: bookingData.rating,
      reviewCount: bookingData.reviewCount,
      turfImage: bookingData.turfImage,
      socialLinks: bookingData.socialLinks,
    };
  };

  const displayData = getDisplayData();

  const handlePayment = async () => {
    if (!termsAccepted) return;

    // If we have payment details from API, handle payment accordingly
    if (displayData.paymentDetails?.nextStep === "payment") {
      try {
        // Here you would integrate with the actual payment gateway (Razorpay)
        // For now, we'll simulate payment success
        console.log("Processing payment:", {
          amount: displayData.paymentDetails.amountToPay,
          method: displayData.paymentDetails.paymentMethod,
          bookingId: displayData.bookingId,
        });

        // Simulate payment processing
        setLoading(true);
        await new Promise((resolve) => setTimeout(resolve, 1000));

        // Navigate to confirmation page with booking details
        navigate("/booking-confirmation", {
          state: {
            ...displayData,
            paymentStatus: "success",
            paymentAmount: displayData.paymentDetails.amountToPay,
          },
        });
      } catch (error) {
        console.error("Payment failed:", error);
        setError("Payment failed. Please try again.");
      } finally {
        setLoading(false);
      }
    } else {
      navigate("/booking-confirmation", { state: displayData });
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
      {/* Navbar */}
      <div className="bg-white shadow-sm px-4 py-3 flex items-center sticky top-0 z-10">
        <button onClick={() => navigate(-1)} className="mr-3">
          <ArrowLeft className="w-6 h-6 text-gray-600" />
        </button>
        <div className="flex items-center space-x-2 flex-1 justify-center mr-9">
          <div className="w-6 h-6 bg-[#00897B] rounded-full flex items-center justify-center">
            <span className="text-white text-xs font-bold">PA</span>
          </div>
          <h1 className="text-lg font-bold text-gray-800">PLAY ARENA</h1>
        </div>
      </div>

      <div className="px-3 pb-24">
        {/* Error Display */}
        {error && (
          <div className="mt-3 bg-red-50 border border-red-200 rounded-lg p-4">
            <p className="text-red-700 text-sm">{error}</p>
          </div>
        )}

        {/* Booking Status Badge */}
        {/* {displayData.status && (
          <div className="mt-3 flex justify-center">
            <span
              className={`px-3 py-1 rounded-full text-xs font-medium ${
                displayData.status === "active"
                  ? "bg-green-100 text-green-800"
                  : displayData.status === "confirmed"
                  ? "bg-blue-100 text-blue-800"
                  : "bg-gray-100 text-gray-800"
              }`}
            >
              Booking{" "}
              {displayData.status.charAt(0).toUpperCase() +
                displayData.status.slice(1)}
            </span>
          </div>
        )} */}

        {/* Turf Card */}
        <div className="mt-3 bg-white rounded-lg border border-gray-200 overflow-hidden">
          <div className="flex p-3">
            <img
              src={displayData.turfImage}
              alt={displayData.turfName}
              className="w-28 h-26 object-cover flex-shrink-0 rounded-lg"
            />
            <div className="flex-1 ml-3">
              <h2 className="text-lg font-semibold text-gray-800 mb-2">
                {displayData.turfName}
              </h2>
              <div className="flex items-center space-x-1 mb-2">
                {renderStars(displayData.rating)}
              </div>
              <div className="text-sm text-gray-600 mb-2">
                {displayData.rating} · {displayData.reviewCount} reviews
              </div>
              <div className="flex items-center space-x-3">
                <a
                  href={displayData.socialLinks.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Facebook className="w-4 h-4 text-blue-600" />
                </a>
                <a
                  href={displayData.socialLinks.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Instagram className="w-4 h-4 text-pink-500" />
                </a>
                <a
                  href={displayData.socialLinks.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Twitter className="w-4 h-4 text-blue-400" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Booking Summary */}
        <div className="bg-white rounded-lg border border-gray-200 p-4 pt-3 mb-2 mt-2">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">
            Booking Summary:
          </h3>
          <div className="space-y-3">
            {[
              ["Turf Name", displayData.turfName],
              ["Address", displayData.address],
              ["Phone", displayData.phone],
              ["Date", displayData.date],
              ["Time Slot", displayData.timeSlot],
              ["Duration", displayData.duration],
              ["Number of Players", displayData.players],
              [
                "Status",
                displayData.status.charAt(0).toUpperCase() +
                  displayData.status.slice(1),
              ],
            ].map(([label, value], i) => (
              <div
                key={i}
                className="flex justify-between items-center py-2 border-b border-gray-200 last:border-b-0"
              >
                <span className="text-sm text-gray-600">{label}</span>
                <span className="text-sm font-medium text-gray-800">
                  {value}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Price Breakdown */}
        <div className="bg-white rounded-lg border border-gray-200 p-4 mb-3">
          <h3 className="text-lg font-semibold text-gray-800 mb-2">
            Price Breakdown:
          </h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center py-2">
              <span className="text-sm text-gray-600">Total Turf Fee</span>
              <div className="text-right">
                <div className="text-sm font-bold text-gray-800">
                  ₹{displayData.totalPrice}
                </div>
              </div>
            </div>
            <div className="flex justify-between items-center py-2">
              <span className="text-sm text-gray-600">Advance Paid</span>
              <div className="text-right">
                <div className="text-sm font-bold text-gray-800">
                  ₹{displayData.advancePaid}
                </div>
                <div className="text-xs text-gray-500">(Pay now online)</div>
              </div>
            </div>
            <div className="flex justify-between items-center py-2 border-b border-gray-200">
              <span className="text-sm text-gray-600">Remaining Amount</span>
              <div className="text-right">
                <div className="text-sm font-bold text-gray-800">
                  ₹{displayData.remainingAmount}
                </div>
                <div className="text-xs text-gray-500">(Pay at venue)</div>
              </div>
            </div>
            <div className="flex justify-between items-center py-2">
              <span className="text-base font-semibold text-gray-800">
                Payable Now
              </span>
              <span className="text-base font-bold text-[#00897B]">
                ₹
                {displayData.paymentDetails?.amountToPay ||
                  displayData.advancePaid}
              </span>
            </div>
          </div>
        </div>

        {/* Payment Method */}
        {/* {displayData.paymentDetails?.paymentMethod && (
          <div className="bg-white rounded-lg border border-gray-200 p-4 mb-3">
            <h3 className="text-lg font-semibold text-gray-800 mb-2">
              Payment Method:
            </h3>
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                <span className="text-blue-600 text-xs font-bold">RP</span>
              </div>
              <span className="text-sm font-medium text-gray-800 capitalize">
                {displayData.paymentDetails.paymentMethod}
              </span>
            </div>
          </div>
        )} */}

        {/* Terms & Conditions */}
        <div className="bg-white rounded-lg border border-gray-200 p-4 mb-2">
          <label className="flex items-start space-x-3 cursor-pointer">
            <input
              type="checkbox"
              checked={termsAccepted}
              onChange={(e) => setTermsAccepted(e.target.checked)}
              className="mt-1 w-4 h-4 text-[#00897B] border-gray-300 rounded focus:ring-[#00897B] focus:ring-2"
            />
            <div className="flex-1 text-sm text-gray-700">
              I accept the{" "}
              <button className="text-[#00897B] underline hover:text-[#00796B]">
                terms and conditions
              </button>{" "}
              and{" "}
              <button className="text-[#00897B] underline hover:text-[#00796B]">
                cancellation policy
              </button>
            </div>
          </label>
        </div>

        {/* Connect & Play Info */}
        {displayData.connectAndPlay && (
          <div className="bg-blue-50 rounded-lg border border-blue-200 p-4 mb-6">
            <div className="flex items-center space-x-2 mb-2">
              <div className="w-2 h-2 bg-blue-500 rounded-full" />
              <span className="text-sm font-medium text-blue-800">
                Connect & Play Enabled
              </span>
            </div>
            <p className="text-xs text-blue-700">
              You'll be connected with other players looking for teammates. Cost
              sharing and new connections await!
            </p>
          </div>
        )}
      </div>

      {/* CTA Button */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4">
        <button
          onClick={handlePayment}
          disabled={!termsAccepted || loading}
          className={`w-full py-4 rounded-lg font-semibold text-lg transition-colors ${
            termsAccepted && !loading
              ? "bg-[#00897B] text-white hover:bg-[#00796B]"
              : "bg-gray-300 text-gray-500 cursor-not-allowed"
          }`}
        >
          {loading ? (
            <div className="flex items-center justify-center space-x-2">
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
              <span>Processing...</span>
            </div>
          ) : (
            `Pay ₹${
              displayData.paymentDetails?.amountToPay || displayData.advancePaid
            } & Confirm Booking`
          )}
        </button>
      </div>
    </div>
  );
};

export default BookingSummaryPage;
