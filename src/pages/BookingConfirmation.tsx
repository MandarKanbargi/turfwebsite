"use client";

import { useNavigate, useLocation, useParams } from "react-router-dom";
import { Check, Download, Home, Loader2, ArrowLeft } from "lucide-react";
import { useEffect, useState } from "react";
// Import react-pdf components
import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
  PDFDownloadLink,
  pdf,
} from "@react-pdf/renderer";

interface BookingData {
  id: string;
  userId: string;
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
  isCancellable: boolean;
  cancellationDeadline: string;
  createdAt: string;
  updatedAt: string;
  turf: {
    id: string;
    name: string;
    address: string;
    phone: string;
    latitude: string;
    longitude: string;
    amenities: string[];
    capacity: number;
  };
  paymentTransaction: any;
  cancellationInfo: any;
}

interface ApiResponse {
  success: boolean;
  data: {
    booking: BookingData;
  };
  message: string;
  timestamp: string;
}

// PDF Styles
const styles = StyleSheet.create({
  page: {
    flexDirection: "column",
    backgroundColor: "#ffffff",
    padding: 30,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 30,
    paddingBottom: 20,
    borderBottomWidth: 2,
    borderBottomColor: "#00897B",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#00897B",
  },
  subtitle: {
    fontSize: 16,
    color: "#666666",
    marginTop: 5,
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333333",
    marginBottom: 15,
    paddingBottom: 5,
    borderBottomWidth: 1,
    borderBottomColor: "#e0e0e0",
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 8,
    paddingHorizontal: 10,
  },
  rowAlternate: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 8,
    paddingHorizontal: 10,
    backgroundColor: "#f5f5f5",
  },
  label: {
    fontSize: 12,
    color: "#666666",
    fontWeight: "bold",
  },
  value: {
    fontSize: 12,
    color: "#333333",
  },
  valueHighlight: {
    fontSize: 12,
    color: "#00897B",
    fontWeight: "bold",
  },
  footer: {
    marginTop: "auto",
    paddingTop: 20,
    borderTopWidth: 1,
    borderTopColor: "#e0e0e0",
    textAlign: "center",
  },
  footerText: {
    fontSize: 10,
    color: "#999999",
  },
  status: {
    fontSize: 12,
    fontWeight: "bold",
    textTransform: "uppercase",
  },
  statusActive: {
    color: "#4CAF50",
  },
  statusCancelled: {
    color: "#f44336",
  },
  receiptBox: {
    backgroundColor: "#f8f9fa",
    padding: 15,
    borderRadius: 5,
    marginVertical: 10,
  },
  totalSection: {
    backgroundColor: "#00897B",
    padding: 15,
    marginTop: 10,
  },
  totalText: {
    color: "#ffffff",
    fontSize: 14,
    fontWeight: "bold",
  },
});

// PDF Document Component
const BookingReceiptPDF = ({ bookingData }: { bookingData: BookingData }) => (
  <Document>
    <Page size="A4" style={styles.page}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>BOOKING RECEIPT</Text>
          <Text style={styles.subtitle}>Arena Booking System</Text>
        </View>
        <View>
          <Text
            style={[
              styles.status,
              bookingData.status === "active"
                ? styles.statusActive
                : styles.statusCancelled,
            ]}
          >
            {bookingData.status.toUpperCase()}
          </Text>
        </View>
      </View>

      {/* Booking Information */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Booking Information</Text>
        <View style={styles.receiptBox}>
          <View style={styles.row}>
            <Text style={styles.label}>Booking ID:</Text>
            <Text style={styles.value}>{bookingData.id}</Text>
          </View>
          <View style={styles.rowAlternate}>
            <Text style={styles.label}>Booking Date:</Text>
            <Text style={styles.value}>{bookingData.bookingDate}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Time Slot:</Text>
            <Text style={styles.value}>
              {bookingData.startTimeFormatted} - {bookingData.endTimeFormatted}
            </Text>
          </View>
          <View style={styles.rowAlternate}>
            <Text style={styles.label}>Duration:</Text>
            <Text style={styles.value}>
              {bookingData.durationMinutes} minutes
            </Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Created At:</Text>
            <Text style={styles.value}>
              {new Date(bookingData.createdAt).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
                hour: "2-digit",
                minute: "2-digit",
              })}
            </Text>
          </View>
        </View>
      </View>

      {/* Turf Information */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Turf Details</Text>
        <View style={styles.receiptBox}>
          <View style={styles.row}>
            <Text style={styles.label}>Turf Name:</Text>
            <Text style={styles.valueHighlight}>{bookingData.turf.name}</Text>
          </View>
          <View style={styles.rowAlternate}>
            <Text style={styles.label}>Address:</Text>
            <Text style={styles.value}>{bookingData.turf.address}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Phone:</Text>
            <Text style={styles.value}>{bookingData.turf.phone}</Text>
          </View>
          <View style={styles.rowAlternate}>
            <Text style={styles.label}>Capacity:</Text>
            <Text style={styles.value}>
              {bookingData.turf.capacity} players
            </Text>
          </View>
          {bookingData.turf.amenities.length > 0 && (
            <View style={styles.row}>
              <Text style={styles.label}>Amenities:</Text>
              <Text style={styles.value}>
                {bookingData.turf.amenities.join(", ")}
              </Text>
            </View>
          )}
        </View>
      </View>

      {/* Payment Information */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Payment Details</Text>
        <View style={styles.receiptBox}>
          <View style={styles.row}>
            <Text style={styles.label}>Total Amount:</Text>
            <Text style={styles.value}>₹{bookingData.totalPrice}</Text>
          </View>
          <View style={styles.rowAlternate}>
            <Text style={styles.label}>Advance Paid:</Text>
            <Text
              style={[styles.value, { color: "#4CAF50", fontWeight: "bold" }]}
            >
              ₹{bookingData.advancePaid}
            </Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Remaining Amount:</Text>
            <Text
              style={[styles.value, { color: "#FF9800", fontWeight: "bold" }]}
            >
              ₹{bookingData.remainingAmount}
            </Text>
          </View>
        </View>

        <View style={styles.totalSection}>
          <View style={styles.row}>
            <Text style={styles.totalText}>TOTAL PAID:</Text>
            <Text style={styles.totalText}>₹{bookingData.advancePaid}</Text>
          </View>
        </View>
      </View>

      {/* Additional Information */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Additional Information</Text>
        <View style={styles.receiptBox}>
          <View style={styles.row}>
            <Text style={styles.label}>Connect & Play:</Text>
            <Text style={styles.value}>
              {bookingData.connectAndPlayEnabled ? "Enabled" : "Disabled"}
            </Text>
          </View>
          <View style={styles.rowAlternate}>
            <Text style={styles.label}>Cancellable:</Text>
            <Text style={styles.value}>
              {bookingData.isCancellable ? "Yes" : "No"}
            </Text>
          </View>
          {bookingData.isCancellable && (
            <View style={styles.row}>
              <Text style={styles.label}>Cancellation Deadline:</Text>
              <Text style={styles.value}>
                {new Date(bookingData.cancellationDeadline).toLocaleDateString(
                  "en-US",
                  {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                  }
                )}
              </Text>
            </View>
          )}
        </View>
      </View>

      {/* Footer */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>
          Thank you for choosing our turf booking service!
        </Text>
        <Text style={styles.footerText}>
          For any queries, please contact us at support@arenabooking.com
        </Text>
        <Text style={[styles.footerText, { marginTop: 10 }]}>
          Generated on:{" "}
          {new Date().toLocaleDateString("en-US", {
            year: "numeric",
            month: "long",
            day: "numeric",
            hour: "2-digit",
            minute: "2-digit",
          })}
        </Text>
      </View>
    </Page>
  </Document>
);

const BookingConfirmed = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { bookingId } = useParams<{ bookingId: string }>();
  const [bookingData, setBookingData] = useState<BookingData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Function to fetch booking data from API
  const fetchBookingData = async (id: string) => {
    try {
      setLoading(true);
      setError(null);

      const response = await fetch(
        `https://temp-backend-production-5e2e.up.railway.app/api/v1/bookings/${id}`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result: ApiResponse = await response.json();

      if (result.success && result.data && result.data.booking) {
        setBookingData(result.data.booking);
      } else {
        throw new Error(result.message || "Failed to fetch booking data");
      }
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to fetch booking data"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let targetBookingId: string | null = null;

    // Priority 1: bookingId from URL params
    if (bookingId) {
      targetBookingId = bookingId;
    }
    // Priority 2: bookingId from navigation state
    else if (location.state?.booking?.bookingId) {
      targetBookingId = location.state.booking.bookingId;
    }
    // Priority 2b: Check if booking ID is directly in state (but not "N/A")
    else if (location.state?.bookingId && location.state.bookingId !== "N/A") {
      targetBookingId = location.state.bookingId;
    }
    // Priority 3: bookingId from URL search params
    else {
      const urlParams = new URLSearchParams(location.search);
      const paramBookingId = urlParams.get("bookingId") || urlParams.get("id");
      if (paramBookingId) {
        targetBookingId = paramBookingId;
      }
    }

    if (targetBookingId) {
      fetchBookingData(targetBookingId);
    } else {
      // Check if we have location state with booking data but invalid ID
      if (location.state && location.state.bookingId === "N/A") {
        // Create booking data from location state as fallback
        const fallbackBookingData: BookingData = {
          id: "Booking-id",
          userId: "temp-user-id",
          bookingDate: location.state.date || "Unknown Date",
          startTime: 0,
          endTime: 0,
          startTimeFormatted:
            location.state.timeSlot?.split(" - ")[0] || "Unknown",
          endTimeFormatted:
            location.state.timeSlot?.split(" - ")[1] || "Unknown",
          durationMinutes:
            parseInt(location.state.duration?.replace(/\D/g, "") || "60") * 60,
          totalPrice:
            location.state.totalPrice?.toString() ||
            location.state.paymentAmount?.toString() ||
            "0",
          advancePaid:
            location.state.advancePaid?.toString() ||
            location.state.paymentAmount?.toString() ||
            "0",
          remainingAmount: location.state.remainingAmount?.toString() || "0",
          status: location.state.status || "active",
          connectAndPlayEnabled: location.state.connectAndPlay || false,
          isCancellable: false,
          cancellationDeadline: new Date().toISOString(),
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          turf: {
            id: "temp-turf-id",
            name: location.state.turfName || "Unknown Turf",
            address: location.state.address || "Unknown Address",
            phone: location.state.phone || "Unknown Phone",
            latitude: "0",
            longitude: "0",
            amenities: [],
            capacity: location.state.players || 0,
          },
          paymentTransaction: null,
          cancellationInfo: null,
        };
        setBookingData(fallbackBookingData);
        setLoading(false);
        return;
      }

      // Fallback: try to get from localStorage as last resort
      const savedBookings = JSON.parse(
        localStorage.getItem("userBookings") || "[]"
      );
      if (savedBookings.length > 0) {
        setBookingData(savedBookings[0]);
        setLoading(false);
      } else {
        setError(
          "No valid booking ID provided. Please access this page through a valid booking link."
        );
        setLoading(false);
      }
    }
  }, [bookingId, location.state, location.search]);

  // Enhanced handleGetReceipt function with PDF generation
  const handleGetReceipt = async () => {
    if (!bookingData) {
      console.error("No booking data available for PDF generation");
      return;
    }

    try {
      console.log(`📄 Generating PDF receipt for booking ${bookingData.id}`);

      // Generate PDF blob
      const pdfBlob = await pdf(
        <BookingReceiptPDF bookingData={bookingData} />
      ).toBlob();

      // Create download link
      const url = URL.createObjectURL(pdfBlob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `booking-receipt-${bookingData.id}.pdf`;

      // Trigger download
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      // Clean up
      URL.revokeObjectURL(url);

      console.log("✅ PDF receipt downloaded successfully");
    } catch (error) {
      console.error("❌ Error generating PDF:", error);
      alert("Error generating PDF receipt. Please try again.");
    }
  };

  const handleBackToHome = () => {
    navigate("/");
  };

  const handleViewBookings = () => {
    navigate("/my-bookings");
  };

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 flex flex-col">
        <div className="bg-white shadow-sm px-4 py-4 flex items-center justify-center">
          <span className="text-xl font-bold text-gray-800">
            Booking-Confirmed
          </span>
        </div>
        <div className="flex-1 flex flex-col items-center justify-center px-4 py-2">
          <Loader2 className="w-12 h-12 text-[#00897B] animate-spin mb-4" />
          <p className="text-gray-600 text-lg">Loading booking details...</p>
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 flex flex-col">
        <div className="bg-white shadow-sm px-4 py-4 flex items-center justify-center">
          <span className="text-xl font-bold text-gray-800">
            Booking-Confirmed
          </span>
        </div>
        <div className="flex-1 flex flex-col items-center justify-center px-4 py-2">
          <div className="text-center mb-8">
            <div className="w-28 h-28 bg-red-100 rounded-full flex items-center justify-center shadow-lg mb-6">
              <span className="text-red-500 text-4xl">!</span>
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-4">
              Error Loading Booking
            </h1>
            <p className="text-gray-600 text-lg mb-6">{error}</p>
            <button
              onClick={handleBackToHome}
              className="px-6 py-3 bg-[#00897B] text-white font-semibold rounded-xl hover:bg-[#00796B] transition-all duration-200"
            >
              Back to Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Success state (existing UI)
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 flex flex-col">
      {/* Header */}
      <div className="bg-white shadow-sm px-4 py-4 flex items-center justify-center">
        <button onClick={() => navigate(-1)} className="bg-white">
          <ArrowLeft className="w-6 h-6 text-gray-600" />
        </button>
        <div className="flex items-center space-x-2 flex-1 justify-center">
          <div className="flex items-center space-x-2">
            <span className="text-xl font-bold text-gray-800">
              Booking-Confirmed
            </span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col items-center justify-center px-3 py-14 ">
        {/* Celebration Section */}
        <div className="relative mb-15">
          {/* Enhanced Confetti Elements */}
          <div className="absolute -top-6 -left-6 w-4 h-4 bg-yellow-400 rounded-full animate-bounce opacity-80"></div>
          <div className="absolute -top-8 left-16 w-3 h-3 bg-pink-400 rounded-full animate-pulse opacity-70"></div>
          <div className="absolute -top-4 -right-8 w-3 h-3 bg-blue-400 rounded-full animate-bounce delay-100 opacity-80"></div>
          <div className="absolute top-12 -left-10 w-2 h-2 bg-purple-400 rounded-full animate-pulse delay-200 opacity-60"></div>
          <div className="absolute top-5 right-12 w-4 h-4 bg-green-400 rounded-full animate-bounce delay-300 opacity-75"></div>
          <div className="absolute -bottom-4 -left-4 w-3 h-3 bg-red-400 rounded-full animate-pulse delay-150 opacity-70"></div>
          <div className="absolute -bottom-6 right-6 w-2 h-2 bg-indigo-400 rounded-full animate-bounce delay-75 opacity-80"></div>
          <div className="absolute bottom-10 -right-9 w-4 h-4 bg-orange-400 rounded-full animate-pulse delay-300 opacity-65"></div>

          {/* Additional confetti for more celebration */}
          <div className="absolute -top-3 left-8 w-2 h-2 bg-cyan-400 rounded-full animate-bounce delay-500 opacity-60"></div>
          <div className="absolute top-4 -right-4 w-2 h-2 bg-lime-400 rounded-full animate-pulse delay-400 opacity-70"></div>

          {/* Main Checkmark Circle with enhanced shadow */}
          <div className="w-28 h-28 bg-[#00897B] rounded-full flex items-center justify-center shadow-2xl shadow-green-200">
            <Check className="w-14 h-14 text-white stroke-[4]" />
          </div>
        </div>

        {/* Text Content */}
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-5">
            Your Booking is Confirmed!
          </h1>
          <p className="text-gray-600 text-lg md:text-xl">
            We've reserved your slot. See you at the turf!
          </p>

          {/* Booking Summary Card - Show if data is available */}
          {bookingData && (
            <div className="mt-6 bg-white rounded-lg shadow-lg p-2 w-full ">
              <h3 className="text-lg font-semibold  text-left text-gray-800 mb-4">
                <u>Booking Details:</u>
              </h3>
              <div className="space-y-2 text-left">
                <div className="flex justify-between">
                  <span className="text-gray-600">Turf:</span>
                  <span className="font-medium">{bookingData.turf.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 ">Address:</span>
                  <span className="font-medium">
                    {bookingData.turf.address}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Date:</span>
                  <span className="font-medium">{bookingData.bookingDate}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Time:</span>
                  <span className="font-medium">
                    {bookingData.startTimeFormatted} -{" "}
                    {bookingData.endTimeFormatted}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Duration:</span>
                  <span className="font-medium">
                    {bookingData.durationMinutes} mins
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Capacity:</span>
                  <span className="font-medium">
                    {bookingData.turf.capacity} players
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Amount:</span>
                  <span className="font-medium">₹{bookingData.totalPrice}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Advance Paid:</span>
                  <span className="font-medium text-green-600">
                    ₹{bookingData.advancePaid}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Remaining:</span>
                  <span className="font-medium text-orange-600">
                    ₹{bookingData.remainingAmount}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Status:</span>
                  <span
                    className={`font-medium capitalize ${
                      bookingData.status === "active"
                        ? "text-green-600"
                        : bookingData.status === "cancelled"
                        ? "text-red-600"
                        : "text-gray-600"
                    }`}
                  >
                    {bookingData.status}
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-2 grid grid-cols-2 max-w-xl ">
          <button
            onClick={handleGetReceipt}
            className="flex-1 flex items-center justify-center space-x-1 px-2 py-2 border-2 border-[#00897B] text-[#00897B] font-semibold rounded-xl hover:bg-[#00897B] hover:text-white transition-all duration-200 transform hover:scale-105"
          >
            <Download className="w-5 h-5" />
            <span>Get Receipt</span>
          </button>

          <button
            onClick={handleBackToHome}
            className="flex-1 flex items-center justify-center space-x-1 px-2 py-3 bg-[#00897B] text-white font-semibold rounded-xl hover:bg-[#00796B] transition-all duration-200 transform hover:scale-105"
          >
            <Home className="w-5 h-5" />
            <span>Back to Home</span>
          </button>
        </div>

        {/* Secondary Action */}
        <button
          onClick={handleViewBookings}
          className="mt-6 text-[#00897B] font-medium hover:text-[#00796B] transition-colors duration-200"
        >
          View My Bookings
        </button>

        {/* Additional Spacing */}
        <div className="mt-12"></div>
      </div>
    </div>
  );
};

export default BookingConfirmed;
