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
  Toilet,
  ChevronLeft,
  ChevronRight,
  Facebook,
  Instagram,
  Twitter,
} from "lucide-react";
import { generateGoogleMapsUrl } from "@/utils/generateGoogleMapsUrl";

interface TurfData {
  id: number;
  name: string;
  address: string;
  description: string;
  rating: number;
  turfType: string;
  pricing: {
    morning: string;
    afternoon: string;
    evening: string;
  };
  mediaGallery: {
    id: string;
    turfId: string;
    mediaType: string;
    fileUrl: string;
    thumbnailUrl: string | null;
    displayOrder: number;
    isPrimary: boolean;
  }[];
  socialLinks: {
    facebook: string;
    instagram: string;
    twitter: string;
  };
  amenities: {
    name: string;
    available: boolean;
  }[];

  longitude: string;
  latitude: string;
}

// Amenity icons mapping
const amenityIcons: { [key: string]: any } = {
  "Free Parking": Car,
  Floodlights: Lightbulb,
  "Drinking Water": Droplet,
  Washroom: Toilet,
  "First Aid": Shield,
  "Free WiFi": Wifi,
};

const TurfDetails = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [turfData, setTurfData] = useState<TurfData | null>(null);
  const [loading, setLoading] = useState(true);
  const [url, setUrl] = useState("");
  console.log("url:", url);

  useEffect(() => {
    // Check if geolocation is supported
    if (!navigator.geolocation || !turfData) {
      return;
    }

    // Get current position
    navigator.geolocation.getCurrentPosition(
      (position) => {
        console.log(position);
        setUrl(
          generateGoogleMapsUrl({
            origin: {
              lat: position.coords.latitude,
              lng: position.coords.longitude,
            },
            destination: {
              lat: parseFloat(turfData.latitude),
              lng: parseFloat(turfData.longitude),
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
          `https://temp-backend-production-5e2e.up.railway.app/api/v1/turfs/${id}`
        );

        if (!response.ok) {
          throw new Error("Failed to fetch turf");
        }

        const data = await response.json();
        const raw = data.data;

        // Transform amenities
        const amenityMapping: { [key: string]: string } = {
          parking: "Free Parking",
          lights: "Floodlights",
          water: "Drinking Water",
          washroom: "Washroom",
          firstAid: "First Aid",
          wifi: "Free WiFi",
        };

        const amenities = (raw.amenities || []).map((a: string) => ({
          name: amenityMapping[a] || a,
          available: true,
        }));

        // Set the transformed data with amenities
        setTurfData({
          ...raw,
          amenities: amenities,
          mediaGallery: raw.mediaGallery || [], // Ensure mediaGallery is always an array
        });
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

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#00897B] mx-auto mb-2"></div>
          <p className="text-gray-700">Loading...</p>
        </div>
      </div>
    );
  }

  if (!turfData) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-xl font-semibold text-gray-800 mb-2">
            Turf not found
          </h2>
          <button
            onClick={() => navigate("/")}
            className="text-green-600 font-medium"
          >
            Go back to home
          </button>
        </div>
      </div>
    );
  }

  const nextImage = () => {
    if (!turfData?.mediaGallery?.length) return;
    setCurrentImageIndex((prev) => (prev + 1) % turfData.mediaGallery.length);
  };

  const prevImage = () => {
    if (!turfData?.mediaGallery?.length) return;
    setCurrentImageIndex(
      (prev) =>
        (prev - 1 + turfData.mediaGallery.length) % turfData.mediaGallery.length
    );
  };

  const handleBookSlot = () => {
    navigate(`/booking/${id}`);
  };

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
              turfData?.mediaGallery?.[currentImageIndex]?.fileUrl ||
              "/placeholder.svg"
            }
            alt={`${turfData?.name || "Turf"} view ${currentImageIndex + 1}`}
            className="w-full h-full object-cover"
          />

          {/* Only show navigation if there are multiple images */}
          {turfData?.mediaGallery && turfData.mediaGallery.length > 1 && (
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
                {turfData.mediaGallery.map((_, index) => (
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
      <div className="bg-white mx-4 mt-4 rounded-xl shadow-sm p-4">
        <div className="flex justify-between items-center mb-2 mt-2">
          <h2 className="text-xl font-bold text-gray-800 mb-2">
            {turfData?.name || "N/A"}
          </h2>
          <div className="flex space-x-4">
            <a
              href={turfData?.socialLinks?.facebook || "#"}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Facebook className="w-5 h-5 text-[#3b5998]" />
            </a>
            <a
              href={turfData?.socialLinks?.instagram || "#"}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Instagram className="w-5 h-5 text-[#E1306C]" />
            </a>
            <a
              href={turfData?.socialLinks?.twitter || "#"}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Twitter className="w-5 h-5 text-[#1DA1F2]" />
            </a>
          </div>
        </div>

        <div className="flex items-center space-x-4 mb-3">
          <div className="flex items-center space-x-1">
            <Star className="w-4 h-4 text-yellow-400 fill-current" />
            <span className="text-sm font-medium text-gray-700">
              {turfData?.rating ?? "N/A"}
            </span>
          </div>
          <span className="bg-green-100 text-green-700 text-xs px-2 py-1 rounded-full font-medium">
            {turfData?.turfType || "N/A"}
          </span>
        </div>

        <div className="flex items-start space-x-2 mb-4">
          <MapPin className="w-4 h-4 text-gray-500 mt-0.5" />
          <span className="text-sm text-gray-600 flex-1">
            {turfData?.address || "N/A"}
          </span>
        </div>

        <p className="text-gray-700 text-sm leading-relaxed">
          {turfData?.description || "No description available."}
        </p>
      </div>

      {/* Pricing */}
      <div className="bg-white mx-4 mt-4 rounded-xl shadow-sm p-4">
        <h3 className="text-lg font-semibold text-gray-800 mb-3">Pricing</h3>
        <div className="space-y-2">
          <div className="flex justify-between items-center py-2 border-b border-gray-100">
            <span className="text-sm text-gray-600">
              Morning (6 AM - 12 PM)
            </span>
            <span className="text-sm font-semibold text-[#00897B]">
              {(turfData?.pricing?.morning || "").split(" ")[0]}
            </span>
          </div>
          <div className="flex justify-between items-center py-2 border-b border-gray-100">
            <span className="text-sm text-gray-600">
              Afternoon (12 PM - 6 PM)
            </span>
            <span className="text-sm font-semibold text-[#00897B]">
              {(turfData?.pricing?.afternoon || "").split(" ")[0]}
            </span>
          </div>
          <div className="flex justify-between items-center py-2">
            <span className="text-sm text-gray-600">
              Evening (6 PM - 11 PM)
            </span>
            <span className="text-sm font-semibold text-[#00897B]">
              {(turfData?.pricing?.evening || "").split(" ")[0]}
            </span>
          </div>
        </div>
      </div>

      {/* Facilities */}
      <div className="bg-white mx-4 mt-4 rounded-xl shadow-sm p-4 mb-24">
        <h3 className="text-lg font-semibold text-gray-800 mb-3">Amenities</h3>
        <div className="grid grid-cols-2 gap-4">
          {(turfData?.amenities || []).map((facility, index) => {
            const Icon = amenityIcons[facility.name] || Shield;

            return (
              <div
                key={index}
                className={`flex items-center space-x-3 ${
                  !facility.available ? "opacity-50" : ""
                }`}
              >
                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                  <Icon className="w-5 h-5 text-green-700" />
                </div>
                <span className="text-sm text-gray-700 font-medium">
                  {facility.name}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Buttons */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4">
        <div className="flex space-x-3">
          <a
            className="flex-1 bg-gray-100 text-gray-700 py-3 rounded-lg font-semibold flex items-center justify-center space-x-2 hover:bg-gray-200 transition-colors"
            href={url}
            target="_blank"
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
