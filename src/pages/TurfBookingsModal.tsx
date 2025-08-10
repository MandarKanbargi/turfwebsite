import { useState, useEffect } from "react";
import {
  X,
  Calendar,
  Clock,
  User,
  Phone,
  DollarSign,
  CheckCircle,
  AlertCircle,
  Loader2,
  MapPin,
} from "lucide-react";

interface Booking {
  id: string;
  bookingDate: string;
  startTime: number;
  endTime: number;
  startTimeFormatted: string;
  endTimeFormatted: string;
  durationMinutes: number;
  totalPrice: string;
  advancePaid: string;
  remainingAmount: string;
  paymentStatus: "pending" | "completed" | "failed";
  status: "active" | "cancelled" | "completed";
  userId: string;
  userName: string;
  userPhone: string;
  connectAndPlayEnabled: boolean;
  createdAt: string;
}

interface TurfBookingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  turfId: string;
  turfName: string;
}

const TurfBookingsModal: React.FC<TurfBookingsModalProps> = ({
  isOpen,
  onClose,
  turfId,
  turfName,
}) => {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchBookings = async () => {
    if (!turfId) return;

    setLoading(true);
    setError(null);

    try {
      const token = localStorage.getItem("token");
      const response = await fetch(
        `https://temp-backend-production-5e2e.up.railway.app/api/v1/turfs/${turfId}/bookings`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
        }
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      console.log("Fetched bookings:", data);
      setBookings(data.data.bookings || []);
    } catch (error) {
      console.error("Failed to fetch bookings:", error);
      setError("Failed to load bookings. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen && turfId) {
      fetchBookings();
    }
  }, [isOpen, turfId]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-800";
      case "cancelled":
        return "bg-red-100 text-red-800";
      case "completed":
        return "bg-blue-100 text-blue-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getPaymentStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-100 text-green-800";
      case "pending":
        return "bg-yellow-100 text-yellow-800";
      case "failed":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      weekday: "short",
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const formatDateTime = (dateString: string) => {
    return new Date(dateString).toLocaleString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-white bg-opacity-50 flex items-center justify-center z-50 p-2">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-5xl max-h-[120vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Turf Bookings</h2>
            <p className="text-gray-600 mt-1">{turfName}</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-6 h-6 text-gray-500" />
          </button>
        </div>

        {/* Content */}
        <div className="p-4 overflow-y-auto max-h-[calc(90vh-120px)]">
          {loading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="w-8 h-8 animate-spin text-gray-500 mr-3" />
              <p className="text-gray-600 text-lg">Loading bookings...</p>
            </div>
          ) : error ? (
            <div className="text-center py-12">
              <AlertCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
              <p className="text-red-600 text-lg font-semibold mb-2">Error</p>
              <p className="text-gray-600 mb-4">{error}</p>
              <button
                onClick={fetchBookings}
                className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors"
              >
                Try Again
              </button>
            </div>
          ) : bookings.length === 0 ? (
            <div className="text-center py-12">
              <Calendar className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600 text-lg font-semibold mb-2">
                No Bookings Found
              </p>
              <p className="text-gray-500">
                This turf doesn't have any bookings yet.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {bookings.map((booking) => (
                <div
                  key={booking.id}
                  className="bg-gray-50 rounded-lg p-6 border border-gray-200 hover:shadow-md transition-shadow"
                >
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                    {/* Left Side - Main Info */}
                    <div className="flex-1">
                      {" "}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-md mb-3">
                        <div className="flex items-center text-gray-700">
                          <User className="w-5 h-5 mr-2 text-gray-500" />
                          <span className="font-semibold ">
                            {booking.userName}
                          </span>
                        </div>
                        <div className="flex items-center text-gray-700">
                          <Phone className="w-4 h-4 mr-2 text-gray-500" />
                          <span className="font-semibold ">
                            {booking.userPhone}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 mb-3">
                        <div className="flex items-center text-gray-700">
                          <Calendar className="w-5 h-5 mr-2 text-gray-500" />
                          <span className="font-semibold  text-md">
                            {formatDate(booking.bookingDate)}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center text-gray-800 mb-3">
                        <Clock className="w-5 h-5 mr-2 text-gray-500" />
                        <span className="mr-2">
                          {new Date(
                            `1970-01-01T${booking.startTimeFormatted}`
                          ).toLocaleTimeString([], {
                            hour: "2-digit",
                            minute: "2-digit",
                            hour12: true,
                          })}{" "}
                          -{" "}
                          {new Date(
                            `1970-01-01T${booking.endTimeFormatted}`
                          ).toLocaleTimeString([], {
                            hour: "2-digit",
                            minute: "2-digit",
                            hour12: true,
                          })}
                        </span>

                        <span className="text-sm text-gray-700 ">
                          ({booking.durationMinutes} min)
                        </span>
                      </div>
                      <div className="mt-3 text-sm text-gray-800 ">
                        <span className="flex items-center">
                          <MapPin className="w-5 h-5 mr-2 text-gray-500" />
                          Booked on: {formatDateTime(booking.createdAt)}
                        </span>
                      </div>
                    </div>

                    {/* Right Side - Status & Payment */}
                    <div className="lg:text-right space-y-3">
                      <div className="flex lg:flex-col gap-2">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(
                            booking.status
                          )}`}
                        >
                          {booking.status.charAt(0).toUpperCase() +
                            booking.status.slice(1)}
                        </span>
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-semibold ${getPaymentStatusColor(
                            booking.paymentStatus
                          )}`}
                        >
                          Payment:{" "}
                          {booking.paymentStatus.charAt(0).toUpperCase() +
                            booking.paymentStatus.slice(1)}
                        </span>
                      </div>

                      <div className="space-y-1 text-sm">
                        <div className="flex items-center justify-between lg:justify-end gap-4">
                          <span className="text-gray-600">Total:</span>
                          <span className="font-semibold text-gray-900">
                            ₹{booking.totalPrice}
                          </span>
                        </div>
                        <div className="flex items-center justify-between lg:justify-end gap-4">
                          <span className="text-gray-600">Advance:</span>
                          <span className="font-medium text-green-600">
                            ₹{booking.advancePaid}
                          </span>
                        </div>
                        <div className="flex items-center justify-between lg:justify-end gap-4">
                          <span className="text-gray-600">Remaining:</span>
                          <span className="font-medium text-orange-600">
                            ₹{booking.remainingAmount}
                          </span>
                        </div>
                      </div>

                      {booking.connectAndPlayEnabled && (
                        <div className="flex items-center justify-end text-xs text-green-600 font-medium">
                          <CheckCircle className="w-4 h-4 mr-1" />
                          Connect & Play
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex justify-end gap-3 p-6 border-t border-gray-200">
          <button
            onClick={onClose}
            className="px-6 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors"
          >
            Close
          </button>
          {bookings.length > 0 && (
            <button
              onClick={fetchBookings}
              className="px-6 py-2 bg-[#00796B] text-white rounded-md hover:bg-[#00695C] transition-colors"
            >
              Refresh
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default TurfBookingsModal;
