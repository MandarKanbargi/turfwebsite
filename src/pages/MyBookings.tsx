"use client";
import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { ArrowLeft, Home, Calendar, Users, User, Loader2 } from "lucide-react";

interface Booking {
  id: string;
  turfId: string;
  turfName: string;
  turfAddress: string;
  bookingDate: string;
  startTime: number;
  endTime: number;
  startTimeFormatted: string;
  endTimeFormatted: string;
  durationMinutes: number;
  status: "active" | "completed" | "cancelled";
  paymentStatus: string;
  totalPrice: string;
  advancePaid: string;
  remainingAmount: string;
  isCancellable: boolean;
  connectAndPlayEnabled: boolean;
  turfImage: string;
  cancellationDeadline: string;
  createdAt: string;
}

interface ApiResponse {
  success: boolean;
  data: {
    bookings: Booking[];
    pagination: {
      page: number;
      limit: number;
      total: string;
      pages: number;
      hasNext: boolean;
      hasPrev: boolean;
    };
    summary: {
      totalBookings: string;
      activeBookings: string;
      completedBookings: string;
      cancelledBookings: string;
      totalSpent: string;
    };
  };
  message: string;
  timestamp: string;
}

const MyBookings = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [activeTab, setActiveTab] = useState<"active" | "completed">("active");
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
    pages: 1,
    hasNext: false,
    hasPrev: false,
  });
  const [summary, setSummary] = useState({
    totalBookings: "0",
    activeBookings: "0",
    completedBookings: "0",
    cancelledBookings: "0",
    totalSpent: "0",
  });
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);

  const fetchBookings = async (status: "active" | "completed", page = 1) => {
    try {
      setLoading(true);
      setError(null);

      const response = await fetch(
        `https://temp-backend-production-5e2e.up.railway.app/api/v1/bookings/my-bookings?status=${status}&page=${page}&limit=10`,
        {
          method: "GET",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data: ApiResponse = await response.json();
      console.log(data);

      if (data.success) {
        setBookings(data.data.bookings);
        setPagination({
          ...data.data.pagination,
          total: Number(data.data.pagination.total),
        });

        setSummary(data.data.summary);
      } else {
        throw new Error(data.message || "Failed to fetch bookings");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
      console.error("Error fetching bookings:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings(activeTab, 1);

    // Check if we're coming from a successful payment
    if (location.state?.showSuccessMessage) {
      setShowSuccessMessage(true);
      setTimeout(() => setShowSuccessMessage(false), 3000);
    }
  }, [activeTab, location.state]);

  const handleTabChange = (tab: "active" | "completed") => {
    setActiveTab(tab);
    setPagination((prev) => ({ ...prev, page: 1 }));
  };

  const handleLoadMore = () => {
    if (pagination.hasNext) {
      fetchBookings(activeTab, pagination.page + 1);
    }
  };

  const handleViewDetails = (booking: Booking) => {
    navigate(`/booking-details/${booking.id}`, { state: booking });
  };

  // const getSportIcon = (sport: string) => {
  //   switch (sport.toLowerCase()) {
  //     case "football":
  //       return "⚽";
  //     case "cricket":
  //       return "🏏";
  //     case "basketball":
  //       return "🏀";
  //     case "badminton":
  //       return "🏸";
  //     case "tennis":
  //       return "🎾";
  //     default:
  //       return "🏃";
  //   }
  // };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const day = date.getDate();
    const suffix =
      day === 1 || day === 21 || day === 31
        ? "st"
        : day === 2 || day === 22
        ? "nd"
        : day === 3 || day === 23
        ? "rd"
        : "th";

    const options: Intl.DateTimeFormatOptions = {
      weekday: "long",
      month: "long",
      year: "numeric",
    };

    const formattedDate = date.toLocaleDateString("en-US", options);
    const parts = formattedDate.split(" ");
    return `${parts[0]}, ${day}${suffix} ${parts[1]} ${parts[2]}`;
  };

  const formatTimeSlot = (startFormatted: string, endFormatted: string) => {
    return `${startFormatted}AM - ${endFormatted}PM`;
  };

  if (loading && bookings.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="flex flex-col items-center">
          <Loader2 className="w-8 h-8 animate-spin text-[#00897B] mb-2" />
          <p className="text-gray-600">Loading bookings...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 w-full">
      {/* Header */}
      <div className="bg-white shadow-sm px-4 py-3 flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center">
          <button onClick={() => navigate(-1)} className="mr-3">
            <ArrowLeft className="w-6 h-6 text-gray-600" />
          </button>
          <div className="flex items-center space-x-2">
            <span className="text-lg font-semibold text-gray-800">
              My Bookings
            </span>
          </div>
        </div>
      </div>

      {/* Success Message */}
      {showSuccessMessage && (
        <div className="mx-4 mt-4 p-3 bg-green-100 border border-green-400 text-green-700 rounded-lg">
          <p className="text-sm font-medium">
            ✅ Booking confirmed successfully!
          </p>
        </div>
      )}

      {/* Error Message */}
      {error && (
        <div className="mx-4 mt-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded-lg">
          <p className="text-sm font-medium">❌ {error}</p>
          <button
            onClick={() => fetchBookings(activeTab, pagination.page)}
            className="text-sm underline mt-1"
          >
            Try again
          </button>
        </div>
      )}

      {/* Summary Stats */}
      <div className="px-4 py-2">
        <div className="flex justify-between text-sm text-gray-600">
          <span>Total: {summary.totalBookings}</span>
          <span>Active: {summary.activeBookings}</span>
          <span>Completed: {summary.completedBookings}</span>
        </div>
      </div>

      {/* Tabs */}
      <div className="py-1 ">
        <div className="flex space-x-1 bg-gray-200 rounded-lg p-1">
          {(["active", "completed"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => handleTabChange(tab)}
              className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
                activeTab === tab
                  ? "bg-white text-gray-900 shadow-sm"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Bookings List */}
      <div className="pb-20">
        {bookings.length === 0 && !loading ? (
          <div className="text-center py-12 mx-4">
            <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
              <Calendar className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              No {activeTab} bookings
            </h3>
            <p className="text-gray-500 text-sm">
              {activeTab === "active"
                ? "You don't have any active bookings yet."
                : `No ${activeTab} bookings found.`}
            </p>
          </div>
        ) : (
          <div>
            {bookings.map((booking) => (
              <div
                key={booking.id}
                className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden mx-1 mb-4"
              >
                {/* Main booking card content */}
                <div className="p-2">
                  {/* Header with turf image and details */}
                  <div className="flex items-start mb-2">
                    <img
                      src={booking.turfImage || "/placeholder.svg"}
                      alt={booking.turfName}
                      className="w-16 h-16 rounded-lg object-cover flex-shrink-0 mx-4"
                    />
                    <div className="ml-3 flex-1">
                      <h3 className="font-semibold text-gray-900 text-lg mb-1">
                        {booking.turfName}
                      </h3>
                      <p className="text-gray-600 text-sm">
                        {formatDate(booking.bookingDate)} Timing -{" "}
                        {formatTimeSlot(
                          booking.startTimeFormatted,
                          booking.endTimeFormatted
                        )}
                      </p>
                    </div>
                  </div>
                  <hr className="text-gray-300" />

                  {/* Sport, Booking ID, and Players info */}
                  <div className="flex items-center px-3 space-x-12 mb-3 mt-3 ">
                    {/* Booking ID */}
                    <div className="flex items-center space-x-1">
                      <div className="w-5 h-5 flex items-center justify-center">
                        <span className="text-sm">🆔</span>
                      </div>
                      <span className="text-sm text-gray-700 font-medium">
                        {booking.id
                          .replace(/-/g, "")
                          .substring(0, 12)
                          .toUpperCase()}
                      </span>
                    </div>

                    {/* Players */}
                    <div className="flex items-center space-x-1">
                      <Users className="w-4 h-4 text-gray-600" />
                      <span className="text-sm text-gray-700 font-medium">
                        8 players
                      </span>
                    </div>
                  </div>

                  {/* Action buttons */}
                  <div className="flex space-x-3">
                    <button
                      onClick={() => handleViewDetails(booking)}
                      className="flex-1 py-3 px-4 bg-[#00897B] text-white text-sm font-semibold rounded-lg hover:bg-[#00796B] transition-colors"
                    >
                      View Details
                    </button>
                  </div>
                </div>
              </div>
            ))}

            {/* Load More Button */}
            {pagination.hasNext && (
              <div className="text-center py-4">
                <button
                  onClick={handleLoadMore}
                  disabled={loading}
                  className="px-6 py-2 bg-[#00897B] text-white rounded-lg hover:bg-[#00796B] transition-colors disabled:opacity-50"
                >
                  {loading ? (
                    <div className="flex items-center">
                      <Loader2 className="w-4 h-4 animate-spin mr-2" />
                      Loading...
                    </div>
                  ) : (
                    "Load More"
                  )}
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200">
        <div className="flex items-center justify-around py-2">
          <button
            onClick={() => navigate("/")}
            className="flex flex-col items-center py-2 px-4"
          >
            <Home className="w-5 h-5 text-gray-400" />
            <span className="text-xs text-gray-400 mt-1">Home</span>
          </button>
          <button className="flex flex-col items-center py-2 px-4">
            <Calendar className="w-5 h-5 text-[#00897B]" />
            <span className="text-xs text-[#00897B] mt-1">Bookings</span>
          </button>
          <button
            onClick={() => navigate("/connect-and-play")}
            className="flex flex-col items-center py-2 px-4"
          >
            <Users className="w-5 h-5 text-gray-400" />
            <span className="text-xs text-gray-400 mt-1">Connect</span>
          </button>
          <button
            onClick={() => navigate("/profile")}
            className="flex flex-col items-center py-2 px-4"
          >
            <User className="w-5 h-5 text-gray-400" />
            <span className="text-xs text-gray-400 mt-1">Profile</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default MyBookings;
