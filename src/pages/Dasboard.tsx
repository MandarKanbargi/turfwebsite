"use client";

import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Plus,
  Users,
  MapPin,
  Loader2,
  Clock,
  List,
  CheckCircle,
} from "lucide-react";
import UpdateTurfModal from "./UpdateTurfModal";
import TurfBookingsModal from "./TurfBookingsModal";

// Shared interfaces - MUST match exactly with UpdateTurfModal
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
  // latitude: number;
  // longitude: number;
  // email: string;
  // phone: string;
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

const Dashboard = () => {
  const [turfs, setTurfs] = useState<Turf[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  // const [toggleLoading, setToggleLoading] = useState<string | null>(null);
  const [imageErrors, setImageErrors] = useState<Set<string>>(new Set());
  const navigate = useNavigate();

  // Modal states
  const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
  const [isBookingsModalOpen, setIsBookingsModalOpen] = useState(false);
  const [selectedTurf, setSelectedTurf] = useState<Turf | null>(null);

  function formatTo12Hour(minutes: number): string {
    const hrs24 = Math.floor(minutes / 60);
    const mins = minutes % 60;

    const period = hrs24 >= 12 ? "PM" : "AM";
    const hrs12 = hrs24 % 12 === 0 ? 12 : hrs24 % 12;

    const paddedHrs = String(hrs12).padStart(2, "0");
    const paddedMins = String(mins).padStart(2, "0");

    return `${paddedHrs}:${paddedMins} ${period}`;
  }

  // Handle image load error
  const handleImageError = (turfId: string) => {
    setImageErrors((prev) => new Set(prev).add(turfId));
  };

  // Get image URL for turf
  const getTurfImageUrl = (turfId: string) => {
    return `https://play-arena-app-production.up.railway.app/vi/turfs/${turfId}/media`;
  };

  // Fetch turfs function - moved outside useEffect so it can be reused
  const fetchTurfs = async () => {
    try {
      setLoading(true);

      const response = await fetch(
        "https://play-arena-app-production.up.railway.app/v1/turfs/my-turfs",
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
      console.log("Fetched turfs:", data);

      // Ensure all properties match the Turf interface exactly
      const processedTurfs: Turf[] = data.data.map((turf: any) => ({
        id: turf.id,
        name: turf.name,
        address: turf.address,
        description: turf.description,
        // latitude: turf.latitude,
        // longitude: turf.longitude,
        // email: turf.email,
        // phone: turf.phone?.toString() || "",
        slotDurationMinutes: turf.slotDurationMinutes,
        capacity: turf.capacity,
        operatingStartTime: turf.operatingStartTime,
        operatingEndTime: turf.operatingEndTime,
        pricingShifts: turf.pricingShifts || [],
        amenities: turf.amenities || [],
        socialMediaLinks: turf.socialMediaLinks || { instagram: "" },
        isVerified: turf.isVerified,
        isActive: turf.isActive,
      }));

      setTurfs(processedTurfs);
      setError(null);
    } catch (error) {
      console.error("Failed to fetch turfs:", error);
      setError("Something went wrong while fetching turfs.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTurfs();
  }, []);

  // Handle opening the update modal with selected turf
  const handleUpdateTurf = (turf: Turf) => {
    console.log("Opening update modal for turf:", turf);
    setSelectedTurf(turf);
    setIsUpdateModalOpen(true);
  };

  // Handle opening the bookings modal with selected turf
  const handleViewBookings = (turf: Turf) => {
    console.log("Opening bookings modal for turf:", turf);
    setSelectedTurf(turf);
    setIsBookingsModalOpen(true);
  };

  // Handle closing the update modal
  const handleCloseUpdateModal = () => {
    setIsUpdateModalOpen(false);
    setSelectedTurf(null);
  };

  // Handle closing the bookings modal
  const handleCloseBookingsModal = () => {
    setIsBookingsModalOpen(false);
    setSelectedTurf(null);
  };

  // Handle turf update from modal
  // Handle turf update from modal
  const handleTurfUpdate = (updatedTurf: Turf) => {
    console.log("Updating turf in parent component:", updatedTurf);

    // Update local state immediately for instant UI feedback
    setTurfs((prevTurfs) =>
      prevTurfs.map((turf) => (turf.id === updatedTurf.id ? updatedTurf : turf))
    );
    alert("Turf updated successfully!");
  };

  // const toggleTurfStatus = async (turfId: string, currentStatus: boolean) => {
  //   if (!turfId) {
  //     alert("Invalid turf ID");
  //     return;
  //   }

  //   setToggleLoading(turfId);

  //   try {
  //     console.log(
  //       `Toggling turf ${turfId} from ${currentStatus} to ${!currentStatus}`
  //     );

  //     const response = await fetch(
  //       `https://play-arena-app-production.up.railway.app/v1/turfs/${turfId}`,
  //       {
  //         method: "PATCH",
  //         headers: {
  //           "Content-Type": "application/json",
  //         },
  //         credentials: "include",
  //         body: JSON.stringify({ isActive: !currentStatus }),
  //       }
  //     );

  //     if (!response.ok) {
  //       let errorMessage = "Failed to toggle turf status";
  //       try {
  //         const errorData = await response.json();
  //         errorMessage = errorData.message || errorMessage;
  //       } catch {
  //         // Fallback
  //       }
  //       throw new Error(errorMessage);
  //     }

  //     const responseData = await response.json();
  //     console.log("Toggle response:", responseData);

  //     // Update the turf in local state
  //     const updatedTurf = turfs.find((turf) => turf.id === turfId);
  //     if (updatedTurf) {
  //       const newTurf: Turf = {
  //         ...updatedTurf,
  //         isActive: !currentStatus,
  //       };
  //       handleTurfUpdate(newTurf);
  //       console.log(`Turf ${turfId} status updated to ${!currentStatus}`);
  //     }
  //   } catch (error) {
  //     console.error("Failed to toggle turf status:", error);
  //     let errorMessage = "Could not update turf status";
  //     if (error instanceof Error) {
  //       errorMessage = error.message;
  //     }
  //     alert(errorMessage);
  //   } finally {
  //     setToggleLoading(null);
  //   }
  // };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Navigation */}
      <nav className="bg-white border-b border-gray-200 px-4 py-3 flex items-center gap-3">
        <button onClick={() => navigate(-1)} className="mr-3">
          <ArrowLeft className="w-6 h-6 text-gray-600" />
        </button>
        <h1 className="text-xl font-bold text-gray-900">TurfAdmin</h1>
      </nav>

      {/* Main Content */}
      <div className="px-3 py-4 max-w-6xl mx-auto">
        {/* Welcome Section */}
        <div className="mb-5 text-center">
          <h2 className="text-2xl font-extrabold text-gray-900 mb-2">
            Welcome back, Admin!
          </h2>
          <p className="text-gray-600 text-sm">
            Manage your turf bookings and facilities efficiently.
          </p>
        </div>

        {/* Main Actions */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-bold text-gray-900">Your Turfs</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Turf Cards */}
            {loading ? (
              <div className="col-span-full flex items-center justify-center p-12 bg-white rounded-xl shadow-md border border-gray-200">
                <Loader2 className="w-10 h-10 animate-spin text-gray-500 mr-3" />
                <p className="text-gray-600 text-lg">Loading turfs...</p>
              </div>
            ) : error ? (
              <div className="col-span-full p-12 bg-red-50 rounded-xl shadow-md border border-red-200 text-red-700 text-center">
                <p className="font-bold text-lg">Error:</p>
                <p>{error}</p>
                <button
                  onClick={fetchTurfs}
                  className="mt-4 px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors"
                >
                  Try Again
                </button>
              </div>
            ) : turfs.length === 0 ? (
              <div className="col-span-full p-12 bg-white rounded-xl shadow-md border border-gray-200 text-gray-600 text-center">
                <p className="font-bold text-lg">No turfs found.</p>
                <p>Add a new turf to get started with bookings management.</p>
              </div>
            ) : (
              // ... existing code ...

              turfs.map((turf) => (
                <div
                  key={turf.id}
                  className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden flex flex-col justify-between hover:shadow-xl transition-shadow duration-300"
                >
                  {/* <CHANGE> Added image section at the top of the card */}
                  <div className="relative h-48 bg-gradient-to-br from-green-400 to-blue-500 overflow-hidden">
                    <img
                      src={
                        imageErrors.has(turf.id)
                          ? "/fallback-turf.png"
                          : getTurfImageUrl(turf.id)
                      }
                      alt={turf.name}
                      onError={() => handleImageError(turf.id)}
                      className="w-full h-40 object-cover rounded-lg"
                    />
                    {/* <CHANGE> Status badge overlay on image */}
                    <div className="absolute top-3 right-3">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          turf.isActive
                            ? "bg-green-500 text-white"
                            : "bg-gray-500 text-white"
                        }`}
                      >
                        {turf.isActive ? "Active" : "Inactive"}
                      </span>
                    </div>
                    {/* <CHANGE> Fallback content when image fails to load */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center text-white">
                        {/* <Building className="w-12 h-12 mx-auto mb-2 opacity-80" /> */}
                        <h3 className="text-lg font-bold opacity-90">
                          {turf.name}
                        </h3>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 flex-1 flex flex-col">
                    {/* <CHANGE> Redesigned header section without building icon since it's now in the image */}
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex-1">
                        <h5 className="text-xl font-bold text-gray-900 mb-1 mr-4">
                          {turf.name}
                        </h5>
                        <p className="text-gray-600 text-sm flex mt-2 items-center">
                          <MapPin className="w-5 h-5 mr-2 text-gray-500" />
                          {turf.address}
                        </p>
                      </div>
                      {/* <CHANGE> Moved toggle to a more compact design */}
                      {/* <div className="flex flex-col items-end">
                        <label className="flex items-center cursor-pointer">
                          <input
                            type="checkbox"
                            checked={turf.isActive}
                            onChange={() =>
                              toggleTurfStatus(turf.id, turf.isActive)
                            }
                            disabled={toggleLoading === turf.id}
                            className="sr-only"
                          />
                          <div
                            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                              turf.isActive ? "bg-green-600" : "bg-gray-300"
                            } ${toggleLoading === turf.id ? "opacity-50" : ""}`}
                          >
                            <span
                              className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                                turf.isActive
                                  ? "translate-x-6"
                                  : "translate-x-1"
                              }`}
                            />
                          </div>
                        </label>
                        <span className="text-xs font-medium text-gray-600 mt-1">
                          {toggleLoading === turf.id ? (
                            <span className="flex items-center">
                              <Loader2 className="w-3 h-3 animate-spin mr-1" />
                              Updating...
                            </span>
                          ) : turf.isActive ? (
                            "Active"
                          ) : (
                            "Inactive"
                          )}
                        </span>
                      </div> */}
                    </div>

                    {/* <CHANGE> Enhanced description with better styling */}
                    {/* <div className="bg-gray-50 rounded-lg p-3 mb-4">
                      <p className="text-gray-700 text-sm leading-relaxed">
                        {turf.description}
                      </p>
                    </div> */}

                    {/* <CHANGE> Reorganized details in a more compact grid layout */}
                    <div className="grid grid-cols-1 gap-1 text-sm text-gray-700 mb-2 flex-1">
                      {/* <div className="flex items-center bg-white rounded-md p-2 border border-gray-100">
                        <Phone className="w-4 h-4 mr-2 text-blue-500 flex-shrink-0" />
                        <span className="truncate">{turf.phone}</span>
                      </div>
                      <div className="flex items-center bg-white rounded-md p-2 border border-gray-100">
                        <Mail className="w-4 h-4 mr-2 text-red-500 flex-shrink-0" />
                        <span className="truncate">{turf.email}</span>
                      </div> */}
                      <div className="flex items-center bg-white rounded-md p-2 border border-gray-100">
                        <Clock className="w-4 h-4 mr-2 text-purple-500 flex-shrink-0" />
                        <span>
                          {formatTo12Hour(turf.operatingStartTime)} -{" "}
                          {formatTo12Hour(turf.operatingEndTime)}
                        </span>
                      </div>
                      <div className="flex items-center bg-white rounded-md p-2 border border-gray-100">
                        <Users className="w-4 h-4 mr-2 text-orange-500 flex-shrink-0" />
                        <span>Capacity: {turf.capacity}</span>
                      </div>
                      <div className="flex items-center bg-white rounded-md p-2 border border-gray-100">
                        <List className="w-4 h-4 mr-2 text-indigo-500 flex-shrink-0" />
                        <span className="truncate">
                          Amenities: {turf.amenities.join(", ") || "N/A"}
                        </span>
                      </div>
                      {/* <div className="flex items-center bg-white rounded-md p-2 border border-gray-100">
                        <Globe className="w-4 h-4 mr-2 text-teal-500 flex-shrink-0" />
                        <span className="truncate">
                          Lat: {turf.latitude}, Lng: {turf.longitude}
                        </span>
                      </div> */}
                      <div className="flex items-center bg-white rounded-md p-2 border border-gray-100">
                        <CheckCircle
                          className={`w-4 h-4 mr-2 flex-shrink-0 ${
                            turf.isVerified ? "text-green-500" : "text-gray-400"
                          }`}
                        />
                        <span>
                          {turf.isVerified ? "Verified" : "Not Verified"}
                        </span>
                      </div>
                    </div>

                    {/* <CHANGE> Enhanced button section with better styling */}
                    <div className="flex flex-col sm:flex-row gap-3 pt-2 border-t border-gray-100">
                      <button
                        onClick={() => handleViewBookings(turf)}
                        className="flex-1 flex items-center justify-center px-4 py-3 bg-gradient-to-r from-[#00796B] to-[#00796B] text-white rounded-lg hover:from-[#00695C] hover:to-[#004D40] transition-all duration-200 text-sm font-semibold shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
                      >
                        <List className="w-4 h-4 mr-2" />
                        View Bookings
                      </button>
                      <button
                        onClick={() => handleUpdateTurf(turf)}
                        className="flex-1 flex items-center justify-center px-4 py-3 bg-[#00796B] to-blue-700 text-white rounded-lg hover:[#00796B] hover:to-blue-800 transition-all duration-200 text-sm font-semibold shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
                      >
                        {/* <Building className="w-4 h-4 mr-2" /> */}
                        Update Turf
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}

            {/* Add Turf Card */}
            <Link
              to="/add-turf"
              className="bg-white rounded-xl shadow-md border border-gray-200 p-6 flex flex-col items-center justify-center text-center hover:shadow-lg transition-shadow group min-h-[200px]"
            >
              <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center group-hover:bg-blue-200 transition-colors mb-4">
                <Plus className="w-10 h-10 text-blue-600" />
              </div>
              <h4 className="text-xl font-semibold text-gray-900 mb-2">
                Add New Turf
              </h4>
              <p className="text-gray-600 text-sm">
                Expand your offerings by adding new turf facilities.
              </p>
            </Link>
          </div>
        </div>
      </div>

      {/* Update Turf Modal */}
      <UpdateTurfModal
        isOpen={isUpdateModalOpen}
        onClose={handleCloseUpdateModal}
        turf={selectedTurf}
        onUpdate={handleTurfUpdate}
      />

      {/* Turf Bookings Modal */}
      <TurfBookingsModal
        isOpen={isBookingsModalOpen}
        onClose={handleCloseBookingsModal}
        turfId={selectedTurf?.id || ""}
        turfName={selectedTurf?.name || ""}
      />
    </div>
  );
};

export default Dashboard;
