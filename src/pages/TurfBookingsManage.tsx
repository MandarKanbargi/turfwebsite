"use client";

import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Calendar,
  List,
  ChevronLeft,
  ChevronRight,
  Eye,
} from "lucide-react";

const BookingsManagement = () => {
  const navigate = useNavigate();
  const [activeView, setActiveView] = useState("calendar");
  const [currentDate, setCurrentDate] = useState(new Date());

  // Mock booking data
  const bookings = [
    {
      id: 1,
      userName: "John Doe",
      sport: "Football",
      date: "2024-01-15",
      time: "10:00 AM - 12:00 PM",
      status: "booked",
      turf: "Main Field A",
      phone: "+1 234-567-8901",
    },
    {
      id: 2,
      userName: "Sarah Smith",
      sport: "Cricket",
      date: "2024-01-15",
      time: "2:00 PM - 4:00 PM",
      status: "cancelled",
      turf: "Cricket Ground B",
      phone: "+1 234-567-8902",
    },
    {
      id: 3,
      userName: "Mike Johnson",
      sport: "Basketball",
      date: "2024-01-16",
      time: "6:00 PM - 8:00 PM",
      status: "pending",
      turf: "Basketball Court C",
      phone: "+1 234-567-8903",
    },
    {
      id: 4,
      userName: "Emily Davis",
      sport: "Tennis",
      date: "2024-01-17",
      time: "9:00 AM - 11:00 AM",
      status: "booked",
      turf: "Tennis Court D",
      phone: "+1 234-567-8904",
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "booked":
        return "bg-green-100 text-green-800";
      case "cancelled":
        return "bg-red-100 text-red-800";
      case "pending":
        return "bg-gray-100 text-gray-800";
      case "completed":
        return "bg-blue-100 text-blue-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusDot = (status: string) => {
    switch (status) {
      case "booked":
        return "bg-green-500";
      case "cancelled":
        return "bg-red-500";
      case "pending":
        return "bg-gray-500";
      case "completed":
        return "bg-blue-500";
      default:
        return "bg-gray-500";
    }
  };

  // Generate calendar days
  const generateCalendarDays = () => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const days = [];

    // Add empty cells for days before the first day of the month
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null);
    }

    // Add days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      const dateStr = `${year}-${String(month + 1).padStart(2, "0")}-${String(
        day
      ).padStart(2, "0")}`;
      const dayBookings = bookings.filter(
        (booking) => booking.date === dateStr
      );
      days.push({ day, bookings: dayBookings });
    }

    return days;
  };

  const navigateMonth = (direction: "prev" | "next") => {
    const newDate = new Date(currentDate);
    const offset = direction === "prev" ? -1 : 1;
    newDate.setMonth(currentDate.getMonth() + offset);
    setCurrentDate(newDate);
  };

  const monthNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Navigation */}
      <nav className="bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between">
        <button
          onClick={() => navigate("/dashboard")}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-gray-700" />
        </button>
        <h1 className="text-xl font-bold text-gray-900">
          Turf Bookings Management
        </h1>
        <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
          {/* <Settings className="w-5 h-5 text-gray-700" /> */}
        </button>
      </nav>

      {/* View Switcher */}
      <div className="bg-white border-b border-gray-200 px-4 py-3">
        <div className="flex space-x-1 bg-gray-100 rounded-lg p-1 max-w-xs mx-auto">
          <button
            onClick={() => setActiveView("calendar")}
            className={`flex-1 flex items-center justify-center space-x-2 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
              activeView === "calendar"
                ? "bg-white text-gray-900 shadow-sm"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            <Calendar className="w-4 h-4" />
            <span>Calendar</span>
          </button>
          <button
            onClick={() => setActiveView("list")}
            className={`flex-1 flex items-center justify-center space-x-2 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
              activeView === "list"
                ? "bg-white text-gray-900 shadow-sm"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            <List className="w-4 h-4" />
            <span>List</span>
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="px-4 py-6">
        {activeView === "calendar" ? (
          <div className="max-w-4xl mx-auto">
            {/* Calendar Header */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 mb-6">
              <div className="flex items-center justify-between p-4 border-b border-gray-200">
                <button
                  onClick={() => navigateMonth("prev")}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <ChevronLeft className="w-5 h-5 text-gray-600" />
                </button>
                <h2 className="text-lg font-semibold text-gray-900">
                  {monthNames[currentDate.getMonth()]}{" "}
                  {currentDate.getFullYear()}
                </h2>
                <button
                  onClick={() => navigateMonth("next")}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <ChevronRight className="w-5 h-5 text-gray-600" />
                </button>
              </div>

              {/* Calendar Grid */}
              <div className="p-4">
                {/* Day Headers */}
                <div className="grid grid-cols-7 gap-1 mb-2">
                  {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(
                    (day) => (
                      <div
                        key={day}
                        className="p-2 text-center text-sm font-medium text-gray-600"
                      >
                        {day}
                      </div>
                    )
                  )}
                </div>

                {/* Calendar Days */}
                <div className="grid grid-cols-7 gap-1">
                  {generateCalendarDays().map((dayData, index) => (
                    <div key={index} className="min-h-[80px] p-1">
                      {dayData && (
                        <div className="h-full border border-gray-200 rounded-lg p-2 hover:bg-gray-50 transition-colors">
                          <div className="text-sm font-medium text-gray-900 mb-1">
                            {dayData.day}
                          </div>
                          <div className="space-y-1">
                            {dayData.bookings.slice(0, 2).map((booking) => (
                              <Link
                                key={booking.id}
                                to={`/booking/${booking.id}`}
                                className="block"
                              >
                                <div className="flex items-center space-x-1">
                                  <div
                                    className={`w-2 h-2 rounded-full ${getStatusDot(
                                      booking.status
                                    )}`}
                                  ></div>
                                  <span className="text-xs text-gray-600 truncate">
                                    {booking.sport}
                                  </span>
                                </div>
                              </Link>
                            ))}
                            {dayData.bookings.length > 2 && (
                              <div className="text-xs text-gray-500">
                                +{dayData.bookings.length - 2} more
                              </div>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Legend */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
              <h3 className="text-sm font-medium text-gray-900 mb-3">
                Status Legend
              </h3>
              <div className="flex flex-wrap gap-4">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="text-sm text-gray-600">Booked</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                  <span className="text-sm text-gray-600">Cancelled</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-gray-500 rounded-full"></div>
                  <span className="text-sm text-gray-600">Pending</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                  <span className="text-sm text-gray-600">Completed</span>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="max-w-4xl mx-auto">
            {/* List View */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200">
              <div className="px-6 py-4 border-b border-gray-200">
                <h2 className="text-lg font-semibold text-gray-900">
                  All Bookings
                </h2>
              </div>
              <div className="divide-y divide-gray-200">
                {bookings.map((booking) => (
                  <div
                    onClick={() => navigate("/user-bookings")}
                    key={booking.id}
                    className="p-6 hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-4 mb-2">
                          <h3 className="text-lg font-medium text-gray-900">
                            {booking.userName}
                          </h3>
                          <span
                            className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(
                              booking.status
                            )}`}
                          >
                            {booking.status.charAt(0).toUpperCase() +
                              booking.status.slice(1)}
                          </span>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-600">
                          <div>
                            <span className="font-medium">Sport:</span>{" "}
                            {booking.sport}
                          </div>
                          <div>
                            <span className="font-medium">Time:</span>{" "}
                            {booking.time}
                          </div>
                          <div>
                            <span className="font-medium">Turf:</span>{" "}
                            {booking.turf}
                          </div>
                        </div>
                        <div className="mt-2 text-sm text-gray-600">
                          <span className="font-medium">Date:</span>{" "}
                          {new Date(booking.date).toLocaleDateString()}
                        </div>
                      </div>
                      <Link
                        to={`/booking/${booking.id}`}
                        className="ml-4 p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                      >
                        <Eye className="w-5 h-5" />
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default BookingsManagement;
