"use client";
import { useState, useEffect } from "react";
import type React from "react";

import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Plus,
  MapPin,
  Clock,
  Camera,
  Wifi,
  Car,
  Droplets,
  Lightbulb,
  Users,
  Shield,
  Phone,
  Mail,
  Instagram,
  X,
  Upload,
  CheckCircle,
  AlertCircle,
  GripVertical,
  Trash2,
} from "lucide-react";

interface PricingShift {
  id?: string; // Added to store the shift ID from the backend
  shiftName: "morning" | "afternoon" | "evening";
  startTime: number; // minutes from midnight
  endTime: number; // minutes from midnight
  pricePerSlot: string;
  isActive: boolean;
}

interface FormData {
  ownerId: string;
  name: string;
  description: string;
  address: string;
  latitude: string;
  longitude: string;
  phone: string;
  email: string;
  slotDurationMinutes: number;
  capacity: number;
  operatingStartTime: number; // Re-added for overall turf operating hours
  operatingEndTime: number; // Re-added for overall turf operating hours
  pricingShifts: PricingShift[];
  amenities: string[];
  socialMediaLinks: {
    instagram: string;
  };
  isActive: boolean;
  isVerified: boolean;
}

interface ImageUpload {
  file: File;
  isPrimary: boolean;
  status: "pending" | "uploading" | "success" | "error";
  error?: string;
  mediaId?: string;
  displayOrder?: number;
}

const AddTurf = () => {
  const navigate = useNavigate();
  const [hasExistingTurfs] = useState(false);
  const [isPublishing, setIsPublishing] = useState(false);
  const [selectedImages, setSelectedImages] = useState<ImageUpload[]>([]);
  const [uploadStatus, setUploadStatus] = useState<string>("");
  const [createdTurfId, setCreatedTurfId] = useState<string>("");
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);
  const [isReordering, setIsReordering] = useState(false);
  const [imagePreviewUrls, setImagePreviewUrls] = useState<string[]>([]);

  const [formData, setFormData] = useState<FormData>({
    ownerId: "5rFPmQRbNVJHHKgO8L0nNZwgQlbHENG2",
    name: "SkyPlay Arena",
    description:
      "Premium 7-a-side football turf with LED floodlights and quality turf grass.",
    address: "123 Main Street, Mumbai, MH",
    latitude: "19.076090",
    longitude: "72.877426",
    phone: "+919876543210",
    email: "contact@skyplayarena.com",
    slotDurationMinutes: 60,
    capacity: 14,
    operatingStartTime: 360, // Default to 6 AM
    operatingEndTime: 1380, // Default to 11 PM
    amenities: ["parking", "lights", "water", "washroom", "firstAid", "wifi"],
    socialMediaLinks: {
      instagram: "https://instagram.com/skyplayarena",
    },
    isActive: true,
    isVerified: true,
    // Default pricing shifts
    pricingShifts: [
      {
        shiftName: "morning",
        startTime: 360, // 6 AM
        endTime: 720, // 12 PM
        pricePerSlot: "200.0",
        isActive: true,
      },
      {
        shiftName: "afternoon",
        startTime: 720, // 12 PM
        endTime: 1080, // 6 PM
        pricePerSlot: "300.0",
        isActive: true,
      },
      {
        shiftName: "evening",
        startTime: 1080, // 6 PM
        endTime: 1440, // 12 AM (midnight)
        pricePerSlot: "400.0",
        isActive: true,
      },
    ],
  });

  const availableAmenities = [
    { id: "parking", label: "Parking", icon: Car },
    { id: "lights", label: "Floodlights", icon: Lightbulb },
    { id: "water", label: "Water", icon: Droplets },
    { id: "washroom", label: "Washroom", icon: Users },
    { id: "firstAid", label: "First Aid", icon: Shield },
    { id: "wifi", label: "WiFi", icon: Wifi },
  ];

  useEffect(() => {
    // Cleanup function to revoke all object URLs when component unmounts
    return () => {
      imagePreviewUrls.forEach((url) => {
        URL.revokeObjectURL(url);
      });
    };
  }, []);

  const handleInputChange = (field: keyof FormData, value: any) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handlePricingShiftChange = (
    index: number,
    field: keyof PricingShift,
    value: any
  ) => {
    setFormData((prev) => {
      const updatedShifts = [...prev.pricingShifts];
      updatedShifts[index] = {
        ...updatedShifts[index],
        [field]: value,
      };
      return {
        ...prev,
        pricingShifts: updatedShifts,
      };
    });
  };

  const handleAmenityToggle = (amenityId: string) => {
    setFormData((prev) => ({
      ...prev,
      amenities: prev.amenities.includes(amenityId)
        ? prev.amenities.filter((a) => a !== amenityId)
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

  // Image handling functions
  const handleImageSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (!files) return;

    const newImages: ImageUpload[] = Array.from(files).map((file, index) => ({
      file,
      isPrimary: selectedImages.length === 0 && index === 0,
      status: "pending" as const,
      displayOrder: selectedImages.length + index + 1,
    }));

    // Create preview URLs for new images
    const newPreviewUrls = Array.from(files).map((file) =>
      URL.createObjectURL(file)
    );

    setSelectedImages((prev) => [...prev, ...newImages]);
    setImagePreviewUrls((prev) => [...prev, ...newPreviewUrls]);
  };

  const removeImage = (index: number) => {
    setSelectedImages((prev) => {
      const updated = prev.filter((_, i) => i !== index);
      // If we removed the primary image, make the first remaining image primary
      if (updated.length > 0 && !updated.some((img) => img.isPrimary)) {
        updated[0].isPrimary = true;
      }
      // Update display orders
      return updated.map((img, i) => ({ ...img, displayOrder: i + 1 }));
    });

    // Clean up preview URLs
    setImagePreviewUrls((prev) => {
      const urlToRevoke = prev[index];
      if (urlToRevoke) {
        URL.revokeObjectURL(urlToRevoke);
      }
      return prev.filter((_, i) => i !== index);
    });
  };

  const togglePrimaryImage = (index: number) => {
    setSelectedImages((prev) =>
      prev.map((img, i) => ({
        ...img,
        isPrimary: i === index,
      }))
    );
  };

  // Drag and drop functions
  const handleDragStart = (e: React.DragEvent, index: number) => {
    setDraggedIndex(index);
    e.dataTransfer.effectAllowed = "move";
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
  };

  const handleDragEnter = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent, dropIndex: number) => {
    e.preventDefault();

    if (draggedIndex === null || draggedIndex === dropIndex) {
      setDraggedIndex(null);
      return;
    }

    const newImages = [...selectedImages];
    const newPreviewUrls = [...imagePreviewUrls];

    const draggedImage = newImages[draggedIndex];
    const draggedPreviewUrl = newPreviewUrls[draggedIndex];

    // Remove dragged items
    newImages.splice(draggedIndex, 1);
    newPreviewUrls.splice(draggedIndex, 1);

    // Insert at new position
    newImages.splice(dropIndex, 0, draggedImage);
    newPreviewUrls.splice(dropIndex, 0, draggedPreviewUrl);

    // Update display orders
    const updatedImages = newImages.map((img, index) => ({
      ...img,
      displayOrder: index + 1,
    }));

    setSelectedImages(updatedImages);
    setImagePreviewUrls(newPreviewUrls);
    setDraggedIndex(null);

    // If images are already uploaded, sync with server
    const uploadedImages = updatedImages.filter(
      (img) => img.status === "success" && img.mediaId
    );
    if (uploadedImages.length > 0 && createdTurfId) {
      reorderImagesOnServer(createdTurfId, updatedImages);
    }
  };

  const reorderImagesOnServer = async (
    turfId: string,
    images: ImageUpload[]
  ) => {
    setIsReordering(true);

    try {
      const uploadedImages = images.filter(
        (img) => img.status === "success" && img.mediaId
      );

      if (uploadedImages.length === 0) {
        return;
      }

      const mediaOrder = uploadedImages.map((img, index) => ({
        mediaId: img.mediaId!,
        displayOrder: index + 1,
      }));

      const response = await fetch(
        `https://temp-backend-production-5e2e.up.railway.app/api/v1/turfs/${turfId}/media/reorder`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ mediaOrder }),
          credentials: "include",
        }
      );

      if (!response.ok) {
        throw new Error(`Failed to reorder images: ${response.statusText}`);
      }

      setUploadStatus("Images reordered successfully");

      // Clear status after 3 seconds
      setTimeout(() => {
        setUploadStatus("");
      }, 3000);
    } catch (error) {
      console.error("Image reorder error:", error);
      setUploadStatus(
        `Failed to reorder images: ${
          error instanceof Error ? error.message : "Unknown error"
        }`
      );
    } finally {
      setIsReordering(false);
    }
  };

  const uploadImages = async (turfId: string) => {
    if (selectedImages.length === 0) return;

    setUploadStatus("Uploading images...");

    for (let i = 0; i < selectedImages.length; i++) {
      const imageUpload = selectedImages[i];

      // Update status to uploading
      setSelectedImages((prev) =>
        prev.map((img, idx) =>
          idx === i ? { ...img, status: "uploading" } : img
        )
      );

      try {
        const formData = new FormData();
        formData.append("file", imageUpload.file);
        formData.append("mediaType", "image");
        formData.append("isPrimary", imageUpload.isPrimary.toString());

        const response = await fetch(
          `https://temp-backend-production-5e2e.up.railway.app/api/v1/turfs/${turfId}/media`,
          {
            method: "POST",
            body: formData,
            credentials: "include",
          }
        );

        if (!response.ok) {
          throw new Error(`Failed to upload image: ${response.statusText}`);
        }

        const uploadResult = await response.json();
        const mediaId =
          uploadResult.id || uploadResult.mediaId || uploadResult._id;

        // Update status to success and store mediaId
        setSelectedImages((prev) =>
          prev.map((img, idx) =>
            idx === i ? { ...img, status: "success", mediaId } : img
          )
        );
      } catch (error) {
        console.error("Image upload error:", error);
        // Update status to error
        setSelectedImages((prev) =>
          prev.map((img, idx) =>
            idx === i
              ? {
                  ...img,
                  status: "error",
                  error:
                    error instanceof Error ? error.message : "Upload failed",
                }
              : img
          )
        );
      }
    }

    const successCount = selectedImages.filter(
      (img) => img.status === "success"
    ).length;
    const errorCount = selectedImages.filter(
      (img) => img.status === "error"
    ).length;

    if (errorCount === 0) {
      setUploadStatus(`Successfully uploaded ${successCount} image(s)`);
    } else {
      setUploadStatus(
        `Uploaded ${successCount} image(s), ${errorCount} failed`
      );
    }
  };

  const deleteImage = async (
    turfId: string,
    mediaId: string,
    imageIndex: number
  ) => {
    try {
      const response = await fetch(
        `https://temp-backend-production-5e2e.up.railway.app/api/v1/turfs/${turfId}/media/${mediaId}`,
        {
          method: "DELETE",
          credentials: "include",
        }
      );

      if (!response.ok) {
        throw new Error(`Failed to delete image: ${response.statusText}`);
      }

      // Clean up preview URL
      const urlToRevoke = imagePreviewUrls[imageIndex];
      if (urlToRevoke) {
        URL.revokeObjectURL(urlToRevoke);
      }

      // Remove the image from the local state and update display orders
      setSelectedImages((prev) => {
        const updated = prev.filter((_, index) => index !== imageIndex);
        return updated.map((img, index) => ({
          ...img,
          displayOrder: index + 1,
        }));
      });

      // Remove preview URL
      setImagePreviewUrls((prev) =>
        prev.filter((_, index) => index !== imageIndex)
      );

      setUploadStatus("Image deleted successfully");
    } catch (error) {
      console.error("Image deletion error:", error);
      setUploadStatus(
        `Failed to delete image: ${
          error instanceof Error ? error.message : "Unknown error"
        }`
      );
    }
  };

  const deletePricingShift = async (
    turfId: string,
    shiftId: string,
    shiftIndex: number
  ) => {
    if (
      !window.confirm("Are you sure you want to delete this pricing shift?")
    ) {
      return;
    }

    try {
      const response = await fetch(
        `https://temp-backend-production-5e2e.up.railway.app/api/v1/turfs/${turfId}/pricing-shifts/${shiftId}`,
        {
          method: "DELETE",
          credentials: "include",
        }
      );

      if (!response.ok) {
        throw new Error(
          `Failed to delete pricing shift: ${response.statusText}`
        );
      }

      setFormData((prev) => ({
        ...prev,
        pricingShifts: prev.pricingShifts.filter(
          (_, index) => index !== shiftIndex
        ),
      }));

      setUploadStatus("Pricing shift deleted successfully");
    } catch (error) {
      console.error("Pricing shift deletion error:", error);
      setUploadStatus(
        `Failed to delete pricing shift: ${
          error instanceof Error ? error.message : "Unknown error"
        }`
      );
    }
  };

  // Convert minutes to HH:MM format for display
  const minutesToTime = (minutes: number) => {
    if (minutes === 1440) {
      return "00:00"; // HTML time input doesn't support 24:00, so use 00:00
    }
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours.toString().padStart(2, "0")}:${mins
      .toString()
      .padStart(2, "0")}`;
  };

  // Convert HH:MM format to minutes
  const timeToMinutes = (time: string) => {
    const [hours, minutes] = time.split(":").map(Number);
    if (hours === 0 && minutes === 0) {
      return 1440; // Treat 00:00 as midnight (end of day)
    }
    return hours * 60 + minutes;
  };

  const validateForm = () => {
    const requiredFields = {
      name: formData.name,
      description: formData.description,
      address: formData.address,
      phone: formData.phone,
      email: formData.email,
      latitude: formData.latitude,
      longitude: formData.longitude,
    };

    for (const [field, value] of Object.entries(requiredFields)) {
      if (!value || (typeof value === "string" && value.trim() === "")) {
        throw new Error(`${field} is required`);
      }
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      throw new Error("Please enter a valid email address");
    }

    // Validate phone format (basic check)
    if (formData.phone.length < 10) {
      throw new Error("Please enter a valid phone number");
    }

    // Validate coordinates (convert to number for validation)
    const lat = Number.parseFloat(formData.latitude);
    const lng = Number.parseFloat(formData.longitude);
    if (isNaN(lat) || lat < -90 || lat > 90) {
      throw new Error("Latitude must be a valid number between -90 and 90");
    }
    if (isNaN(lng) || lng < -180 || lng > 180) {
      throw new Error("Longitude must be a valid number between -180 and 180");
    }

    // Validate overall operating hours
    if (formData.operatingStartTime >= formData.operatingEndTime) {
      throw new Error("Overall Start Time must be before End Time.");
    }
    if (formData.operatingStartTime < 360 || formData.operatingEndTime > 1440) {
      throw new Error(
        "Overall operating times must be between 06:00 AM and 12:00 AM."
      );
    }

    // Validate pricing shifts
    for (const shift of formData.pricingShifts) {
      if (shift.isActive) {
        if (shift.startTime >= shift.endTime) {
          throw new Error(
            `For ${shift.shiftName} shift, Start Time must be before End Time.`
          );
        }
        if (shift.startTime < 360 || shift.endTime > 1440) {
          throw new Error(
            `For ${shift.shiftName} shift, times must be between 06:00 AM and 12:00 AM.`
          );
        }
        const price = Number.parseFloat(shift.pricePerSlot);
        if (isNaN(price) || price <= 0) {
          throw new Error(
            `For ${shift.shiftName} shift, Price Per Slot must be a positive number.`
          );
        }
      }
    }
  };

  const handlePublish = async () => {
    setIsPublishing(true);
    setUploadStatus("");

    try {
      validateForm();

      // First, create the turf
      const response = await fetch(
        "https://temp-backend-production-5e2e.up.railway.app/api/v1/turfs",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            ownerId: formData.ownerId,
            name: formData.name,
            description: formData.description,
            address: formData.address,
            latitude: formData.latitude,
            longitude: formData.longitude,
            phone: formData.phone,
            email: formData.email,
            slotDurationMinutes: formData.slotDurationMinutes,
            capacity: formData.capacity,
            operatingStartTime: formData.operatingStartTime, // Include overall operating hours
            operatingEndTime: formData.operatingEndTime, // Include overall operating hours
            amenities: formData.amenities,
            socialMediaLinks: formData.socialMediaLinks,
            isActive: formData.isActive,
            isVerified: formData.isVerified,
          }),
          credentials: "include",
        }
      );

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`HTTP ${response.status}: ${errorText}`);
      }

      const result = await response.json();
      console.log("Turf created successfully:", result);

      // Extract turfId from the response - try multiple possible field names
      const turfId =
        result.id ||
        result.turfId ||
        result._id ||
        result.data?.id ||
        result.data?.turfId ||
        result.data?._id;

      console.log("Extracted turfId:", turfId);
      console.log("Full response structure:", JSON.stringify(result, null, 2));

      if (turfId) {
        setCreatedTurfId(turfId);
      }

      if (!turfId) {
        console.warn("No turfId found in response structure:", result);
        setUploadStatus(
          "Turf created successfully, but unable to upload images or pricing shifts due to missing turf ID"
        );
      } else {
        // Upload images if any are selected
        if (selectedImages.length > 0) {
          console.log("Starting image upload for turfId:", turfId);
          await uploadImages(turfId);
        }

        // Create pricing shifts
        console.log("Starting pricing shift creation for turfId:", turfId);
        const updatedPricingShifts: PricingShift[] = [];
        for (const shift of formData.pricingShifts) {
          if (shift.isActive) {
            try {
              const shiftResponse = await fetch(
                `https://temp-backend-production-5e2e.up.railway.app/api/v1/turfs/${turfId}/pricing-shifts`,
                {
                  method: "POST",
                  headers: {
                    "Content-Type": "application/json",
                  },
                  body: JSON.stringify({
                    turfId: turfId,
                    shiftName: shift.shiftName,
                    startTime: shift.startTime,
                    endTime: shift.endTime,
                    pricePerSlot: shift.pricePerSlot,
                    isActive: shift.isActive,
                  }),
                  credentials: "include",
                }
              );

              if (!shiftResponse.ok) {
                const errorText = await shiftResponse.text();
                throw new Error(
                  `Failed to create ${shift.shiftName} shift: ${shiftResponse.status}: ${errorText}`
                );
              }
              const shiftResult = await shiftResponse.json();
              const shiftId =
                shiftResult.id ||
                shiftResult._id ||
                shiftResult.data?.id ||
                shiftResult.data?._id;
              updatedPricingShifts.push({ ...shift, id: shiftId });
              console.log(
                `${shift.shiftName} shift created successfully with ID: ${shiftId}`
              );
            } catch (shiftError) {
              console.error(
                `Error creating ${shift.shiftName} shift:`,
                shiftError
              );
              setUploadStatus(
                (prev) =>
                  `${prev} Error creating ${shift.shiftName} shift: ${
                    shiftError instanceof Error
                      ? shiftError.message
                      : "Unknown error"
                  }`
              );
              updatedPricingShifts.push(shift); // Keep the original shift if creation failed
            }
          } else {
            updatedPricingShifts.push(shift); // Keep inactive shifts as is
          }
        }
        setFormData((prev) => ({
          ...prev,
          pricingShifts: updatedPricingShifts,
        }));
        setUploadStatus((prev) =>
          prev ? prev : "Turf and pricing shifts created successfully!"
        );
      }

      // Navigate to dashboard after everything is complete
      setTimeout(() => {
        navigate("/dashboard");
      }, 2000);
    } catch (error) {
      console.error("Failed to publish turf:", error);
      setUploadStatus(
        `Error: ${error instanceof Error ? error.message : "Unknown error"}`
      );
    } finally {
      setIsPublishing(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-2">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4 m-2">
          <button
            onClick={() => navigate(-1)}
            className="h-8 w-8 flex items-center justify-center rounded-md border border-gray-300 bg-white hover:bg-gray-50"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Add New Turf</h1>
          </div>
        </div>
        <hr className="text-gray-400 mt-4" />
        <div>
          <p className="text-md text-gray-600 p-2 mt-2">
            Create a new turf listing for Play Arena
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Main Form */}
          <div className="lg:col-span-2 space-y-6">
            {/* Basic Information */}
            <div className="bg-white rounded-lg border border-gray-200 shadow-sm">
              <div className="p-4 border-b border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900">
                  Basic Information
                </h3>
              </div>
              <div className="p-4 space-y-4">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Turf Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    placeholder="Enter turf name"
                    value={formData.name}
                    onChange={(e) => handleInputChange("name", e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                <div>
                  <label
                    htmlFor="description"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Description
                  </label>
                  <textarea
                    id="description"
                    placeholder="Describe your turf..."
                    value={formData.description}
                    onChange={(e) =>
                      handleInputChange("description", e.target.value)
                    }
                    rows={4}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                <div>
                  <label
                    htmlFor="address"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Address
                  </label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <input
                      id="address"
                      type="text"
                      placeholder="Enter full address"
                      className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      value={formData.address}
                      onChange={(e) =>
                        handleInputChange("address", e.target.value)
                      }
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="latitude"
                      className="block text-sm font-medium text-gray-700 mb-1"
                    >
                      Latitude
                    </label>
                    <input
                      id="latitude"
                      type="text"
                      step="any"
                      placeholder="19.076090"
                      value={formData.latitude}
                      onChange={(e) =>
                        handleInputChange("latitude", e.target.value)
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="longitude"
                      className="block text-sm font-medium text-gray-700 mb-1"
                    >
                      Longitude
                    </label>
                    <input
                      id="longitude"
                      type="text"
                      step="any"
                      placeholder="72.877426"
                      value={formData.longitude}
                      onChange={(e) =>
                        handleInputChange("longitude", e.target.value)
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Information */}
            <div className="bg-white rounded-lg border border-gray-200 shadow-sm">
              <div className="p-4 border-b border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900">
                  Contact Information
                </h3>
              </div>
              <div className="p-4 space-y-4">
                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Phone Number
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <input
                      id="phone"
                      type="text"
                      placeholder="+919876543210"
                      value={formData.phone}
                      onChange={(e) =>
                        handleInputChange("phone", e.target.value)
                      }
                      className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <input
                      id="email"
                      type="email"
                      placeholder="contact@example.com"
                      value={formData.email}
                      onChange={(e) =>
                        handleInputChange("email", e.target.value)
                      }
                      className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Slot Duration & Capacity */}
            <div className="bg-white rounded-lg border border-gray-200 shadow-sm">
              <div className="p-4 border-b border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900">
                  Slot Duration & Capacity
                </h3>
              </div>
              <div className="p-4 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="slotDuration"
                      className="block text-sm font-medium text-gray-700 mb-1"
                    >
                      Slot Duration (minutes)
                    </label>
                    <div className="relative">
                      <Clock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                      <input
                        id="slotDuration"
                        type="number"
                        placeholder="60"
                        className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        value={formData.slotDurationMinutes}
                        onChange={(e) =>
                          handleInputChange(
                            "slotDurationMinutes",
                            Number(e.target.value)
                          )
                        }
                      />
                    </div>
                  </div>
                  <div>
                    <label
                      htmlFor="capacity"
                      className="block text-sm font-medium text-gray-700 mb-1"
                    >
                      Capacity (players)
                    </label>
                    <div className="relative">
                      <Users className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                      <input
                        id="capacity"
                        type="number"
                        placeholder="14"
                        className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        value={formData.capacity}
                        onChange={(e) =>
                          handleInputChange("capacity", Number(e.target.value))
                        }
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Overall Operating Hours */}
            <div className="bg-white rounded-lg border border-gray-200 shadow-sm">
              <div className="p-4 border-b border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900">
                  Overall Operating Hours
                </h3>
                <p className="text-sm text-gray-600">
                  Set the general operating hours for the turf (6 AM - 12 AM).
                </p>
              </div>
              <div className="p-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="overall-start-time"
                      className="block text-sm font-medium text-gray-700 mb-1"
                    >
                      Start Time
                    </label>
                    <div className="relative">
                      <Clock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                      <input
                        id="overall-start-time"
                        type="time"
                        className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        value={minutesToTime(formData.operatingStartTime)}
                        onChange={(e) =>
                          handleInputChange(
                            "operatingStartTime",
                            timeToMinutes(e.target.value)
                          )
                        }
                      />
                    </div>
                  </div>
                  <div>
                    <label
                      htmlFor="overall-end-time"
                      className="block text-sm font-medium text-gray-700 mb-1"
                    >
                      End Time
                    </label>
                    <div className="relative">
                      <Clock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                      <input
                        id="overall-end-time"
                        type="time"
                        className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        value={minutesToTime(formData.operatingEndTime)}
                        onChange={(e) =>
                          handleInputChange(
                            "operatingEndTime",
                            timeToMinutes(e.target.value)
                          )
                        }
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Pricing Shifts */}
            {/* Updated Pricing Shifts section */}
            <div className="bg-white rounded-lg border border-gray-200 shadow-sm">
              <div className="p-4 border-b border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900">
                  Pricing Shifts (6 AM - 12 AM)
                </h3>
                <p className="text-sm text-gray-600">
                  Define specific timings and prices for different parts of the
                  day. Note: Use 00:00 to represent midnight (12 AM).
                </p>
              </div>
              <div className="p-4 space-y-6">
                {formData.pricingShifts.map((shift, index) => (
                  <div
                    key={shift.shiftName}
                    className="border border-gray-200 rounded-md p-4 space-y-3"
                  >
                    <div className="flex items-center justify-between">
                      <h4 className="text-md font-semibold text-gray-800 capitalize">
                        {shift.shiftName}
                        {shift.endTime === 1440}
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
                          className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                        />
                        <label
                          htmlFor={`shift-active-${shift.shiftName}`}
                          className="text-sm font-medium text-gray-700"
                        >
                          Active
                        </label>
                        {createdTurfId && shift.id && (
                          <button
                            onClick={() =>
                              deletePricingShift(
                                createdTurfId,
                                shift.id!,
                                index
                              )
                            }
                            className="text-gray-400 hover:text-red-500 p-1"
                            title="Delete shift"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        )}
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <label
                          htmlFor={`start-time-${shift.shiftName}`}
                          className="block text-sm font-medium text-gray-700 mb-1"
                        >
                          Start Time
                        </label>
                        <div className="relative">
                          <Clock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                          <input
                            id={`start-time-${shift.shiftName}`}
                            type="time"
                            className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                            value={minutesToTime(shift.startTime)}
                            onChange={(e) =>
                              handlePricingShiftChange(
                                index,
                                "startTime",
                                e.target.value
                              )
                            }
                            disabled={!shift.isActive}
                          />
                        </div>
                      </div>
                      <div>
                        <label
                          htmlFor={`end-time-${shift.shiftName}`}
                          className="block text-sm font-medium text-gray-700 mb-1"
                        >
                          End Time
                          {shift.shiftName === "evening" && (
                            <span className="text-xs text-gray-500 ml-1">
                              (00:00 = Midnight)
                            </span>
                          )}
                        </label>
                        <div className="relative">
                          <Clock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                          <input
                            id={`end-time-${shift.shiftName}`}
                            type="time"
                            className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                            value={minutesToTime(shift.endTime)}
                            onChange={(e) =>
                              handlePricingShiftChange(
                                index,
                                "endTime",
                                e.target.value
                              )
                            }
                            disabled={!shift.isActive}
                          />
                        </div>
                        {shift.endTime === 1440 && (
                          <p className="text-xs text-blue-600 mt-1">
                            This shift ends at midnight (12:00 AM)
                          </p>
                        )}
                      </div>
                      <div>
                        <label
                          htmlFor={`price-${shift.shiftName}`}
                          className="block text-sm font-medium text-gray-700 mb-1"
                        >
                          Price Per Slot
                        </label>
                        <div className="relative">
                          <span className="absolute left-3 top-3 h-4 w-4 text-gray-400">
                            ₹
                          </span>
                          <input
                            id={`price-${shift.shiftName}`}
                            type="text"
                            placeholder="e.g., 200.0"
                            className="w-full pl-8 pr-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                            value={shift.pricePerSlot}
                            onChange={(e) =>
                              handlePricingShiftChange(
                                index,
                                "pricePerSlot",
                                e.target.value
                              )
                            }
                            disabled={!shift.isActive}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Amenities */}
            <div className="bg-white rounded-lg border border-gray-200 shadow-sm">
              <div className="p-4 border-b border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900">
                  Amenities
                </h3>
              </div>
              <div className="p-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {availableAmenities.map((amenity) => (
                    <div
                      key={amenity.id}
                      className="flex items-center space-x-2"
                    >
                      <input
                        type="checkbox"
                        id={amenity.id}
                        checked={formData.amenities.includes(amenity.id)}
                        onChange={() => handleAmenityToggle(amenity.id)}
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
            </div>

            {/* Social Media Links */}
            <div className="bg-white rounded-lg border border-gray-200 shadow-sm">
              <div className="p-4 border-b border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900">
                  Social Media Links
                </h3>
              </div>
              <div className="p-4 space-y-4">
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
                      id="instagram"
                      type="url"
                      placeholder="https://instagram.com/username"
                      value={formData.socialMediaLinks.instagram}
                      onChange={(e) =>
                        handleSocialMediaChange("instagram", e.target.value)
                      }
                      className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Status Settings */}
            <div className="bg-white rounded-lg border border-gray-200 shadow-sm">
              <div className="p-4 border-b border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900">
                  Status Settings
                </h3>
              </div>
              <div className="p-4 space-y-4">
                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    id="isActive"
                    checked={formData.isActive}
                    onChange={(e) =>
                      handleInputChange("isActive", e.target.checked)
                    }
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
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Images */}
            <div className="bg-white rounded-lg border border-gray-200 shadow-sm">
              <div className="p-4 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-gray-900">
                    Images
                  </h3>
                  {isReordering && (
                    <div className="flex items-center text-sm text-blue-600">
                      <Upload className="h-4 w-4 mr-1 animate-spin" />
                      Reordering...
                    </div>
                  )}
                </div>
              </div>
              <div className="p-4 space-y-4">
                {/* File Input */}
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center">
                  <Camera className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-sm text-gray-600 mb-2">
                    Upload turf images
                  </p>
                  <p className="text-xs text-gray-500 mb-3">
                    Drag and drop to reorder after upload
                  </p>
                  <input
                    type="file"
                    id="image-upload"
                    multiple
                    accept="image/*"
                    onChange={handleImageSelect}
                    className="hidden"
                  />
                  <label
                    htmlFor="image-upload"
                    className="inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 cursor-pointer"
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Add Images
                  </label>
                </div>

                {/* Selected Images */}
                {selectedImages.length > 0 && (
                  <div className="space-y-3">
                    <h4 className="text-sm font-medium text-gray-700">
                      Selected Images ({selectedImages.length})
                    </h4>
                    <div className="space-y-2 max-h-80 overflow-y-auto">
                      {selectedImages.map((imageUpload, index) => (
                        <div
                          key={`${imageUpload.file.name}-${index}`}
                          className={`flex items-center justify-between p-3 bg-gray-50 rounded-md transition-all duration-200 ${
                            draggedIndex === index ? "opacity-50 scale-95" : ""
                          }`}
                          draggable={imageUpload.status === "success"}
                          onDragStart={(e) => handleDragStart(e, index)}
                          onDragOver={handleDragOver}
                          onDragEnter={handleDragEnter}
                          onDrop={(e) => handleDrop(e, index)}
                        >
                          <div className="flex items-center space-x-3 flex-1 min-w-0">
                            {/* Drag Handle */}
                            {imageUpload.status === "success" && (
                              <GripVertical className="h-4 w-4 text-gray-400 cursor-grab active:cursor-grabbing flex-shrink-0" />
                            )}

                            {/* Image Preview */}
                            <div className="flex-shrink-0">
                              <img
                                src={
                                  imagePreviewUrls[index] || "/placeholder.svg"
                                }
                                alt={`Preview of ${imageUpload.file.name}`}
                                className="w-12 h-12 object-cover rounded-md border border-gray-200"
                                onError={(e) => {
                                  // Fallback if preview fails to load
                                  e.currentTarget.style.display = "none";
                                }}
                              />
                            </div>

                            {/* Status Icon */}
                            <div className="flex-shrink-0">
                              {imageUpload.status === "uploading" && (
                                <Upload className="h-4 w-4 text-blue-500 animate-spin" />
                              )}
                              {imageUpload.status === "success" && (
                                <CheckCircle className="h-4 w-4 text-green-500" />
                              )}
                              {imageUpload.status === "error" && (
                                <AlertCircle className="h-4 w-4 text-red-500" />
                              )}
                              {imageUpload.status === "pending" && (
                                <Camera className="h-4 w-4 text-gray-400" />
                              )}
                            </div>

                            {/* File Info */}
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center space-x-2">
                                <p className="text-sm font-medium text-gray-900 truncate">
                                  {imageUpload.file.name}
                                </p>
                                {imageUpload.displayOrder && (
                                  <span className="text-xs bg-gray-200 text-gray-600 px-2 py-1 rounded-full">
                                    #{imageUpload.displayOrder}
                                  </span>
                                )}
                              </div>
                              <p className="text-xs text-gray-500">
                                {(imageUpload.file.size / 1024 / 1024).toFixed(
                                  2
                                )}{" "}
                                MB
                              </p>
                              {imageUpload.error && (
                                <p className="text-xs text-red-500 mt-1">
                                  {imageUpload.error}
                                </p>
                              )}
                            </div>
                          </div>

                          <div className="flex items-center space-x-2">
                            <button
                              onClick={() => togglePrimaryImage(index)}
                              className={`text-xs px-2 py-1 rounded ${
                                imageUpload.isPrimary
                                  ? "bg-blue-100 text-blue-700 border border-blue-200"
                                  : "bg-gray-100 text-gray-600 hover:bg-gray-200 border border-gray-200"
                              }`}
                              disabled={imageUpload.status === "uploading"}
                            >
                              {imageUpload.isPrimary
                                ? "Primary"
                                : "Set Primary"}
                            </button>

                            {/* Show delete button for uploaded images */}
                            {imageUpload.status === "success" &&
                              imageUpload.mediaId && (
                                <button
                                  onClick={() => {
                                    const turfId = createdTurfId;
                                    deleteImage(
                                      turfId,
                                      imageUpload.mediaId!,
                                      index
                                    );
                                  }}
                                  className="text-xs px-2 py-1 rounded bg-red-100 text-red-700 hover:bg-red-200 border border-red-200"
                                >
                                  Delete
                                </button>
                              )}

                            <button
                              onClick={() => removeImage(index)}
                              className="text-gray-400 hover:text-red-500 p-1"
                              disabled={imageUpload.status === "uploading"}
                              title="Remove image"
                            >
                              <X className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Upload Status */}
                {uploadStatus && (
                  <div className="p-3 bg-blue-50 border border-blue-200 rounded-md">
                    <p className="text-sm text-blue-700">{uploadStatus}</p>
                  </div>
                )}
              </div>
            </div>

            {/* Publish Actions */}
            <div className="bg-white rounded-lg border border-gray-200 shadow-sm">
              <div className="p-4 border-b border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900">
                  Publish Turf
                </h3>
              </div>
              <div className="p-4 space-y-3">
                <button
                  onClick={handlePublish}
                  disabled={isPublishing}
                  className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isPublishing ? "Publishing..." : "Publish Turf"}
                </button>
                <button className="w-full flex justify-center py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
                  Save as Draft
                </button>
              </div>
            </div>

            {/* Existing Turfs */}
            {hasExistingTurfs && (
              <div className="bg-white rounded-lg border border-gray-200 shadow-sm">
                <div className="p-4 border-b border-gray-200">
                  <h3 className="text-lg font-semibold text-gray-900">
                    Your Turfs
                  </h3>
                </div>
                <div className="p-4">
                  <p className="text-sm text-gray-600">
                    You have existing turfs. View them in your dashboard.
                  </p>
                  <button
                    onClick={() => navigate("/dashboard")}
                    className="mt-2 inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                  >
                    View Dashboard
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddTurf;
