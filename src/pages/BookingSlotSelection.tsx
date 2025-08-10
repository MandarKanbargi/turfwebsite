"use client";

import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ChevronDown,
  Star,
  Minus,
  Plus,
  Facebook,
  Instagram,
  Twitter,
} from "lucide-react";
import YearCalendarDateSelector from "./YearCalendarDateSelector";

// API Response interfaces
interface ApiSlot {
  pricingShiftId: string;
  shiftName: string;
  startTime: number;
  endTime: number;
  startTimeFormatted: string;
  endTimeFormatted: string;
  pricePerSlot: string;
  advancePayment: string;
  remainingAmount: number;
  isAvailable: boolean;
  availableCapacity: number;
  isBlackout: boolean;
  blackoutReason: string | null;
  bookingId: string | null;
}

interface ApiResponse {
  success: boolean;
  data: {
    turfId: string;
    turfName: string;
    date: string;
    capacity: number;
    slotDurationMinutes: number;
    slots: ApiSlot[];
  };
  message: string;
  timestamp: string;
}

// Local interfaces for component state
interface MyTimeSlotType {
  startTime: string;
  endTime: string;
  available: boolean;
  price: number;
  pricingShiftId: string;
  advancePayment: number;
  remainingAmount: number;
  availableCapacity: number;
  startTimeMinutes: number;
  endTimeMinutes: number;
}

interface MediaGalleryItem {
  id: string;
  turfId: string;
  mediaType: string;
  fileUrl: string;
  thumbnailUrl: string | null;
  displayOrder: number;
  isPrimary: boolean;
}

interface TurfData {
  id: string;
  name: string;
  rating: number;
  reviewCount: number;
  images: string[];
  mediaGallery?: MediaGalleryItem[];
  pricing: {
    morning: string;
    afternoon: string;
    evening: string;
  };
  socialLinks: {
    facebook: string;
    instagram: string;
    twitter: string;
  };
}

// Updated BookingRequest interface to match API requirements
interface BookingRequest {
  userId: string;
  turfId: string;
  pricingShiftId: string;
  bookingDate: string;
  startTime: number;
  endTime: number;
  durationMinutes: number;
  totalPrice: string;
  advancePaid: string;
  remainingAmount: string;
}

interface BookingResponse {
  success: boolean;
  data: {
    id: string;
    turfId: string;
    date: string;
    timeSlot: string;
    status: string;
    totalAmount: number;
  };
  message: string;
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

const BookingSlotSelection = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [selectedPartOfDay, setSelectedPartOfDay] = useState("morning");
  const [selectedTimeSlot, setSelectedTimeSlot] = useState("");
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [playerCount, setPlayerCount] = useState(6);
  const [connectAndPlay, setConnectAndPlay] = useState(false);
  const [showPartOfDayDropdown, setShowPartOfDayDropdown] = useState(false);
  const [isBooking, setIsBooking] = useState(false);
  const [turfData, setTurfData] = useState<TurfData | null>(null);
  const [availabilityData, setAvailabilityData] = useState<ApiResponse | null>(
    null
  );
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Hardcoded userId - in a real app, this would come from authentication
  const userId = "ab96c382-8841-417c-aab7-69ff91fde76e";

  // Format date for API
  const formatDateForAPI = (date: Date): string => {
    return date.toISOString().split("T")[0];
  };

  // Fetch turf availability data
  const fetchTurfAvailability = async (turfId: string, date: string) => {
    try {
      const response = await fetch(
        `https://temp-backend-production-5e2e.up.railway.app/api/v1/turfs/${turfId}/availability?date=${date}`
      );
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data: ApiResponse = await response.json();
      return data;
    } catch (error) {
      console.error("Error fetching availability:", error);
      throw error;
    }
  };

  // Fetch turf details to get images and other data
  const fetchTurfDetails = async (turfId: string) => {
    try {
      const response = await fetch(
        `https://temp-backend-production-5e2e.up.railway.app/api/v1/turfs/${turfId}`
      );
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      return data.data;
    } catch (error) {
      console.error("Error fetching turf details:", error);
      throw error;
    }
  };

  // Create turf data combining API response and details
  const createTurfDataFromAPI = (
    apiData: ApiResponse,
    turfDetails: any
  ): TurfData => {
    // Get primary image or first image from mediaGallery
    const primaryImage = turfDetails.mediaGallery?.find(
      (item: MediaGalleryItem) => item.isPrimary
    )?.fileUrl;
    const firstImage = turfDetails.mediaGallery?.[0]?.fileUrl;
    const fallbackImage = "/placeholder.svg?height=200&width=300";
    const imageUrl = primaryImage || firstImage || fallbackImage;

    return {
      id: apiData.data.turfId,
      name: apiData.data.turfName,
      rating: turfDetails.rating || 4.5,
      reviewCount: 128,
      images: [imageUrl],
      mediaGallery: turfDetails.mediaGallery || [],
      pricing: {
        morning: turfDetails.pricing?.morning || "₹200/hour",
        afternoon: turfDetails.pricing?.afternoon || "₹300/hour",
        evening: turfDetails.pricing?.evening || "₹400/hour",
      },
      socialLinks: {
        facebook:
          turfDetails.socialLinks?.facebook || "https://facebook.com/turf",
        instagram:
          turfDetails.socialLinks?.instagram || "https://instagram.com/turf",
        twitter: turfDetails.socialLinks?.twitter || "https://twitter.com/turf",
      },
    };
  };

  // Fetch data on component mount and date change
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);
        const turfId = id || "ec445d95-7669-475e-b770-60589906e5d9";
        const dateStr = formatDateForAPI(selectedDate);

        // Fetch both availability and turf details
        const [availabilityResponse, turfDetailsResponse] = await Promise.all([
          fetchTurfAvailability(turfId, dateStr),
          fetchTurfDetails(turfId),
        ]);

        if (!availabilityResponse.success) {
          setError(
            availabilityResponse.message || "Failed to fetch availability"
          );
          return;
        }

        setAvailabilityData(availabilityResponse);
        setTurfData(
          createTurfDataFromAPI(availabilityResponse, turfDetailsResponse)
        );

        // Reset selected time slot when date changes
        setSelectedTimeSlot("");
      } catch (err) {
        console.error("Error fetching data:", err);
        setError("Failed to load turf data");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id, selectedDate]);

  // Show loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto mb-4"></div>
          <h2 className="text-xl font-semibold text-gray-800">Loading...</h2>
        </div>
      </div>
    );
  }

  // Handle error state
  if (error || !turfData || !availabilityData) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-xl font-semibold text-gray-800 mb-2">
            {error || "Turf not found"}
          </h2>
          <button
            onClick={() => navigate("/")}
            className="text-green-600 font-medium hover:underline"
          >
            Go back to home
          </button>
        </div>
      </div>
    );
  }

  const partsOfDay = [
    {
      label: "morning",
      displayLabel: "Morning",
      timeRange: "6:00 AM - 12:00 PM",
    },
    {
      label: "afternoon",
      displayLabel: "Afternoon",
      timeRange: "12:00 PM - 6:00 PM",
    },
    {
      label: "evening",
      displayLabel: "Evening",
      timeRange: "6:00 PM - 11:00 PM",
    },
  ];

  // Get time slots for selected part of day from API data
  const getTimeSlotsForPartOfDay = (partOfDay: string): MyTimeSlotType[] => {
    if (!availabilityData) return [];
    return availabilityData.data.slots
      .filter(
        (slot) => slot.shiftName.toLowerCase() === partOfDay.toLowerCase()
      )
      .map((slot) => ({
        startTime: minutesToTimeFormat(slot.startTime),
        endTime: minutesToTimeFormat(slot.endTime),
        available: slot.isAvailable && !slot.isBlackout,
        price: Number.parseFloat(slot.pricePerSlot),
        pricingShiftId: slot.pricingShiftId,
        advancePayment: Number.parseFloat(slot.advancePayment),
        remainingAmount: slot.remainingAmount,
        availableCapacity: slot.availableCapacity,
        startTimeMinutes: slot.startTime,
        endTimeMinutes: slot.endTime,
      }));
  };

  const currentTimeSlots = getTimeSlotsForPartOfDay(selectedPartOfDay);

  const handlePartOfDaySelect = (partOfDay: string) => {
    setSelectedPartOfDay(partOfDay);
    setSelectedTimeSlot("");
    setShowPartOfDayDropdown(false);
  };

  const incrementPlayers = () => {
    const maxCapacity = availabilityData?.data.capacity || 14;
    if (playerCount < maxCapacity) {
      setPlayerCount(playerCount + 1);
    }
  };

  const decrementPlayers = () => {
    if (playerCount > 1) {
      setPlayerCount(playerCount - 1);
    }
  };

  const selectedSlotData = currentTimeSlots.find(
    (slot) => `${slot.startTime} - ${slot.endTime}` === selectedTimeSlot
  );

  const turfFee = selectedSlotData ? selectedSlotData.price : 0;
  const platformFee = selectedSlotData ? selectedSlotData.advancePayment : 100;
  const totalPrice = platformFee;

  const createBooking = async (
    bookingData: BookingRequest
  ): Promise<BookingResponse> => {
    try {
      const response = await fetch(
        "https://temp-backend-production-5e2e.up.railway.app/api/v1/bookings",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(bookingData),
          credentials: "include",
        }
      );

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(
          `HTTP error! status: ${response.status}, message: ${
            errorData.message || "Unknown error"
          }`
        );
      }

      const result = await response.json();
      return result;
    } catch (error) {
      console.error("Error creating booking:", error);
      throw error;
    }
  };

  const handlePaymentAndBooking = async () => {
    if (!selectedTimeSlot || !selectedSlotData || isBooking) return;

    setIsBooking(true);
    try {
      // Calculate duration in minutes
      const durationMinutes =
        selectedSlotData.endTimeMinutes - selectedSlotData.startTimeMinutes;

      const bookingRequest: BookingRequest = {
        userId: userId,
        turfId: id || "ec445d95-7669-475e-b770-60589906e5d9",
        pricingShiftId: selectedSlotData.pricingShiftId,
        bookingDate: formatDateForAPI(selectedDate),
        startTime: selectedSlotData.startTimeMinutes,
        endTime: selectedSlotData.endTimeMinutes,
        durationMinutes: durationMinutes,
        totalPrice: turfFee.toFixed(2),
        advancePaid: selectedSlotData.advancePayment.toFixed(2),
        remainingAmount: selectedSlotData.remainingAmount.toFixed(2),
      };

      const bookingResponse = await createBooking(bookingRequest);

      if (bookingResponse.success) {
        const bookingData = {
          bookingId: bookingResponse.data.id,
          turfId: id || "ec445d95-7669-475e-b770-60589906e5d9",
          turfName: turfData.name,
          date: selectedDate.toLocaleDateString("en-US", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric",
          }),
          timeSlot: selectedTimeSlot,
          duration: "1 hour",
          players: playerCount,
          turfFee: turfFee,
          platformFee: platformFee,
          payableNow: platformFee,
          rating: turfData.rating,
          reviewCount: turfData.reviewCount,
          connectAndPlay: connectAndPlay,
          turfImage:
            turfData.images?.[0] || "/placeholder.svg?height=200&width=300",
          socialLinks: turfData.socialLinks,
          partOfDay: selectedPartOfDay,
          bookingStatus: bookingResponse.data.status,
        };

        if (connectAndPlay) {
          navigate("/connect-and-play", { state: bookingData });
        } else {
          navigate("/booking-summary", { state: bookingData });
        }
      } else {
        alert(
          bookingResponse.message ||
            "Failed to create booking. Please try again."
        );
      }
    } catch (error) {
      console.error("Booking failed:", error);
      alert(
        "Failed to create booking. Please check your connection and try again."
      );
    } finally {
      setIsBooking(false);
    }
  };

  const handleDateSelect = (date: Date) => {
    setSelectedDate(date);
  };

  const selectedPartOfDayDisplay =
    partsOfDay.find((part) => part.label === selectedPartOfDay)?.displayLabel ||
    "Morning";

  return (
    <div className="min-h-screen bg-white">
      {/* Top Bar */}
      <div className="bg-white shadow-sm px-4 py-3 flex items-center sticky top-0 z-10">
        <button onClick={() => navigate(-1)} className="mr-3">
          <ArrowLeft className="w-6 h-6 text-gray-600" />
        </button>
        <h1 className="text-lg font-semibold text-gray-800">Bookings Page</h1>
      </div>

      <div className="px-2 pb-24">
        {/* Turf Card Section */}
        <div className="mt-4 bg-white rounded-lg border border-gray-200 overflow-hidden">
          <div className="flex">
            <img
              src={
                turfData.images?.[0] ||
                "/placeholder.svg?height=200&width=300&query=turf"
              }
              alt={turfData.name}
              className="w-27 h-19 object-cover flex-shrink-0 rounded-lg mb-2 mt-2 mx-2"
            />
            <div className="flex-1 p-2">
              <h2 className="text-lg font-semibold text-gray-800 mb-1">
                {turfData.name}
              </h2>
              <div className="flex items-center space-x-1 mb-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className={`w-4 h-4 ${
                      star <= Math.floor(turfData.rating)
                        ? "text-yellow-400 fill-current"
                        : "text-gray-300"
                    }`}
                  />
                ))}
                <span className="text-sm text-gray-600 ml-1">
                  ({turfData.rating})
                </span>
              </div>
              <div className="flex items-center space-x-3 mb-2">
                <a
                  href={turfData.socialLinks.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-500 hover:text-[#1877F2] transition-colors"
                >
                  <Facebook className="w-4 h-4 text-blue-600" />
                </a>
                <a
                  href={turfData.socialLinks.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-500 hover:text-[#E4405F] transition-colors"
                >
                  <Instagram className="w-4 h-4 text-pink-500" />
                </a>
                <a
                  href={turfData.socialLinks.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-500 hover:text-[#1DA1F2] transition-colors"
                >
                  <Twitter className="w-4 h-4 text-blue-400" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Horizontal Divider */}
        <div className="my-5 border-t border-gray-200"></div>

        {/* YearCalendarDateSelector */}
        <div className="mb-4">
          <h3 className="text-lg font-semibold text-gray-800 mb-2">
            Select Booking Date:
          </h3>
          <YearCalendarDateSelector
            selectedDate={selectedDate}
            onDateSelect={handleDateSelect}
          />
        </div>

        {/* Horizontal Divider */}
        <div className="my-5 border-t border-gray-200"></div>

        {/* Part of Day Selector */}
        <div className="mb-6">
          <div className="relative">
            <button
              onClick={() => setShowPartOfDayDropdown(!showPartOfDayDropdown)}
              className="w-full flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200"
            >
              <span className="text-sm text-black-600">
                Select Part of the Day:{" "}
                <span className="font-semibold text-black-900 text-lg">
                  {selectedPartOfDayDisplay}
                </span>
              </span>
              <ChevronDown
                className={`w-4 h-4 text-gray-500 transition-transform ${
                  showPartOfDayDropdown ? "rotate-180" : ""
                }`}
              />
            </button>
            {showPartOfDayDropdown && (
              <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-10">
                {partsOfDay.map((part) => (
                  <button
                    key={part.label}
                    onClick={() => handlePartOfDaySelect(part.label)}
                    className="w-full px-3 py-2 text-left hover:bg-gray-50 first:rounded-t-lg last:rounded-b-lg"
                  >
                    <div className="font-medium text-gray-800">
                      {part.displayLabel}
                    </div>
                    <div className="text-sm text-gray-500">
                      {part.timeRange}
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Time Slots Grid */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-3">
            Available Time Slots:
          </h3>
          <div className="grid grid-cols-2 w-79 gap-2">
            {currentTimeSlots.map((slot) => {
              const formattedTime = `${slot.startTime} - ${slot.endTime}`;
              return (
                <button
                  key={formattedTime}
                  onClick={() =>
                    slot.available && setSelectedTimeSlot(formattedTime)
                  }
                  disabled={!slot.available}
                  className={`p-3 rounded-lg border text-left transition-colors ${
                    selectedTimeSlot === formattedTime
                      ? "bg-[#00897B] text-white border-[#00897B]"
                      : slot.available
                      ? "bg-white text-gray-800 border-gray-300 hover:border-gray-300"
                      : "bg-gray-50 text-gray-400 border-dashed border-gray-300 cursor-not-allowed"
                  }`}
                >
                  <div className="font-semibold text-sm">{formattedTime}</div>
                  <div className="text-sm mt-1">
                    Available -
                    {slot.available ? `₹ ${slot.price}` : "Not Available"}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Number of Players Selector */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-3">
            Number of Players:
          </h3>
          <div className="flex items-center justify-center space-x-7 bg-gray-100 rounded-lg p-4">
            <button
              onClick={decrementPlayers}
              disabled={playerCount <= 1}
              className="w-8 h-8 bg-white rounded-full flex items-center justify-center border border-gray-400 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Minus className="w-4 h-4 text-gray-600" />
            </button>
            <span className="text-2xl font-bold text-gray-800 min-w-[3rem] text-center">
              {playerCount}
            </span>
            <button
              onClick={incrementPlayers}
              disabled={playerCount >= (availabilityData?.data.capacity || 14)}
              className="w-8 h-8 bg-white rounded-full flex items-center justify-center border border-gray-400 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Plus className="w-4 h-4 text-gray-600" />
            </button>
          </div>
        </div>

        {/* Connect & Play Toggle */}
        <div className="mb-6">
          <div className="flex items-start space-x-3 p-4 bg-gray-50 rounded-lg">
            <button
              onClick={() => setConnectAndPlay(!connectAndPlay)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                connectAndPlay ? "bg-[#00897B]" : "bg-gray-300"
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  connectAndPlay ? "translate-x-6" : "translate-x-1"
                }`}
              />
            </button>
            <div className="flex-1">
              <h4 className="font-semibold text-gray-800 mb-1">
                Find players through Connect & Play
              </h4>
              <p className="text-sm text-gray-600">
                Connect with other players looking for teammates. Share the cost
                and make new friends!
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Fixed Bottom CTA Button */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4">
        <button
          onClick={handlePaymentAndBooking}
          disabled={!selectedTimeSlot || isBooking}
          className={`w-full py-4 rounded-lg font-semibold text-lg transition-colors ${
            selectedTimeSlot && !isBooking
              ? "bg-[#00897B] text-white hover:bg-[#00796B]"
              : "bg-gray-300 text-gray-500 cursor-not-allowed"
          }`}
        >
          {isBooking ? (
            <div className="flex items-center justify-center space-x-2">
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
              <span>Creating Booking...</span>
            </div>
          ) : selectedTimeSlot ? (
            connectAndPlay ? (
              "Find Players & Continue"
            ) : (
              `Pay ₹${totalPrice} & Confirm Booking`
            )
          ) : (
            "Select a time slot to continue"
          )}
        </button>
      </div>
    </div>
  );
};

export default BookingSlotSelection;
