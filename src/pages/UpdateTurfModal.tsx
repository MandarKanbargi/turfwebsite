"use client";

import type React from "react";
import { useState, useEffect } from "react";
import {
  X,
  MapPin,
  Phone,
  Loader2,
  Mail,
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

// Pricing Shift Interface
interface PricingShift {
  id?: string;
  shiftName: string;
  startTime: number; // in minutes from midnight
  endTime: number; // in minutes from midnight
  pricePerSlot: string;
  isActive: boolean;
}

// Social Media Links Interface
interface SocialMediaLinks {
  instagram: string;
}

// Updated Turf Interface to match your addturf form
interface Turf {
  id: string;
  name: string;
  address: string;
  description: string;
  latitude: number;
  longitude: number;
  email: string;
  phone: string;
  slotDurationMinutes: number;
  capacity: number;
  operatingStartTime: number; // in minutes from midnight
  operatingEndTime: number; // in minutes from midnight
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

// Available amenities matching your addturf form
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

// Default pricing shifts
const defaultPricingShifts: PricingShift[] = [
  {
    shiftName: "morning",
    startTime: 360, // 6:00 AM
    endTime: 660, // 11:00 AM
    pricePerSlot: "150.0",
    isActive: true,
  },
  {
    shiftName: "afternoon",
    startTime: 660, // 11:00 AM
    endTime: 1020, // 5:00 PM
    pricePerSlot: "200.0",
    isActive: true,
  },
  {
    shiftName: "evening",
    startTime: 1020, // 5:00 PM
    endTime: 1440, // 12:00 AM
    pricePerSlot: "300.0",
    isActive: true,
  },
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
    latitude: "",
    longitude: "",
    email: "",
    phone: "",
    slotDurationMinutes: 60,
    capacity: 14,
    operatingStartTime: 360, // 6:00 AM in minutes
    operatingEndTime: 1440, // 12:00 AM in minutes
    pricingShifts: defaultPricingShifts,
    amenities: [] as string[],
    socialMediaLinks: {
      instagram: "",
    },
    isVerified: false,
    isActive: true,
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Helper functions for time conversion
  const minutesToTime = (minutes: number): string => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours.toString().padStart(2, "0")}:${mins
      .toString()
      .padStart(2, "0")}`;
  };

  const timeToMinutes = (time: string): number => {
    const [hours, minutes] = time.split(":").map(Number);
    return hours * 60 + minutes;
  };

  // Prefill form when turf data changes
  useEffect(() => {
    if (turf) {
      setFormData({
        name: turf.name || "",
        address: turf.address || "",
        description: turf.description || "",
        latitude: turf.latitude?.toString() || "",
        longitude: turf.longitude?.toString() || "",
        email: turf.email || "",
        phone: turf.phone?.toString() || "",
        slotDurationMinutes: turf.slotDurationMinutes || 60,
        capacity: turf.capacity || 14,
        operatingStartTime: turf.operatingStartTime || 360,
        operatingEndTime: turf.operatingEndTime || 1440,
        pricingShifts:
          turf.pricingShifts?.length > 0
            ? turf.pricingShifts
            : defaultPricingShifts,
        amenities: turf.amenities || [],
        socialMediaLinks: {
          instagram: turf.socialMediaLinks?.instagram || "",
        },
        isVerified: turf.isVerified || false,
        isActive: turf.isActive !== undefined ? turf.isActive : true,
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

  const handlePricingShiftChange = (
    index: number,
    field: string,
    value: any
  ) => {
    setFormData((prev) => ({
      ...prev,
      pricingShifts: prev.pricingShifts.map((shift, i) =>
        i === index ? { ...shift, [field]: value } : shift
      ),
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

  // Form validation function
  const validateForm = () => {
    const errors: string[] = [];

    if (!formData.name.trim()) errors.push("Turf name is required.");
    if (!formData.address.trim()) errors.push("Address is required.");
    if (!formData.description.trim()) errors.push("Description is required.");
    if (!formData.email.trim()) {
      errors.push("Email is required.");
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errors.push("Invalid email format.");
    }
    if (!formData.phone.trim()) {
      errors.push("Phone number is required.");
    } else if (!/^\d{10,15}$/.test(formData.phone.replace(/\D/g, ""))) {
      errors.push("Phone number must be 10-15 digits.");
    }

    // Validate coordinates
    if (!formData.latitude || isNaN(Number(formData.latitude))) {
      errors.push("Valid latitude is required.");
    }
    if (!formData.longitude || isNaN(Number(formData.longitude))) {
      errors.push("Valid longitude is required.");
    }

    // Validate slot duration and capacity
    if (!formData.slotDurationMinutes || formData.slotDurationMinutes <= 0) {
      errors.push("Slot duration must be greater than 0.");
    }
    if (!formData.capacity || formData.capacity <= 0) {
      errors.push("Capacity must be greater than 0.");
    }

    // Validate operating hours
    if (formData.operatingStartTime >= formData.operatingEndTime) {
      errors.push("Operating start time must be before end time.");
    }

    // Validate active pricing shifts
    const activeShifts = formData.pricingShifts.filter(
      (shift) => shift.isActive
    );
    activeShifts.forEach((shift) => {
      if (shift.startTime >= shift.endTime) {
        errors.push(
          `${shift.shiftName} shift: start time must be before end time.`
        );
      }
      if (!shift.pricePerSlot || isNaN(Number(shift.pricePerSlot))) {
        errors.push(`${shift.shiftName} shift: valid price is required.`);
      }
    });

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
      // Prepare request body with proper type conversions
      const requestBody = {
        name: formData.name.trim(),
        address: formData.address.trim(),
        description: formData.description.trim(),
        latitude: formData.latitude,
        longitude: formData.longitude,
        email: formData.email.trim(),
        phone: formData.phone.replace(/\D/g, ""),
        slotDurationMinutes: formData.slotDurationMinutes,
        capacity: formData.capacity,
        operatingStartTime: formData.operatingStartTime,
        operatingEndTime: formData.operatingEndTime,
        pricingShifts: formData.pricingShifts.filter((shift) => shift.isActive),
        amenities: formData.amenities,
        socialMediaLinks: formData.socialMediaLinks,
        isVerified: formData.isVerified,
        isActive: formData.isActive,
      };

      console.log("Updating turf with ID:", turf.id);
      console.log("Final Request body:", requestBody);

      const response = await fetch(
        `https://temp-backend-production-5e2e.up.railway.app/api/v1/turfs/${turf.id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
          body: JSON.stringify(requestBody),
        }
      );

      if (!response.ok) {
        let errorMessage = "Failed to update turf.";
        try {
          const errorData = await response.json();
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
          console.error("Failed to parse error response JSON:", jsonError);
        }
        throw new Error(errorMessage);
      }

      const responseData = await response.json();
      console.log("Update response:", responseData);

      // Update the turf object for the parent component
      const updatedTurf: Turf = {
        ...turf,
        name: formData.name.trim(),
        address: formData.address.trim(),
        description: formData.description.trim(),
        latitude: Number.parseFloat(formData.latitude),
        longitude: Number.parseFloat(formData.longitude),
        email: formData.email.trim(),
        phone: formData.phone.replace(/\D/g, ""),
        slotDurationMinutes: formData.slotDurationMinutes,
        capacity: formData.capacity,
        operatingStartTime: formData.operatingStartTime,
        operatingEndTime: formData.operatingEndTime,
        pricingShifts: formData.pricingShifts,
        amenities: formData.amenities,
        socialMediaLinks: formData.socialMediaLinks,
        isVerified: formData.isVerified,
        isActive: formData.isActive,
      };

      onUpdate(updatedTurf);
      onClose();
      console.log("Turf updated successfully:", updatedTurf);
    } catch (error) {
      console.error("Failed to update turf:", error);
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

    // Check for changes in all fields
    const hasChanges =
      formData.name !== turf.name ||
      formData.address !== turf.address ||
      formData.description !== turf.description ||
      formData.latitude !== turf.latitude.toString() ||
      formData.longitude !== turf.longitude.toString() ||
      formData.email !== turf.email ||
      formData.phone !== turf.phone.toString() ||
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
      <div className="bg-white rounded-lg shadow-xl max-w-5xl w-full max-h-[90vh] overflow-y-auto">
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
        <form onSubmit={handleSubmit} className="p-2 space-y-6">
          {error && (
            <div className="p-4 bg-red-50 border border-red-200 rounded-md">
              <p className="text-red-700 text-sm">{error}</p>
            </div>
          )}

          {/* Basic Information */}
          <div className="bg-gray-50 rounded-lg p-4">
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
                  rows={4}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-100"
                  placeholder="Describe your turf..."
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

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="latitude"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Latitude *
                  </label>
                  <input
                    type="text"
                    id="latitude"
                    value={formData.latitude}
                    onChange={(e) =>
                      handleInputChange("latitude", e.target.value)
                    }
                    required
                    disabled={loading}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-100"
                    placeholder="19.076090"
                  />
                </div>
                <div>
                  <label
                    htmlFor="longitude"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Longitude *
                  </label>
                  <input
                    type="text"
                    id="longitude"
                    value={formData.longitude}
                    onChange={(e) =>
                      handleInputChange("longitude", e.target.value)
                    }
                    required
                    disabled={loading}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-100"
                    placeholder="72.877426"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Contact Information */}
          <div className="bg-gray-50 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Contact Information
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="phone"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Phone Number *
                </label>
                <div className="relative">
                  <Phone className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <input
                    type="text"
                    id="phone"
                    value={formData.phone}
                    onChange={(e) => handleInputChange("phone", e.target.value)}
                    required
                    disabled={loading}
                    className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-100"
                    placeholder="+919876543210"
                  />
                </div>
              </div>
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Email Address *
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <input
                    type="email"
                    id="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange("email", e.target.value)}
                    required
                    disabled={loading}
                    className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-100"
                    placeholder="contact@example.com"
                  />
                </div>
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
          <div className="bg-gray-50 rounded-lg p-3">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 p-1">
              Overall Operating Hours
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="operatingStartTime"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Start Time *
                </label>
                <div className="relative">
                  <Clock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <input
                    type="time"
                    id="operatingStartTime"
                    value={minutesToTime(formData.operatingStartTime)}
                    onChange={(e) =>
                      handleInputChange(
                        "operatingStartTime",
                        timeToMinutes(e.target.value)
                      )
                    }
                    required
                    disabled={loading}
                    className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-100"
                  />
                </div>
              </div>
              <div>
                <label
                  htmlFor="operatingEndTime"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  End Time *
                </label>
                <div className="relative">
                  <Clock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <input
                    type="time"
                    id="operatingEndTime"
                    value={minutesToTime(formData.operatingEndTime)}
                    onChange={(e) =>
                      handleInputChange(
                        "operatingEndTime",
                        timeToMinutes(e.target.value)
                      )
                    }
                    required
                    disabled={loading}
                    className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-100"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Pricing Shifts */}
          <div className="bg-gray-50 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Pricing Shifts
            </h3>
            <div className="space-y-4">
              {formData.pricingShifts.map((shift, index) => (
                <div
                  key={shift.shiftName}
                  className="border border-gray-200 rounded-md p-4 bg-white"
                >
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="text-md font-semibold text-gray-800 capitalize">
                      {shift.shiftName}
                    </h4>
                    <div className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        id={`shift-active-${shift.shiftName}`}
                        checked={shift.isActive}
                        onChange={(e) =>
                          handlePricingShiftChange(
                            index,
                            "isActive",
                            e.target.checked
                          )
                        }
                        disabled={loading}
                        className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                      />
                      <label
                        htmlFor={`shift-active-${shift.shiftName}`}
                        className="text-sm font-medium text-gray-700"
                      >
                        Active
                      </label>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Start Time
                      </label>
                      <div className="relative">
                        <Clock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                        <input
                          type="time"
                          value={minutesToTime(shift.startTime)}
                          onChange={(e) =>
                            handlePricingShiftChange(
                              index,
                              "startTime",
                              timeToMinutes(e.target.value)
                            )
                          }
                          disabled={!shift.isActive || loading}
                          className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-100"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        End Time
                      </label>
                      <div className="relative">
                        <Clock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                        <input
                          type="time"
                          value={minutesToTime(shift.endTime)}
                          onChange={(e) =>
                            handlePricingShiftChange(
                              index,
                              "endTime",
                              timeToMinutes(e.target.value)
                            )
                          }
                          disabled={!shift.isActive || loading}
                          className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-100"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Price Per Slot
                      </label>
                      <div className="relative">
                        <span className="absolute left-3 top-3 h-4 w-4 text-gray-400">
                          $
                        </span>
                        <input
                          type="text"
                          value={shift.pricePerSlot}
                          onChange={(e) =>
                            handlePricingShiftChange(
                              index,
                              "pricePerSlot",
                              e.target.value
                            )
                          }
                          disabled={!shift.isActive || loading}
                          className="w-full pl-8 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-100"
                          placeholder="e.g., 200.0"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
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

          {/* Status Settings */}
          <div className="bg-gray-50 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Status Settings
            </h3>
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  id="isActive"
                  checked={formData.isActive}
                  onChange={(e) =>
                    handleInputChange("isActive", e.target.checked)
                  }
                  disabled={loading}
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
                <label
                  htmlFor="isActive"
                  className="text-sm font-medium text-gray-700"
                >
                  Active (Available for booking)
                </label>
              </div>
              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  id="isVerified"
                  checked={formData.isVerified}
                  onChange={(e) =>
                    handleInputChange("isVerified", e.target.checked)
                  }
                  disabled={loading}
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
                <label
                  htmlFor="isVerified"
                  className="text-sm font-medium text-gray-700"
                >
                  Verified
                </label>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 pt-6 border-t border-gray-200">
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
              className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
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
