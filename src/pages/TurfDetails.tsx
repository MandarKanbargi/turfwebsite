"use client";

import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  MapPin,
  Star,
  Navigation,
  Car,
  Wifi,
  Shield,
  Droplet,
  Lightbulb,
  TableIcon as Toilet,
  ChevronLeft,
  ChevronRight,
  Facebook,
  Instagram,
  Twitter,
  Clock,
  Users,
  Phone,
  Mail,
  Youtube,
  Armchair,
  ShowerHead,
  Shirt,
} from "lucide-react";
import { generateGoogleMapsUrl } from "@/utils/generateGoogleMapsUrl";

interface TurfData {
  id: string;
  name: string;
  description: string;
  ownerId: string;
  address: string;
  city: string;
  state: string;
  postalCode: string;
  latitude: number;
  longitude: number;
  lengthMeters: number;
  widthMeters: number;
  surfaceType: string;
  contactPhone: string;
  contactEmail: string;
  socialLinks: {
    platform: string;
    url: string;
  }[];
  maxConcurrentBookings: number;
  bookingMode: string;
  averageRating: number;
  totalReviews: number;
  ratingBreakdown: {
    [key: string]: number;
  };
  media: {
    id: string;
    type: string;
    url: string;
    altText: string | null;
    isPrimary: boolean;
    displayOrder: number;
  }[];
  amenities: {
    id: number;
    name: string;
    icon: string;
    description: string;
  }[];
  sports: {
    id: number;
    name: string;
    icon: string;
  }[];
  bookingTypes: {
    id: number;
    name: string;
    displayName: string;
    minPlayers: number;
    maxPlayers: number;
    turfCapacityRequired: number;
    baseHourlyRate: number;
    isExclusive: boolean;
    maxConcurrent: number;
  }[];
  operatingHours: {
    dayOfWeek: number;
    dayName: string;
    isOpen: boolean;
    openTime: string;
    closeTime: string;
  }[];
  pricingShifts: {
    dayOfWeek: number;
    startTime: string;
    endTime: string;
    hourlyRate: number;
    shiftName: string;
  }[];
}

const amenityIcons: { [key: string]: any } = {
  car: Car,
  lightbulb: Lightbulb,
  droplet: Droplet,
  toilet: Toilet,
  shield: Shield,
  wifi: Wifi,
  wardrobe: Shirt,
  chair: Armchair,
  shower: ShowerHead,
};

const socialIcons: { [key: string]: any } = {
  facebook: Facebook,
  instagram: Instagram,
  twitter: Twitter,
  youtube: Youtube,
};

const TurfDetails = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [turfData, setTurfData] = useState<TurfData | null>(null);
  const [loading, setLoading] = useState(true);
  const [url, setUrl] = useState("");

  useEffect(() => {
    if (!navigator.geolocation || !turfData) {
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setUrl(
          generateGoogleMapsUrl({
            origin: {
              lat: position.coords.latitude,
              lng: position.coords.longitude,
            },
            destination: {
              lat: turfData.latitude,
              lng: turfData.longitude,
            },
          })
        );
      },
      (error) => {
        console.log(error);
      }
    );
  }, [turfData]);

  useEffect(() => {
    const fetchTurf = async () => {
      try {
        const response = await fetch(
          `https://play-arena-app-production.up.railway.app/v1/turfs/${id}`
        );

        if (!response.ok) {
          throw new Error("Failed to fetch turf");
        }

        const result = await response.json();
        setTurfData(result.data);
      } catch (error) {
        console.error("Error fetching turf:", error);
        setTurfData(null);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchTurf();
    }
  }, [id]);

  const nextImage = () => {
    if (!turfData?.media?.length) return;
    setCurrentImageIndex((prev) => (prev + 1) % turfData.media.length);
  };

  const prevImage = () => {
    if (!turfData?.media?.length) return;
    setCurrentImageIndex(
      (prev) => (prev - 1 + turfData.media.length) % turfData.media.length
    );
  };

  const handleBookSlot = () => {
    navigate(`/booking/${id}`);
  };

  const formatTime = (time: string) => {
    const [hours, minutes] = time.split(":");
    const hour = Number.parseInt(hours);
    const ampm = hour >= 12 ? "PM" : "AM";
    const displayHour = hour % 12 || 12;
    return `${displayHour}:${minutes} ${ampm}`;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#00897B] mx-auto mb-4"></div>
          <p className="text-gray-600">Loading turf details...</p>
        </div>
      </div>
    );
  }

  if (!turfData) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600 mb-4">Failed to load turf details</p>
          <button
            onClick={() => navigate(-1)}
            className="bg-[#00897B] text-white px-4 py-2 rounded-lg"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm px-4 py-3 flex items-center sticky top-0 z-10">
        <button onClick={() => navigate(-1)} className="mr-3">
          <ArrowLeft className="w-6 h-6 text-gray-600" />
        </button>
        <h1 className="text-lg font-semibold text-gray-800">Turf Details</h1>
      </div>

      {/* Image Carousel */}
      <div className="relative">
        <div className="relative h-64 overflow-hidden">
          <img
            src={
              turfData?.media?.[currentImageIndex]?.url ||
              "/placeholder.svg?height=256&width=400&query=sports turf field" ||
              "/placeholder.svg"
            }
            alt={
              turfData?.media?.[currentImageIndex]?.altText ||
              `${turfData?.name || "Turf"} view ${currentImageIndex + 1}`
            }
            className="w-full h-full object-cover"
          />

          {turfData?.media && turfData.media.length > 1 && (
            <>
              <button
                onClick={prevImage}
                className="absolute left-4 top-1/2 transform -translate-y-1/2 w-10 h-10 bg-black/50 rounded-full flex items-center justify-center text-white"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={nextImage}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 w-10 h-10 bg-black/50 rounded-full flex items-center justify-center text-white"
              >
                <ChevronRight className="w-5 h-5" />
              </button>

              <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
                {turfData.media.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImageIndex(index)}
                    className={`w-2 h-2 rounded-full transition-colors ${
                      index === currentImageIndex ? "bg-white" : "bg-white/50"
                    }`}
                  />
                ))}
              </div>
            </>
          )}
        </div>
      </div>

      {/* Turf Info */}
      <div className="bg-white mx-2 mt-4 rounded-xl shadow-sm p-4">
        <div className="flex justify-between items-start mb-3">
          <div className="flex-1">
            <h2 className="text-xl font-bold text-gray-800 mb-2">
              {turfData?.name || "N/A"}
            </h2>
            <div className="flex items-center space-x-2 mb-2 mt-4">
              <div className="flex items-center space-x-1">
                <Star className="w-4 h-4 text-yellow-400 fill-current" />
                <span className="text-sm font-medium text-gray-700">
                  {turfData?.averageRating > 0
                    ? turfData.averageRating.toFixed(1)
                    : ""}
                </span>
                <span className="text-xs text-gray-500">
                  ({turfData?.totalReviews || 0} reviews)
                </span>
              </div>
              <span className="bg-green-100 text-green-700 text-xs px-2 py-1 rounded-full font-medium">
                {turfData?.surfaceType?.replace("_", " ").toUpperCase() ||
                  "N/A"}
              </span>
            </div>
          </div>

          {turfData?.socialLinks && turfData.socialLinks.length > 0 && (
            <div className="flex ">
              {turfData.socialLinks.map((social, index) => {
                const Icon =
                  socialIcons[social.platform.toLowerCase()] || Facebook;
                const colors: { [key: string]: string } = {
                  facebook: "text-[#3b5998] hover:bg-[#3b5998]/10",
                  instagram: "text-[#E1306C] hover:bg-[#E1306C]/10",
                  twitter: "text-[#1DA1F2] hover:bg-[#1DA1F2]/10",
                  youtube: "text-[#FF0000] hover:bg-[#FF0000]/10",
                };

                return (
                  <a
                    key={index}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`p-2 rounded-full transition-colors ${
                      colors[social.platform.toLowerCase()] ||
                      "text-gray-600 hover:bg-gray-100"
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                );
              })}
            </div>
          )}
        </div>

        <div className="flex items-start space-x-2 mb-4">
          <MapPin className="w-4 h-4 text-gray-500 mt-0.5 flex-shrink-0" />
          <span className="text-sm text-gray-600 flex-1">
            {`${turfData?.address || ""}, ${turfData?.city || ""}, ${
              turfData?.state || ""
            } ${turfData?.postalCode || ""}`.replace(/^,\s*|,\s*$/, "")}
          </span>
        </div>

        <hr className="border-gray-200 mb-4" />

        <p className="text-gray-700 text-sm mb-4 leading-relaxed">
          {turfData?.description || "No description available."}
        </p>

        <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-100">
          <div className="text-center p-3 bg-gray-100 rounded-lg">
            <div className="text-lg font-semibold text-gray-800">
              {turfData?.lengthMeters}m × {turfData?.widthMeters}m
            </div>
            <div className="text-xs text-gray-500">Dimensions</div>
          </div>
          <div className="text-center p-3 bg-gray-100 rounded-lg">
            <div className="text-lg font-semibold text-gray-800">
              {turfData?.maxConcurrentBookings}
            </div>
            <div className="text-xs text-gray-500">Max Concurrent</div>
          </div>
        </div>

        <div className="mt-4 pt-4 border-t border-gray-100">
          <h4 className="text-sm font-semibold text-gray-800 mb-3">
            Contact Information
          </h4>
          <div className="space-y-2">
            {turfData?.contactPhone && (
              <div className="flex items-center space-x-3">
                <Phone className="w-4 h-4 text-gray-500" />
                <a
                  href={`tel:${turfData.contactPhone}`}
                  className="text-sm text-[#00897B] hover:underline"
                >
                  {turfData.contactPhone}
                </a>
              </div>
            )}
            {turfData?.contactEmail && (
              <div className="flex items-center space-x-3">
                <Mail className="w-4 h-4 text-gray-500" />
                <a
                  href={`mailto:${turfData.contactEmail}`}
                  className="text-sm text-[#00897B] hover:underline"
                >
                  {turfData.contactEmail}
                </a>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Pricing */}
      <div className="bg-white mx-4 mt-4 rounded-xl shadow-sm p-4">
        <h3 className="text-lg font-semibold text-gray-800 mb-3">Pricing</h3>
        <div className="space-y-2">
          {turfData?.pricingShifts?.map((shift, index) => (
            <div
              key={index}
              className="flex justify-between items-center py-2 border-b border-gray-100 last:border-b-0"
            >
              <div>
                <span className="text-sm font-medium text-gray-700">
                  {shift.shiftName}
                </span>
                <div className="text-xs text-gray-500">
                  {formatTime(shift.startTime)} - {formatTime(shift.endTime)}
                </div>
              </div>
              <span className="text-sm font-semibold text-[#00897B]">
                ₹{shift.hourlyRate}/hr
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Booking Options */}
      {turfData?.bookingTypes && turfData.bookingTypes.length > 0 && (
        <div className="bg-white mx-4 mt-4 rounded-xl shadow-sm p-4">
          <h3 className="text-lg font-semibold text-gray-800 mb-3">
            Booking Options
          </h3>
          <div className="space-y-3">
            {turfData.bookingTypes.map((bookingType) => (
              <div
                key={bookingType.id}
                className="border border-gray-200 rounded-lg p-3"
              >
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h4 className="font-medium text-gray-800">
                      {bookingType.displayName}
                    </h4>
                    {bookingType.isExclusive && (
                      <span className="inline-block bg-orange-100 text-orange-700 text-xs px-2 py-1 rounded-full mt-1">
                        Exclusive
                      </span>
                    )}
                  </div>
                  <span className="text-sm font-semibold text-[#00897B]">
                    ₹{bookingType.baseHourlyRate}/hr
                  </span>
                </div>
                <div className="flex items-center space-x-4 text-xs text-gray-600">
                  <div className="flex items-center space-x-1">
                    <Users className="w-3 h-3" />
                    <span>
                      {bookingType.minPlayers}-{bookingType.maxPlayers} players
                    </span>
                  </div>
                  <span>Max {bookingType.maxConcurrent} concurrent</span>
                  <span>
                    {Math.round(bookingType.turfCapacityRequired * 100)}%
                    capacity
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Amenities */}
      <div className="bg-white mx-4 mt-4 rounded-xl shadow-sm p-4">
        <h3 className="text-lg font-semibold text-gray-800 mb-3">Amenities</h3>
        <div className="grid grid-cols-2 gap-3">
          {(turfData?.amenities || []).map((amenity) => {
            const Icon = amenityIcons[amenity.icon] || Shield;

            return (
              <div key={amenity.id} className="flex items-center space-x-3 p-2">
                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Icon className="w-5 h-5 text-green-700" />
                </div>
                <div className="flex-1 min-w-0">
                  <span className="text-sm text-gray-700 font-medium block">
                    {amenity.name}
                  </span>
                  {amenity.description && (
                    <p className="text-xs text-gray-500 truncate">
                      {amenity.description}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Sports Available */}
      {turfData?.sports && turfData.sports.length > 0 && (
        <div className="bg-white mx-4 mt-4 rounded-xl shadow-sm p-4">
          <h3 className="text-lg font-semibold text-gray-800 mb-3">
            Sports Available
          </h3>
          <div className="flex flex-wrap gap-2">
            {turfData.sports.map((sport) => (
              <span
                key={sport.id}
                className="bg-blue-100 text-blue-700 text-xs px-3 py-1 rounded-full font-medium"
              >
                {sport.name}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Operating Hours */}
      {turfData?.operatingHours && turfData.operatingHours.length > 0 && (
        <div className="bg-white mx-4 mt-4 rounded-xl shadow-sm p-4 mb-24">
          <h3 className="text-lg font-semibold text-gray-800 mb-3">
            Operating Hours
          </h3>
          <div className="space-y-2">
            {turfData.operatingHours.map((hours) => (
              <div
                key={hours.dayOfWeek}
                className="flex justify-between items-center py-1"
              >
                <span className="text-sm text-gray-700 font-medium">
                  {hours.dayName}
                </span>
                <div className="flex items-center space-x-2">
                  {hours.isOpen ? (
                    <>
                      <Clock className="w-3 h-3 text-gray-500" />
                      <span className="text-sm text-gray-600">
                        {formatTime(hours.openTime)} -{" "}
                        {formatTime(hours.closeTime)}
                      </span>
                    </>
                  ) : (
                    <span className="text-sm text-red-600">Closed</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Bottom Buttons */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4">
        <div className="flex space-x-3">
          <a
            className="flex-1 bg-gray-100 text-gray-700 py-3 rounded-lg font-semibold flex items-center justify-center space-x-2 hover:bg-gray-200 transition-colors"
            href={url}
            target="_blank"
            rel="noreferrer"
          >
            <Navigation className="w-4 h-4" />
            <span>Get Directions</span>
          </a>
          <button
            onClick={handleBookSlot}
            className="flex-1 bg-[#00897B] text-white py-3 rounded-lg font-semibold hover:bg-[#00796B] transition-colors"
          >
            Book a Slot
          </button>
        </div>
      </div>
    </div>
  );
};

export default TurfDetails;
