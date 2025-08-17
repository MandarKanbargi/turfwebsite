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
  Users,
  User,
  Clock,
  Calendar,
} from "lucide-react";
import YearCalendarDateSelector from "./YearCalendarDateSelector";

interface BookingType {
  id: number;
  name: string;
  displayName: string;
  hourlyRate: number;
  availableSlots: number;
  maxConcurrent: number;
}

interface AvailableSlot {
  startTime: string;
  endTime: string;
  bookingTypes: BookingType[];
}

interface ApiResponse {
  success: boolean;
  data: {
    date: string;
    turfId: string;
    availableSlots: AvailableSlot[];
    unavailablePeriods: any[];
    pricingInfo: {
      peakHours: string[];
      offPeakHours: string[];
    };
  };
  message: string;
  timestamp: string;
}

// Local interfaces for component state
// interface MyTimeSlotType {
//   startTime: string;
//   endTime: string;
//   available: boolean;
//   price: number;
//   pricingShiftId: string;
//   advancePayment: number;
//   remainingAmount: number;
//   availableCapacity: number;
//   startTimeMinutes: number;
//   endTimeMinutes: number;
// }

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

interface BookingRequest {
  turfId: string;
  bookingTypeId: number;
  bookingDate: string;
  startTime: string;
  endTime: string;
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

// Game format pricing
// const GAME_FORMAT_PRICING = {
//   "7s": 1000,
//   "9s": 2000,
//   "11s": 3000,
// };

// Utility function to convert minutes to time format
// const minutesToTimeFormat = (totalMinutes: number): string => {
//   totalMinutes = ((totalMinutes % 1440) + 1440) % 1440;

//   const hours24 = Math.floor(totalMinutes / 60);
//   const minutes = totalMinutes % 60;

//   // Convert 24-hour format to 12-hour format
//   let hours12 = hours24 % 12;
//   if (hours12 === 0) hours12 = 12;

//   const ampm = hours24 < 12 ? "am" : "pm";

//   // Format minutes with leading zero if needed
//   const minutesStr = minutes.toString().padStart(2, "0");

//   return `${hours12}:${minutesStr}${ampm}`;
// };

// Utility functions to categorize slots by time period
const getTimeInMinutes = (timeString: string): number => {
  if (!timeString || typeof timeString !== "string") {
    console.log("[v0] Invalid timeString:", timeString);
    return 0;
  }

  // Handle different time formats
  let normalizedTime = timeString.trim();

  // If time doesn't have am/pm, assume 24-hour format
  if (!/[ap]m/i.test(normalizedTime)) {
    // Convert 24-hour format to 12-hour format with am/pm
    const [hours, minutes] = normalizedTime.split(":");
    const hour24 = Number.parseInt(hours);
    // const min = Number.parseInt(minutes) || 0;

    if (hour24 === 0) {
      normalizedTime = `12:${minutes?.padStart(2, "0") || "00"}am`;
    } else if (hour24 < 12) {
      normalizedTime = `${hour24}:${minutes?.padStart(2, "0") || "00"}am`;
    } else if (hour24 === 12) {
      normalizedTime = `12:${minutes?.padStart(2, "0") || "00"}pm`;
    } else {
      normalizedTime = `${hour24 - 12}:${minutes?.padStart(2, "0") || "00"}pm`;
    }
  }

  const match = normalizedTime.match(/^(\d{1,2}):?(\d{0,2})\s*(am|pm)$/i);
  if (!match) {
    console.log("[v0] Could not parse time format:", timeString);
    return 0;
  }

  const [, hoursStr, minutesStr, period] = match;
  let hour24 = Number.parseInt(hoursStr);
  const minutes = Number.parseInt(minutesStr) || 0;

  if (period.toLowerCase() === "pm" && hour24 !== 12) {
    hour24 += 12;
  } else if (period.toLowerCase() === "am" && hour24 === 12) {
    hour24 = 0;
  }

  return hour24 * 60 + minutes;
};

const categorizeSlotsByTimePeriod = (slots: AvailableSlot[]) => {
  const morning: AvailableSlot[] = [];
  const afternoon: AvailableSlot[] = [];
  const evening: AvailableSlot[] = [];

  slots.forEach((slot) => {
    const startTimeMinutes = getTimeInMinutes(slot.startTime);

    if (startTimeMinutes >= 360 && startTimeMinutes < 720) {
      // 6am - 12pm
      morning.push(slot);
    } else if (startTimeMinutes >= 720 && startTimeMinutes < 1080) {
      // 12pm - 6pm
      afternoon.push(slot);
    } else if (startTimeMinutes >= 1080 || startTimeMinutes < 360) {
      // 6pm - 12am (next day)
      evening.push(slot);
    }
  });

  return { morning, afternoon, evening };
};

const BookingSlotSelection = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [selectedTimeSlot, setSelectedTimeSlot] = useState("");
  const [selectedBookingType, setSelectedBookingType] =
    useState<BookingType | null>(null);
  const [selectedTimePeriod, setSelectedTimePeriod] = useState<
    "morning" | "afternoon" | "evening"
  >("morning");
  const [playerCount, setPlayerCount] = useState(6);
  const [connectAndPlay, setConnectAndPlay] = useState(false);
  const [isBooking, setIsBooking] = useState(false);
  const [turfData, setTurfData] = useState<TurfData | null>(null);
  const [availabilityData, setAvailabilityData] = useState<ApiResponse | null>(
    null
  );
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showBookingTypeDropdown, setShowBookingTypeDropdown] = useState(false);
  const [showTimePeriodDropdown, setShowTimePeriodDropdown] = useState(false);

  // // Hardcoded userId - in a real app, this would come from authentication
  // const userId = "ab96c382-8841-417c-aab7-69ff91fde76e";

  // Format date for API
  const formatDateForAPI = (date: Date): string => {
    return date.toISOString().split("T")[0];
  };

  const fetchTurfAvailability = async (turfId: string, date: string) => {
    try {
      const response = await fetch(
        `https://play-arena-app-production.up.railway.app/v1/turfs/${turfId}/availability?date=${date}`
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
        `https://play-arena-app-production.up.railway.app/v1/turfs/${turfId}`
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
      name: turfDetails.name || "Football Turf",
      rating: turfDetails.rating || 4.5,
      reviewCount: 128,
      images: [imageUrl],
      mediaGallery: turfDetails.mediaGallery || [],
      pricing: {
        morning: turfDetails.pricing?.morning || "₹1000/hour",
        afternoon: turfDetails.pricing?.afternoon || "₹2000/hour",
        evening: turfDetails.pricing?.evening || "₹3000/hour",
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
        const turfId = id || "bf71a89a-4ad0-4b01-9aa3-daa434e43735";
        const dateStr = formatDateForAPI(selectedDate);

        // Fetch both availability and turf details
        const [availabilityResponse, turfDetailsResponse] = await Promise.all([
          fetchTurfAvailability(turfId, dateStr),
          fetchTurfDetails(turfId).catch(() => ({})), // Fallback to empty object if turf details fail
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

        // Reset selections when date changes
        setSelectedTimeSlot("");
        setSelectedBookingType(null);
        setSelectedTimePeriod("morning"); // Reset time period when date changes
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

  const getAllBookingTypes = (): BookingType[] => {
    const bookingTypesMap = new Map<number, BookingType>();

    availabilityData.data.availableSlots.forEach((slot) => {
      slot.bookingTypes.forEach((bookingType) => {
        if (!bookingTypesMap.has(bookingType.id)) {
          bookingTypesMap.set(bookingType.id, bookingType);
        }
      });
    });

    return Array.from(bookingTypesMap.values());
  };

  const getAvailableTimeSlots = () => {
    if (!selectedBookingType) return [];

    const allSlots = availabilityData.data.availableSlots.filter((slot) =>
      slot.bookingTypes.some(
        (bt) => bt.id === selectedBookingType.id && bt.availableSlots > 0
      )
    );

    const categorizedSlots = categorizeSlotsByTimePeriod(allSlots);
    return categorizedSlots[selectedTimePeriod].sort(
      (a, b) => getTimeInMinutes(a.startTime) - getTimeInMinutes(b.startTime)
    );
  };

  const allBookingTypes = getAllBookingTypes();
  const availableTimeSlots = getAvailableTimeSlots();

  const handleBookingTypeSelect = (bookingType: BookingType) => {
    setSelectedBookingType(bookingType);
    setSelectedTimeSlot(""); // Reset time slot when booking type changes
    setShowBookingTypeDropdown(false);
  };

  const handleTimeSlotSelect = (slot: AvailableSlot) => {
    const timeSlotString = `${slot.startTime} - ${slot.endTime}`;
    setSelectedTimeSlot(timeSlotString);
  };

  const incrementPlayers = () => {
    if (playerCount < 22) {
      // Max players for 11v11
      setPlayerCount(playerCount + 1);
    }
  };

  const decrementPlayers = () => {
    if (playerCount > 1) {
      setPlayerCount(playerCount - 1);
    }
  };

  const calculatePricing = () => {
    if (!selectedBookingType)
      return { turfFee: 0, platformFee: 100, totalPrice: 100 };

    const turfFee = selectedBookingType.hourlyRate;
    const platformFee = Math.round(turfFee * 0.1); // 10% platform fee
    const totalPrice = turfFee + platformFee;

    return { turfFee, platformFee, totalPrice };
  };

  const { turfFee, platformFee, totalPrice } = calculatePricing();

  const createBooking = async (
    bookingData: BookingRequest
  ): Promise<BookingResponse> => {
    try {
      const response = await fetch(
        "https://play-arena-app-production.up.railway.app/v1/bookings",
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
    if (!selectedTimeSlot || !selectedBookingType || isBooking) return;

    setIsBooking(true);
    try {
      const bookingRequest: BookingRequest = {
        turfId: id || "bf71a89a-4ad0-4b01-9aa3-daa434e43735",
        bookingTypeId: selectedBookingType.id,
        bookingDate: formatDateForAPI(selectedDate),
        startTime: selectedTimeSlot.split(" - ")[0] + ":00",
        endTime: selectedTimeSlot.split(" - ")[1] + ":00",
      };

      const bookingResponse = await createBooking(bookingRequest);

      if (bookingResponse.success) {
        const bookingData = {
          bookingId: bookingResponse.data.id,
          turfId: id || "bf71a89a-4ad0-4b01-9aa3-daa434e43735",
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
          payableNow: totalPrice,
          rating: turfData.rating,
          reviewCount: turfData.reviewCount,
          connectAndPlay: connectAndPlay,
          turfImage:
            turfData.images?.[0] || "/placeholder.svg?height=200&width=300",
          socialLinks: turfData.socialLinks,
          bookingType: selectedBookingType.displayName,
          bookingStatus: bookingResponse.data.status,
        };

        navigate("/BookingSummary", { state: bookingData });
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

  const timePeriodOptions = [
    {
      value: "morning" as const,
      label: "Morning",
      timeRange: "6:00 AM - 12:00 PM",
    },
    {
      value: "afternoon" as const,
      label: "Afternoon",
      timeRange: "12:00 PM - 6:00 PM",
    },
    {
      value: "evening" as const,
      label: "Evening",
      timeRange: "6:00 PM - 12:00 AM",
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Top Bar */}
      <div className="bg-white shadow-sm px-4 py-3 flex items-center sticky top-0 z-10">
        <button onClick={() => navigate(-1)} className="mr-3">
          <ArrowLeft className="w-6 h-6 text-gray-600" />
        </button>
        <h1 className="text-lg font-semibold text-gray-800">Book Your Slot</h1>
      </div>

      <div className="px-4 pb-24">
        <div className="mt-4 bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
          <div className="flex">
            <img
              src={
                turfData.images?.[0] ||
                "/placeholder.svg?height=200&width=300&query=football turf"
              }
              alt={turfData.name}
              className="w-32 h-24 object-cover flex-shrink-0 rounded-lg m-3"
            />
            <div className="flex-1 p-3">
              <h2 className="text-xl font-bold text-gray-900 mb-2">
                {turfData.name}
              </h2>
              <div className="flex items-center space-x-1 mb-3">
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
                <span className="text-sm text-gray-600 ml-2">
                  {turfData.rating} ({turfData.reviewCount} reviews)
                </span>
              </div>
              <div className="flex items-center space-x-4">
                <a
                  href={turfData.socialLinks.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:text-blue-700 transition-colors"
                >
                  <Facebook className="w-5 h-5" />
                </a>
                <a
                  href={turfData.socialLinks.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-pink-500 hover:text-pink-600 transition-colors"
                >
                  <Instagram className="w-5 h-5" />
                </a>
                <a
                  href={turfData.socialLinks.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-400 hover:text-blue-500 transition-colors"
                >
                  <Twitter className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Horizontal Divider */}
        <div className="my-6 border-t border-gray-200"></div>

        <div className="mb-6">
          <div className="flex items-center space-x-2 mb-3">
            <Calendar className="w-5 h-5 text-[#00897B]" />
            <h3 className="text-lg font-semibold text-gray-800">Select Date</h3>
          </div>
          <YearCalendarDateSelector
            selectedDate={selectedDate}
            onDateSelect={handleDateSelect}
          />
        </div>

        {/* Horizontal Divider */}
        <div className="my-6 border-t border-gray-200"></div>

        <div className="mb-6">
          <div className="flex items-center space-x-2 mb-3">
            <Users className="w-5 h-5 text-[#00897B]" />
            <h3 className="text-lg font-semibold text-gray-800">
              Select Game Format
            </h3>
          </div>
          <div className="relative">
            <button
              onClick={() =>
                setShowBookingTypeDropdown(!showBookingTypeDropdown)
              }
              className="w-full flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-200 hover:border-gray-300 transition-colors"
            >
              <div className="text-left">
                {selectedBookingType ? (
                  <>
                    <div className="font-semibold text-gray-900">
                      {selectedBookingType.displayName}
                    </div>
                    <div className="text-sm text-gray-600">
                      ₹{selectedBookingType.hourlyRate}/hour •{" "}
                      {selectedBookingType.availableSlots} slots available
                    </div>
                  </>
                ) : (
                  <div className="text-gray-500">Choose your game format</div>
                )}
              </div>
              <ChevronDown
                className={`w-5 h-5 text-gray-500 transition-transform ${
                  showBookingTypeDropdown ? "rotate-180" : ""
                }`}
              />
            </button>
            {showBookingTypeDropdown && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-200 rounded-xl shadow-lg z-20 overflow-hidden">
                {allBookingTypes.map((bookingType) => (
                  <button
                    key={bookingType.id}
                    onClick={() => handleBookingTypeSelect(bookingType)}
                    className="w-full px-4 py-4 text-left hover:bg-gray-50 transition-colors border-b border-gray-100 last:border-b-0"
                  >
                    <div className="flex justify-between items-center">
                      <div>
                        <div className="font-semibold text-gray-900">
                          {bookingType.displayName}
                        </div>
                        <div className="text-sm text-gray-600">
                          {bookingType.availableSlots} slots available • Max{" "}
                          {bookingType.maxConcurrent} concurrent
                        </div>
                      </div>
                      <div className="text-lg font-bold text-[#00897B]">
                        ₹{bookingType.hourlyRate}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {selectedBookingType && (
          <>
            <div className="mb-6">
              <div className="flex items-center space-x-2 mb-3">
                <Clock className="w-5 h-5 text-[#00897B]" />
                <h3 className="text-lg font-semibold text-gray-800">
                  Select Time Period
                </h3>
              </div>
              <div className="relative">
                <button
                  onClick={() =>
                    setShowTimePeriodDropdown(!showTimePeriodDropdown)
                  }
                  className="w-full flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-200 hover:border-gray-300 transition-colors"
                >
                  <div className="text-left">
                    <div className="font-semibold text-gray-900">
                      {
                        timePeriodOptions.find(
                          (option) => option.value === selectedTimePeriod
                        )?.label
                      }
                    </div>
                    <div className="text-sm text-gray-600">
                      {
                        timePeriodOptions.find(
                          (option) => option.value === selectedTimePeriod
                        )?.timeRange
                      }
                    </div>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-gray-500 transition-transform ${
                      showTimePeriodDropdown ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {showTimePeriodDropdown && (
                  <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-200 rounded-xl shadow-lg z-20 overflow-hidden">
                    {timePeriodOptions.map((option) => (
                      <button
                        key={option.value}
                        onClick={() => {
                          setSelectedTimePeriod(option.value);
                          setSelectedTimeSlot(""); // Reset time slot when period changes
                          setShowTimePeriodDropdown(false);
                        }}
                        className="w-full px-4 py-4 text-left hover:bg-gray-50 transition-colors border-b border-gray-100 last:border-b-0"
                      >
                        <div className="font-semibold text-gray-900">
                          {option.label}
                        </div>
                        <div className="text-sm text-gray-600">
                          {option.timeRange}
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="mb-6">
              <div className="flex items-center space-x-2 mb-3">
                <Clock className="w-5 h-5 text-[#00897B]" />
                <h3 className="text-lg font-semibold text-gray-800">
                  Available Time Slots -{" "}
                  {
                    timePeriodOptions.find(
                      (option) => option.value === selectedTimePeriod
                    )?.label
                  }
                </h3>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {availableTimeSlots.map((slot, index) => {
                  const timeSlotString = `${slot.startTime} - ${slot.endTime}`;
                  const isSelected = selectedTimeSlot === timeSlotString;
                  const bookingTypeInSlot = slot.bookingTypes.find(
                    (bt) => bt.id === selectedBookingType.id
                  );

                  return (
                    <button
                      key={index}
                      onClick={() => handleTimeSlotSelect(slot)}
                      className={`p-4 rounded-xl border text-left transition-all ${
                        isSelected
                          ? "bg-[#00897B] text-white border-[#00897B] shadow-md"
                          : "bg-white text-gray-800 border-gray-200 hover:border-[#00897B] hover:shadow-sm"
                      }`}
                    >
                      <div className="font-semibold text-base mb-1">
                        {timeSlotString}
                      </div>
                      <div
                        className={`text-sm ${
                          isSelected ? "text-green-100" : "text-gray-600"
                        }`}
                      >
                        {bookingTypeInSlot?.availableSlots} slots available
                      </div>
                      <div
                        className={`text-sm font-medium ${
                          isSelected ? "text-white" : "text-[#00897B]"
                        }`}
                      >
                        ₹{selectedBookingType.hourlyRate}/hour
                      </div>
                    </button>
                  );
                })}
              </div>
              {availableTimeSlots.length === 0 && (
                <div className="text-center py-8 text-gray-500">
                  <Clock className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                  <p>
                    No available slots for {selectedBookingType.displayName}{" "}
                    during{" "}
                    {timePeriodOptions
                      .find((option) => option.value === selectedTimePeriod)
                      ?.label.toLowerCase()}
                  </p>
                </div>
              )}
            </div>

            {/* Horizontal Divider */}
            <div className="my-6 border-t border-gray-200"></div>

            <div className="mb-6">
              <div className="flex items-center space-x-2 mb-3">
                <User className="w-5 h-5 text-[#00897B]" />
                <h3 className="text-lg font-semibold text-gray-800">
                  Number of Players
                </h3>
              </div>
              <div className="flex items-center justify-center space-x-8 bg-gray-50 rounded-xl p-6">
                <button
                  onClick={decrementPlayers}
                  disabled={playerCount <= 1}
                  className="w-12 h-12 bg-white rounded-full flex items-center justify-center border-2 border-gray-300 disabled:opacity-50 disabled:cursor-not-allowed hover:border-[#00897B] transition-colors"
                >
                  <Minus className="w-5 h-5 text-gray-600" />
                </button>
                <div className="text-center">
                  <div className="text-3xl font-bold text-gray-800 mb-1">
                    {playerCount}
                  </div>
                  <div className="text-sm text-gray-600">Players</div>
                </div>
                <button
                  onClick={incrementPlayers}
                  disabled={playerCount >= 22}
                  className="w-12 h-12 bg-white rounded-full flex items-center justify-center border-2 border-gray-300 disabled:opacity-50 disabled:cursor-not-allowed hover:border-[#00897B] transition-colors"
                >
                  <Plus className="w-5 h-5 text-gray-600" />
                </button>
              </div>
            </div>

            <div className="mb-6">
              <div className="flex items-start space-x-4 p-4 bg-gradient-to-r from-blue-50 to-green-50 rounded-xl border border-blue-200">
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
                    Connect & Play
                  </h4>
                  <p className="text-sm text-gray-600">
                    Find other players to join your game. Share costs and make
                    new friends on the field!
                  </p>
                </div>
              </div>
            </div>
          </>
        )}
      </div>

      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 shadow-lg">
        {selectedBookingType && selectedTimeSlot && (
          <div className="mb-3 flex justify-between items-center text-sm">
            <span className="text-gray-600">Turf Fee:</span>
            <span className="font-semibold">₹{turfFee}</span>
          </div>
        )}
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
