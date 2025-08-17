"use client";

import type React from "react";
import { useState, useEffect } from "react";
import {
  X,
  MapPin,
  Loader2,
  Clock,
  Users,
  Instagram,
  Wifi,
  Car,
  Utensils,
  Shirt,
  Coffee,
  Gamepad2,
  Bath,
  Heart,
  Zap,
  Droplets,
  Home,
} from "lucide-react";

interface PricingShift {
  id?: string;
  shiftName: string;
  startTime: number;
  endTime: number;
  pricePerSlot: string;
  isActive: boolean;
}

interface SocialMediaLinks {
  instagram: string;
}

interface Turf {
  id: string;
  name: string;
  address: string;
  description: string;
  slotDurationMinutes: number;
  capacity: number;
  operatingStartTime: number;
  operatingEndTime: number;
  pricingShifts: PricingShift[];
  amenities: string[];
  socialMediaLinks: SocialMediaLinks;
  isVerified: boolean;
  isActive: boolean;
}

interface UpdateTurfModalProps {
  isOpen: boolean;
  onClose: () => void;
  turf: Turf | null;
  onUpdate: (updatedTurf: Turf) => void;
}

// Available amenities
const availableAmenities = [
  { id: "wifi", label: "Wi-Fi", icon: Wifi },
  { id: "parking", label: "Parking", icon: Car },
  { id: "cafeteria", label: "Cafeteria", icon: Utensils },
  { id: "changing-room", label: "Changing Room", icon: Shirt },
  { id: "refreshments", label: "Refreshments", icon: Coffee },
  { id: "equipment-rental", label: "Equipment Rental", icon: Gamepad2 },
  { id: "restrooms", label: "Restrooms", icon: Bath },
  { id: "first-aid", label: "First Aid", icon: Heart },
  { id: "lighting", label: "Floodlights", icon: Zap },
  { id: "water-facility", label: "Water Facility", icon: Droplets },
  { id: "locker-room", label: "Locker Room", icon: Home },
];

const UpdateTurfModal = ({
  isOpen,
  onClose,
  turf,
  onUpdate,
}: UpdateTurfModalProps) => {
  const [formData, setFormData] = useState({
    name: "",
    address: "",
    description: "",
    slotDurationMinutes: 60,
    capacity: 14,
    operatingStartTime: 0,
    operatingEndTime: 0,
    pricingShifts: [] as PricingShift[],
    amenities: [] as string[],
    socialMediaLinks: {
      instagram: "",
    },
    isVerified: false,
    isActive: true,
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (turf) {
      setFormData({
        name: turf.name || "",
        address: turf.address || "",
        description: turf.description || "",
        slotDurationMinutes: turf.slotDurationMinutes || 60,
        capacity: turf.capacity || 14,
        operatingStartTime: turf.operatingStartTime || 0,
        operatingEndTime: turf.operatingEndTime || 0,
        pricingShifts: turf.pricingShifts || [],
        amenities: turf.amenities || [],
        socialMediaLinks: {
          instagram: turf.socialMediaLinks?.instagram || "",
        },
        isVerified: turf.isVerified || false,
        isActive: turf.isActive || true,
      });
      setError(null);
    }
  }, [turf]);

  // Clear error when form data changes
  useEffect(() => {
    if (error) {
      setError(null);
    }
  }, [formData]);

  const handleInputChange = (field: string, value: any) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleAmenityToggle = (amenityId: string) => {
    setFormData((prev) => ({
      ...prev,
      amenities: prev.amenities.includes(amenityId)
        ? prev.amenities.filter((id) => id !== amenityId)
        : [...prev.amenities, amenityId],
    }));
  };

  const handleSocialMediaChange = (platform: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      socialMediaLinks: {
        ...prev.socialMediaLinks,
        [platform]: value,
      },
    }));
  };

  const validateForm = () => {
    const errors: string[] = [];

    if (!formData.name.trim()) errors.push("Turf name is required.");
    if (!formData.address.trim()) errors.push("Address is required.");
    if (!formData.description.trim()) errors.push("Description is required.");

    // Validate slot duration and capacity
    if (!formData.slotDurationMinutes || formData.slotDurationMinutes <= 0) {
      errors.push("Slot duration must be greater than 0.");
    }
    if (!formData.capacity || formData.capacity <= 0) {
      errors.push("Capacity must be greater than 0.");
    }

    // Validate operating hours
    if (!formData.operatingStartTime || formData.operatingStartTime < 0) {
      errors.push("Operating start time must be greater than or equal to 0.");
    }
    if (!formData.operatingEndTime || formData.operatingEndTime > 24) {
      errors.push("Operating end time must be less than or equal to 24.");
    }

    return errors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!turf) {
      setError("No turf selected for update.");
      return;
    }

    const validationErrors = validateForm();
    if (validationErrors.length > 0) {
      setError(validationErrors.join(" "));
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const requestBody = {
        name: formData.name.trim(),
        address: formData.address.trim(),
        description: formData.description.trim(),
        slotDurationMinutes: Number(formData.slotDurationMinutes),
        capacity: Number(formData.capacity),
        operatingStartTime: Number(formData.operatingStartTime),
        operatingEndTime: Number(formData.operatingEndTime),
        pricingShifts: formData.pricingShifts,
        amenities: formData.amenities,
        socialMediaLinks: formData.socialMediaLinks,
        isVerified: formData.isVerified,
        isActive: formData.isActive,
      };

      console.log("[v0] Submitting turf update:", requestBody);

      const response = await fetch(
        `https://play-arena-app-production.up.railway.app/v1/turfs/${turf.id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
          body: JSON.stringify(requestBody),
        }
      );

      console.log("[v0] Response status:", response.status);

      if (!response.ok) {
        let errorMessage = "Failed to update turf.";
        try {
          const errorData = await response.json();
          console.log("[v0] Error response:", errorData);

          if (errorData && errorData.error && errorData.error.message) {
            try {
              const zodErrors = JSON.parse(errorData.error.message);
              if (Array.isArray(zodErrors) && zodErrors.length > 0) {
                errorMessage =
                  "Validation Error: " +
                  zodErrors
                    .map((err) => `${err.path.join(".")} ${err.message}`)
                    .join("; ");
              } else {
                errorMessage = errorData.error.message;
              }
            } catch {
              errorMessage = errorData.error.message;
            }
          } else if (errorData && errorData.message) {
            errorMessage = errorData.message;
          }
        } catch (jsonError) {
          console.error("[v0] Failed to parse error response JSON:", jsonError);
        }
        throw new Error(errorMessage);
      }

      const responseData = await response.json();
      console.log("[v0] Update successful:", responseData);

      const updatedTurf: Turf = {
        ...turf,
        name: formData.name.trim(),
        address: formData.address.trim(),
        description: formData.description.trim(),
        slotDurationMinutes: Number(formData.slotDurationMinutes),
        capacity: Number(formData.capacity),
        operatingStartTime: Number(formData.operatingStartTime),
        operatingEndTime: Number(formData.operatingEndTime),
        pricingShifts: formData.pricingShifts,
        amenities: formData.amenities,
        socialMediaLinks: formData.socialMediaLinks,
        isVerified: formData.isVerified,
        isActive: formData.isActive,
      };

      onUpdate(updatedTurf);
      onClose();
      console.log("[v0] Turf updated successfully:", updatedTurf);
    } catch (error) {
      console.error("[v0] Failed to update turf:", error);
      if (error instanceof TypeError && error.message.includes("fetch")) {
        setError("Network error. Please check your internet connection.");
      } else if (error instanceof Error) {
        setError(error.message);
      } else {
        setError("An unexpected error occurred. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    if (!turf) {
      onClose();
      return;
    }

    const hasChanges =
      formData.name !== turf.name ||
      formData.address !== turf.address ||
      formData.description !== turf.description ||
      formData.slotDurationMinutes !== turf.slotDurationMinutes ||
      formData.capacity !== turf.capacity ||
      formData.operatingStartTime !== turf.operatingStartTime ||
      formData.operatingEndTime !== turf.operatingEndTime ||
      JSON.stringify(formData.pricingShifts) !==
        JSON.stringify(turf.pricingShifts) ||
      JSON.stringify(formData.amenities) !== JSON.stringify(turf.amenities) ||
      formData.socialMediaLinks.instagram !==
        (turf.socialMediaLinks?.instagram || "") ||
      formData.isVerified !== turf.isVerified ||
      formData.isActive !== turf.isActive;

    if (hasChanges && !loading) {
      const confirmClose = window.confirm(
        "You have unsaved changes. Are you sure you want to close?"
      );
      if (!confirmClose) return;
    }

    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-white bg-opacity-50 flex items-center justify-center z-50 p-2">
      <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200 sticky top-0 bg-white z-10">
          <div>
            <h2 className="text-xl font-semibold text-gray-900">Update Turf</h2>
            <p className="text-sm text-gray-600">Edit turf information</p>
          </div>
          <button
            onClick={handleClose}
            disabled={loading}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors disabled:opacity-50"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {error && (
            <div className="p-4 bg-red-50 border border-red-200 rounded-md">
              <p className="text-red-700 text-sm">{error}</p>
            </div>
          )}

          {/* Basic Information */}
          <div className="bg-gray-50 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Basic Information
            </h3>
            <div className="space-y-4">
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Turf Name *
                </label>
                <input
                  type="text"
                  id="name"
                  value={formData.name}
                  onChange={(e) => handleInputChange("name", e.target.value)}
                  required
                  disabled={loading}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-100"
                  placeholder="Enter turf name"
                />
              </div>

              <div>
                <label
                  htmlFor="address"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Address *
                </label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <input
                    type="text"
                    id="address"
                    value={formData.address}
                    onChange={(e) =>
                      handleInputChange("address", e.target.value)
                    }
                    required
                    disabled={loading}
                    className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-100"
                    placeholder="Enter full address"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="description"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Description *
                </label>
                <textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) =>
                    handleInputChange("description", e.target.value)
                  }
                  required
                  disabled={loading}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-100"
                  placeholder="Enter turf description"
                />
              </div>
            </div>
          </div>

          {/* Slot Duration & Capacity */}
          <div className="bg-gray-50 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Slot Duration & Capacity
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="slotDurationMinutes"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Slot Duration (minutes) *
                </label>
                <div className="relative">
                  <Clock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <input
                    type="number"
                    id="slotDurationMinutes"
                    value={formData.slotDurationMinutes}
                    onChange={(e) =>
                      handleInputChange(
                        "slotDurationMinutes",
                        Number(e.target.value)
                      )
                    }
                    required
                    disabled={loading}
                    className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-100"
                    placeholder="60"
                  />
                </div>
              </div>
              <div>
                <label
                  htmlFor="capacity"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Capacity (players) *
                </label>
                <div className="relative">
                  <Users className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <input
                    type="number"
                    id="capacity"
                    value={formData.capacity}
                    onChange={(e) =>
                      handleInputChange("capacity", Number(e.target.value))
                    }
                    required
                    disabled={loading}
                    className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-100"
                    placeholder="14"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Operating Hours */}
          <div className="bg-gray-50 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Operating Hours
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="operatingStartTime"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Start Time (24h format) *
                </label>
                <div className="relative">
                  <Clock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <input
                    type="number"
                    id="operatingStartTime"
                    value={formData.operatingStartTime}
                    onChange={(e) =>
                      handleInputChange(
                        "operatingStartTime",
                        Number(e.target.value)
                      )
                    }
                    required
                    disabled={loading}
                    className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-100"
                    placeholder="0"
                  />
                </div>
              </div>
              <div>
                <label
                  htmlFor="operatingEndTime"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  End Time (24h format) *
                </label>
                <div className="relative">
                  <Clock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <input
                    type="number"
                    id="operatingEndTime"
                    value={formData.operatingEndTime}
                    onChange={(e) =>
                      handleInputChange(
                        "operatingEndTime",
                        Number(e.target.value)
                      )
                    }
                    required
                    disabled={loading}
                    className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-100"
                    placeholder="24"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Amenities */}
          <div className="bg-gray-50 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Amenities
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {availableAmenities.map((amenity) => (
                <div key={amenity.id} className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    id={amenity.id}
                    checked={formData.amenities.includes(amenity.id)}
                    onChange={() => handleAmenityToggle(amenity.id)}
                    disabled={loading}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <amenity.icon className="h-4 w-4 text-gray-500" />
                  <label
                    htmlFor={amenity.id}
                    className="text-sm font-medium text-gray-700"
                  >
                    {amenity.label}
                  </label>
                </div>
              ))}
            </div>
          </div>

          {/* Social Media Links */}
          <div className="bg-gray-50 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Social Media Links
            </h3>
            <div>
              <label
                htmlFor="instagram"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Instagram
              </label>
              <div className="relative">
                <Instagram className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <input
                  type="url"
                  id="instagram"
                  value={formData.socialMediaLinks.instagram}
                  onChange={(e) =>
                    handleSocialMediaChange("instagram", e.target.value)
                  }
                  disabled={loading}
                  className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-100"
                  placeholder="https://instagram.com/username"
                />
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 pt-4 border-t border-gray-200">
            <button
              type="button"
              onClick={handleClose}
              disabled={loading}
              className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 px-4 py-2 bg-[#00796B] text-white rounded-md hover:bg-[#00695C] transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin mr-2" />
                  Updating...
                </>
              ) : (
                "Update Turf"
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UpdateTurfModal;
