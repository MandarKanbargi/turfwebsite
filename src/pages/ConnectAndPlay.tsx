"use client";

import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { ArrowLeft, Home, Calendar, Users, User, Phone } from "lucide-react";

interface BookingData {
  turfId: string;
  turfName: string;
  location: string;
  sport: string;
  date: string;
  timeSlot: string;
  duration: string;
  players: number;
  turfFee: number;
  platformFee: number;
  payableNow: number;
  rating: number;
  reviewCount: number;
  connectAndPlay: boolean;
  turfImage: string;
  description: string;
  socialLinks: any;
  partOfDay: string;
  phone: number;
}

interface Player {
  id: string;
  name: string;
  description: string;
  avatar?: string;
}

const ConnectAndPlay = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const bookingData = location.state as BookingData;
  const [isVisible, setIsVisible] = useState(true);

  const handlePlayerCall = (playerId: string) => {
    // In a real app, this would initiate a call or open a contact modal
    console.log(`Calling player ${playerId}`);
  };

  // Update the handleProceedToBooking function to also save booking data
  const handleProceedToBooking = () => {
    // Save booking to localStorage before navigating to booking summary
    const existingBookings = JSON.parse(
      localStorage.getItem("userBookings") || "[]"
    );

    // Update booking status to active and add payment timestamp
    const confirmedBooking = {
      ...bookingData,
      status: "active",
      paymentDate: new Date().toISOString(),
      paymentAmount: bookingData.payableNow,
    };

    // Add new booking to the beginning of the array (most recent first)
    const updatedBookings = [confirmedBooking, ...existingBookings];
    localStorage.setItem("userBookings", JSON.stringify(updatedBookings));

    // Navigate to bookings page with success message
    navigate("/my-bookings", {
      state: {
        newBooking: confirmedBooking,
        showSuccessMessage: true,
      },
    });
  };

  // Handle case where booking data is not available
  if (!bookingData) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-xl font-semibold text-gray-800 mb-2">
            No booking data found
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

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm px-4 py-3 flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center">
          <button onClick={() => navigate(-1)} className="mr-3">
            <ArrowLeft className="w-6 h-6 text-gray-600" />
          </button>
          <div className="flex items-center space-x-2">
            {/* <div className="w-8 h-8 bg-[#00897B] rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-sm">E</span>
            </div> */}
            <span className="text-lg font-semibold text-gray-800">
              Connect and Play
            </span>
          </div>
        </div>
      </div>

      {/* Visibility Toggle */}
      <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-200 mb-2 mt-3">
        <div className="flex items-center justify-between">
          <span className="text-gray-800 font-medium">
            {"You're visible in Connect & Play"}
          </span>
          <button
            onClick={() => setIsVisible(!isVisible)}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
              isVisible ? "bg-[#00897B]" : "bg-gray-300"
            }`}
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                isVisible ? "translate-x-6" : "translate-x-1"
              }`}
            />
          </button>
        </div>
      </div>

      {/* Booking Details Card */}
      <div className="px-3 py-2">
        <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-200 mb-4">
          <div className="flex items-center space-x-25">
            <h3 className="font-semibold text-gray-800 mb-3">
              Your Booking Details
            </h3>
            <Phone className="w-5 h-5 text-green-400 " />
          </div>
          <div className="space-y-2 text-sm">
            <div className="flex items-center space-x-2">
              <Home className="w-4 h-4 text-gray-500" />
              <span className="text-gray-600">{bookingData.turfName}</span>
            </div>
            <div className="flex items-center space-x-2">
              <Calendar className="w-4 h-4 text-gray-500" />
              <span className="text-gray-600">{bookingData.date}</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="w-4 h-4 text-center text-gray-500 text-xs">
                ⏰
              </span>
              <span className="text-gray-600">
                {bookingData.timeSlot} ({bookingData.partOfDay})
              </span>
            </div>
            <div className="flex items-center space-x-2">
              <Users className="w-4 h-4 text-gray-500" />
              <span className="text-gray-600">
                We are a team of {bookingData.players} players.
              </span>
            </div>
          </div>
        </div>

        {/* Continue Button */}
        {/* <div className="mt-67 pb-6">
          <button
            onClick={handleProceedToBooking}
            className="w-full py-4 bg-[#00897B] text-white rounded-lg font-semibold text-lg hover:bg-[#00796B] transition-colors"
          >
            Continue to Booking Summary
          </button>
        </div> */}
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200">
        <div className="flex items-center justify-around py-2">
          <button className="flex flex-col items-center py-2 px-4">
            <Home className="w-5 h-5 text-gray-400" />
            <span className="text-xs text-gray-400 mt-1">Home</span>
          </button>
          <button className="flex flex-col items-center py-2 px-4">
            <Calendar className="w-5 h-5 text-gray-400" />
            <span className="text-xs text-gray-400 mt-1">Bookings</span>
          </button>
          <button className="flex flex-col items-center py-2 px-4">
            <Users className="w-5 h-5 text-[#00897B]" />
            <span className="text-xs text-[#00897B] mt-1">Connect</span>
          </button>
          <button className="flex flex-col items-center py-2 px-4">
            <User className="w-5 h-5 text-gray-400" />
            <span className="text-xs text-gray-400 mt-1">Profile</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConnectAndPlay;
