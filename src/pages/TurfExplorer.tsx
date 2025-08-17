"use client";

import { useState, useMemo, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Star,
  Search,
  X,
  ChevronDown,
  Home,
  Calendar,
  Users,
  UserCircle,
  ChevronLeft,
  ChevronRight,
  LogIn,
} from "lucide-react";
import axios from "axios";

// Type definitions
interface TurfPricing {
  hourlyRate: number;
}

interface Turf {
  id: number;
  name: string;
  rating: number;
  reviewCount: number;
  description: string;
  pricing: TurfPricing;
  maxPlayers: number;
  amenities: string[];
  images?: string[];
}

// interface ApiResponse {
//   data: {
//     turfs: Turf[];
//   };
// }

const TurfExplorer = () => {
  const [turfsData, setTurfsData] = useState<Turf[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [searchError, setSearchError] = useState<string>("");

  const navigate = useNavigate();
  const [currentCarouselIndex, setCurrentCarouselIndex] = useState<number>(0);

  // Search States
  const [isSearchOpen, setIsSearchOpen] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [debouncedSearchQuery, setDebouncedSearchQuery] = useState<string>("");

  // Filter States
  const [selectedPriceSort, setSelectedPriceSort] = useState<string>("Price");
  const [selectedAmenity, setSelectedAmenity] = useState<string>("Amenities");
  const [selectedRating, setSelectedRating] = useState<string>("Ratings");

  const BASE_API_URL = "https://play-arena-app-production.up.railway.app";

  // Initial data fetch
  useEffect(() => {
    async function fetchInitialData() {
      setIsLoading(true);
      setSearchError("");

      const apiUrl = `${BASE_API_URL}/v1/turfs/search`;
      console.log("Fetching initial data from:", apiUrl);

      try {
        const res = await axios.get(apiUrl, {
          timeout: 10000, // 10 second timeout
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
          },
        });

        console.log("API Response:", res);
        console.log("Response data:", res.data);

        // Handle different possible response structures
        let turfs = [];
        if (res.data?.data && Array.isArray(res.data.data)) {
          // API returns: {success: true, data: [turfs array], ...}
          turfs = res.data.data;
        } else if (res.data?.data?.turfs) {
          turfs = res.data.data.turfs;
        } else if (res.data?.turfs) {
          turfs = res.data.turfs;
        } else if (Array.isArray(res.data)) {
          turfs = res.data;
        } else {
          console.warn("Unexpected response structure:", res.data);
        }

        console.log("Extracted turfs:", turfs);
        setTurfsData(turfs);
      } catch (error) {
        console.error("Error fetching initial turfs:", error);

        if (axios.isAxiosError(error)) {
          if (error.response) {
            setSearchError(
              `Server error: ${error.response.status} - ${error.response.statusText}`
            );
            console.log("Error response data:", error.response.data);
          } else if (error.request) {
            setSearchError(
              "Network error: Unable to reach the server. Please check your connection."
            );
          } else {
            setSearchError(`Request error: ${error.message}`);
          }
        } else {
          setSearchError("An unexpected error occurred. Please try again.");
        }

        setTurfsData([]);
      } finally {
        setIsLoading(false);
      }
    }

    fetchInitialData();
  }, []);

  // Debounce search query (300ms)
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearchQuery(searchQuery);
    }, 300);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  // Backend search effect
  useEffect(() => {
    async function performSearch() {
      if (!debouncedSearchQuery.trim()) {
        // If search query is empty, fetch all turfs
        setIsLoading(true);
        setSearchError("");

        try {
          const res = await axios.get(`${BASE_API_URL}/v1/turfs/search`, {
            timeout: 10000,
            headers: {
              Accept: "application/json",
              "Content-Type": "application/json",
            },
          });

          // Handle different possible response structures
          let turfs = [];
          if (res.data?.data && Array.isArray(res.data.data)) {
            // API returns: {success: true, data: [turfs array], ...}
            turfs = res.data.data;
          } else if (res.data?.data?.turfs) {
            turfs = res.data.data.turfs;
          } else if (res.data?.turfs) {
            turfs = res.data.turfs;
          } else if (Array.isArray(res.data)) {
            turfs = res.data;
          }

          setTurfsData(turfs);
        } catch (error) {
          console.error("Error fetching all turfs:", error);
          if (axios.isAxiosError(error)) {
            if (error.response) {
              setSearchError(`Server error: ${error.response.status}`);
            } else if (error.request) {
              setSearchError("Network error: Unable to reach the server.");
            } else {
              setSearchError(`Request error: ${error.message}`);
            }
          } else {
            setSearchError("An unexpected error occurred.");
          }
          setTurfsData([]);
        } finally {
          setIsLoading(false);
        }
        return;
      }

      // Perform search with the debounced query
      setIsLoading(true);
      setSearchError("");

      try {
        const searchUrl = `${BASE_API_URL}/v1/turfs/search?q=${encodeURIComponent(
          debouncedSearchQuery
        )}`;
        console.log("Searching with URL:", searchUrl);

        const res = await axios.get(searchUrl, {
          timeout: 10000,
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
          },
        });

        // Handle different possible response structures
        let turfs = [];
        if (res.data?.data && Array.isArray(res.data.data)) {
          // API returns: {success: true, data: [turfs array], ...}
          turfs = res.data.data;
        } else if (res.data?.data?.turfs) {
          turfs = res.data.data.turfs;
        } else if (res.data?.turfs) {
          turfs = res.data.turfs;
        } else if (Array.isArray(res.data)) {
          turfs = res.data;
        }

        setTurfsData(turfs);
      } catch (error) {
        console.error("Error searching turfs:", error);
        if (axios.isAxiosError(error)) {
          if (error.response) {
            setSearchError(`Search failed: ${error.response.status} error`);
          } else if (error.request) {
            setSearchError("Network error: Unable to reach the server.");
          } else {
            setSearchError(`Search error: ${error.message}`);
          }
        } else {
          setSearchError("Search failed. Please try again.");
        }
        setTurfsData([]);
      } finally {
        setIsLoading(false);
      }
    }

    performSearch().catch((error) => {
      console.error("Unexpected error in performSearch:", error);
      setSearchError("An unexpected error occurred during search.");
      setIsLoading(false);
    });
  }, [debouncedSearchQuery]);

  // Client-side filtering for amenities and ratings (since backend only handles search)
  const filteredTurfs = useMemo(() => {
    let filtered = [...turfsData];

    // Amenity filter
    if (selectedAmenity !== "Amenities") {
      filtered = filtered.filter(
        (turf) => turf.amenities && turf.amenities.includes(selectedAmenity)
      );
    }

    // Rating filter
    if (selectedRating !== "Ratings") {
      const minRating = Number.parseFloat(selectedRating.replace("+", ""));
      filtered = filtered.filter(
        (turf) => turf.rating && turf.rating >= minRating
      );
    }

    // Price sorting
    if (selectedPriceSort === "Low to High") {
      filtered.sort(
        (a, b) => (a.pricing?.hourlyRate || 0) - (b.pricing?.hourlyRate || 0)
      );
    } else if (selectedPriceSort === "High to Low") {
      filtered.sort(
        (a, b) => (b.pricing?.hourlyRate || 0) - (a.pricing?.hourlyRate || 0)
      );
    }

    return filtered;
  }, [turfsData, selectedPriceSort, selectedAmenity, selectedRating]);

  const carouselItems = [
    {
      title: "Play Together, Pay Smarter",
      subtitle:
        "Find players like you, compete, and let the losing team cover the turf fee. Ready for the challenge?",
      buttonText: "Connect & Play Now",
    },
    {
      title: "Book Premium Turfs",
      subtitle: "Quality grounds for quality games",
      description: "Access to the best maintained turfs in your city",
      buttonText: "Explore Turfs",
    },
    {
      title: "Flexible Booking",
      subtitle: "Book anytime, anywhere",
      description: "Easy scheduling with instant confirmation",
      buttonText: "Book Now",
    },
  ];

  // Search handlers
  const toggleSearch = () => {
    setIsSearchOpen(!isSearchOpen);
    if (isSearchOpen) {
      setSearchQuery("");
    }
  };

  const closeSearch = () => {
    setIsSearchOpen(false);
    setSearchQuery("");
  };

  // Navigation handlers
  const handleTurfClick = (turfId: number) => {
    navigate(`/turf/${turfId}`);
  };

  const handleLoginClick = () => {
    navigate("/auth/login");
  };

  const nextCarousel = () => {
    setCurrentCarouselIndex((prev) => (prev + 1) % carouselItems.length);
  };

  const prevCarousel = () => {
    setCurrentCarouselIndex(
      (prev) => (prev - 1 + carouselItems.length) % carouselItems.length
    );
  };

  const handleConnectAndPlay = () => {
    navigate("/connect-and-play");
  };
  const handleMyBookings = () => {
    navigate("/my-bookings");
  };
  const handleProfile = () => {
    navigate("/profile");
  };

  const clearAllFilters = () => {
    setSearchQuery("");
    setSelectedPriceSort("Price");
    setSelectedAmenity("Amenities");
    setSelectedRating("Ratings");
    setIsSearchOpen(false);
    setSearchError("");
  };

  // Debug info (remove in production)
  useEffect(() => {
    console.log("Current state:", {
      turfsData: turfsData,
      filteredTurfs: filteredTurfs,
      isLoading: isLoading,
      searchError: searchError,
      searchQuery: searchQuery,
      debouncedSearchQuery: debouncedSearchQuery,
    });
  }, [
    turfsData,
    filteredTurfs,
    isLoading,
    searchError,
    searchQuery,
    debouncedSearchQuery,
  ]);

  return (
    <div className="min-h-screen bg-gray-50 pb-10">
      {/* Top Navbar */}
      <div className="bg-white shadow-sm px-4 py-4 sticky top-0 z-10">
        <div className="flex items-center justify-between">
          {isSearchOpen ? (
            <div className="w-full flex items-center relative">
              <input
                type="text"
                placeholder="Search turfs..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-4 pr-12 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#00796B] focus:border-transparent"
                autoFocus
              />
              <button
                onClick={closeSearch}
                className="absolute right-3 text-gray-400 hover:text-gray-600"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <>
              <div className="flex-1"></div>

              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-[#00796B] rounded-full flex items-center justify-center">
                  <span className="text-white text-xs font-bold">PA</span>
                </div>
                <h1 className="text-xl font-bold text-gray-800">
                  The Play Arena
                </h1>
              </div>

              <div className="flex-1 flex justify-end items-center space-x-2">
                <button onClick={toggleSearch} className="p-1">
                  <Search className="w-6 h-6 text-gray-600 hover:text-gray-800 transition-colors" />
                </button>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Filter Bar */}
      <div className="bg-white mt-1 py-3 border-b border-gray-100 w-full px-2">
        <div className="flex flex-wrap gap-2">
          {/* Price Filter */}
          <div className="relative inline-block w-18">
            <select
              value={selectedPriceSort}
              onChange={(e) => setSelectedPriceSort(e.target.value)}
              className="appearance-none border border-gray-400 rounded-lg px-2 py-1 pr-5 text-sm text-gray-700 bg-gray-100 focus:outline-none focus:ring-2 focus:ring-[#00796B] w-full"
            >
              <option value="Price">Price</option>
              <option value="Low to High">Low to High</option>
              <option value="High to Low">High to Low</option>
            </select>
            <ChevronDown className="w-4 h-4 text-gray-600 absolute right-2 top-1/2 transform -translate-y-1/2 pointer-events-none" />
          </div>

          {/* Amenities Filter */}
          <div className="relative inline-block w-25">
            <select
              value={selectedAmenity}
              onChange={(e) => setSelectedAmenity(e.target.value)}
              className="appearance-none border border-gray-400 rounded-lg px-2 py-1 pr-5 text-sm text-gray-700 bg-gray-100 focus:outline-none focus:ring-2 focus:ring-[#00796B] w-full"
            >
              <option value="Amenities">Amenities</option>
              <option value="Parking">Parking</option>
              <option value="WiFi">WiFi</option>
              <option value="Changing Room">Changing Room</option>
              <option value="Security">Security</option>
              <option value="Floodlights">Floodlights</option>
              <option value="Coaching">Coaching</option>
            </select>
            <ChevronDown className="w-4 h-4 text-gray-600 absolute right-2 top-1/2 transform -translate-y-1/2 pointer-events-none" />
          </div>

          {/* Ratings Filter */}
          <div className="relative inline-block w-21">
            <select
              value={selectedRating}
              onChange={(e) => setSelectedRating(e.target.value)}
              className="appearance-none border border-gray-400 rounded-lg px-2 py-1 pr-5 text-sm text-gray-700 bg-gray-100 focus:outline-none focus:ring-2 focus:ring-[#00796B] w-full"
            >
              <option value="Ratings">Ratings</option>
              <option value="4.5+">4.5+ Stars</option>
              <option value="4.0+">4.0+ Stars</option>
              <option value="3.5+">3.5+ Stars</option>
            </select>
            <ChevronDown className="w-4 h-4 text-gray-600 absolute right-2 top-1/2 transform -translate-y-1/2 pointer-events-none" />
          </div>

          {/* Login Button */}
          <button
            onClick={handleLoginClick}
            className="flex items-center space-x-1 px-2 py-1 text-sm font-medium text-white bg-[#00796B] hover:bg-[#00695C] rounded-lg transition-colors w-20 ml-auto"
          >
            <LogIn className="w-4 h-4" />
            <span>Login</span>
          </button>
        </div>
      </div>

      {/* Carousel Section */}
      <div className="px-4 py-3">
        <div className="relative bg-gradient-to-r from-[#00897B] to-[#00796B] rounded-lg p-6 text-white overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-xl font-bold mb-2">
              {carouselItems[currentCarouselIndex].title}
            </h2>
            <p className="text-sm opacity-90 mb-4 leading-relaxed">
              {carouselItems[currentCarouselIndex].subtitle}
            </p>
            <button
              onClick={handleConnectAndPlay}
              className="bg-white text-black px-6 py-3 rounded-lg font-semibold text-sm hover:bg-gray-100 transition-colors"
            >
              {carouselItems[currentCarouselIndex].buttonText}
            </button>
          </div>

          {/* Carousel Navigation */}
          <div className="absolute top-1/2 left-2 transform -translate-y-1/2">
            <button
              onClick={prevCarousel}
              className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
          </div>
          <div className="absolute top-1/2 right-2 transform -translate-y-1/2">
            <button
              onClick={nextCarousel}
              className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Carousel Dots */}
          <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 flex space-x-2">
            {carouselItems.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentCarouselIndex(index)}
                className={`w-2 h-2 rounded-full transition-colors ${
                  index === currentCarouselIndex ? "bg-white" : "bg-white/50"
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Featured Near You Section */}
      <div className="px-4">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-800">
            Featured Near You
          </h2>
          <span className="text-sm text-gray-500">
            {isLoading
              ? "Loading..."
              : `${filteredTurfs.length} turf${
                  filteredTurfs.length !== 1 ? "s" : ""
                } found`}
          </span>
        </div>

        {/* Error Message */}
        {searchError && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-3 mb-4">
            <p className="text-red-700 text-sm">{searchError}</p>
            <button
              onClick={clearAllFilters}
              className="text-red-600 text-sm font-medium hover:underline mt-1"
            >
              Try again
            </button>
          </div>
        )}

        {/* Loading State */}
        {isLoading && (
          <div className="text-center py-8">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-[#00796B]"></div>
            <p className="text-gray-500 mt-2">Searching turfs...</p>
          </div>
        )}

        {/* Results */}
        {!isLoading && filteredTurfs.length === 0 && !searchError ? (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <Search className="w-16 h-16 mx-auto mb-3" />
            </div>
            <h3 className="text-lg font-medium text-gray-600 mb-2">
              No turfs found
            </h3>
            <p className="text-sm text-gray-500 mb-4">
              Try adjusting your search or filters
            </p>
            <button
              onClick={clearAllFilters}
              className="text-[#00796B] text-sm font-medium hover:underline"
            >
              Clear all filters
            </button>
          </div>
        ) : !isLoading && filteredTurfs.length > 0 ? (
          <div className="grid grid-cols-2 gap-3">
            {filteredTurfs.map((turf) => (
              <div
                key={turf.id}
                className="bg-white rounded-lg shadow-sm overflow-hidden cursor-pointer hover:shadow-md transition-shadow"
                onClick={() => handleTurfClick(turf.id)}
              >
                <img
                  src={"1.jpg"}
                  alt={turf.name}
                  className="w-full h-32 object-cover"
                />
                <div className="p-3">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-semibold text-gray-800 text-sm leading-tight flex-1 mr-2">
                      {turf.name}
                    </h3>
                    <div className="flex items-center space-x-1 flex-shrink-0">
                      <Star className="w-3 h-3 text-yellow-400 fill-current" />
                      <span className="text-xs font-medium text-gray-700">
                        {turf.rating || 0}
                      </span>
                      <span className="text-xs text-gray-500">
                        ({turf.reviewCount || 0})
                      </span>
                    </div>
                  </div>

                  <p className="text-xs text-gray-600 mb-2 leading-relaxed line-clamp-2">
                    {turf.description
                      ? turf.description.split(".")[0] + "."
                      : "No description available"}
                  </p>

                  <div className="flex justify-between items-center mb-3">
                    <span className="text-[#00897B] font-bold text-sm">
                      ₹{turf.pricing?.hourlyRate || 0}/hr
                    </span>
                    <span className="text-xs text-gray-500">
                      (Upto {turf.maxPlayers || 0} players)
                    </span>
                  </div>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleTurfClick(turf.id);
                    }}
                    className="w-full bg-white text-[#00897B] py-2 rounded-lg text-xs font-semibold hover:bg-[#00796B] hover:text-white transition-colors border border-[#00897B]"
                  >
                    Book Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : null}
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-2">
        <div className="flex justify-around items-center">
          <button className="flex flex-col items-center space-y-1 py-2">
            <Home className="w-5 h-5 text-[#00897B]" />
            <span className="text-xs text-[#00897B] font-medium">Home</span>
          </button>
          <button
            onClick={handleMyBookings}
            className="flex flex-col items-center space-y-1 py-2"
          >
            <Calendar className="w-5 h-5 text-gray-400" />
            <span className="text-xs text-gray-400">Bookings</span>
          </button>
          <button
            onClick={handleConnectAndPlay}
            className="flex flex-col items-center space-y-1 py-2"
          >
            <Users className="w-5 h-5 text-gray-400" />
            <span className="text-xs text-gray-400">Connect</span>
          </button>
          <button
            onClick={handleProfile}
            className="flex flex-col items-center space-y-1 py-2"
          >
            <UserCircle className="w-5 h-5 text-gray-400" />
            <span className="text-xs text-gray-400">Profile</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default TurfExplorer;
