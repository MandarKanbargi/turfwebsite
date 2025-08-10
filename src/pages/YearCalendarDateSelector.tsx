"use client";

import type React from "react";
import { useState, useRef, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export interface YearCalendarDateSelectorProps {
  selectedDate: Date;
  onDateSelect: (date: Date) => void;
}

const YearCalendarDateSelector: React.FC<YearCalendarDateSelectorProps> = ({
  selectedDate,
  onDateSelect,
}) => {
  const [currentStartIndex, setCurrentStartIndex] = useState(0);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // Generate all dates for the entire year from today
  const generateYearDates = () => {
    const dates = [];
    const today = new Date();
    const startDate = new Date(today);

    // Generate dates for the next 365 days (full year)
    for (let i = 0; i < 365; i++) {
      const date = new Date(startDate);
      date.setDate(startDate.getDate() + i);
      dates.push({
        date: date,
        day: date.getDate(),
        dayName: date.toLocaleDateString("en-US", { weekday: "short" }),
        month: date.toLocaleDateString("en-US", { month: "short" }),
        fullDate: date.toISOString().split("T")[0], // YYYY-MM-DD format
        isToday: date.toDateString() === today.toDateString(),
      });
    }
    return dates;
  };

  const allDates = generateYearDates();
  const visibleDates = 6; // Number of dates to show at once

  // Get the currently visible dates
  const getVisibleDates = () => {
    return allDates.slice(currentStartIndex, currentStartIndex + visibleDates);
  };

  // Navigate to previous dates
  const goToPrevious = () => {
    if (currentStartIndex > 0) {
      setCurrentStartIndex(Math.max(0, currentStartIndex - visibleDates));
    }
  };

  // Navigate to next dates
  const goToNext = () => {
    if (currentStartIndex + visibleDates < allDates.length) {
      setCurrentStartIndex(
        Math.min(
          allDates.length - visibleDates,
          currentStartIndex + visibleDates
        )
      );
    }
  };

  // Handle date selection
  const handleDateSelect = (date: Date) => {
    onDateSelect(date);
  };

  // Check if a date is selected
  const isDateSelected = (date: Date) => {
    return date.toDateString() === selectedDate.toDateString();
  };

  // Auto-scroll to show selected date if it's not visible
  useEffect(() => {
    const selectedIndex = allDates.findIndex(
      (dateObj) => dateObj.date.toDateString() === selectedDate.toDateString()
    );
    if (selectedIndex !== -1) {
      // If selected date is not in current visible range, adjust the view
      if (
        selectedIndex < currentStartIndex ||
        selectedIndex >= currentStartIndex + visibleDates
      ) {
        const newStartIndex = Math.max(
          0,
          Math.min(
            selectedIndex - Math.floor(visibleDates / 2),
            allDates.length - visibleDates
          )
        );
        setCurrentStartIndex(newStartIndex);
      }
    }
  }, [selectedDate, allDates, currentStartIndex, visibleDates]);

  const visibleDatesData = getVisibleDates();
  const canGoPrevious = currentStartIndex > 0;
  const canGoNext = currentStartIndex + visibleDates < allDates.length;

  return (
    <div className="w-full max-w-lg">
      <div className="relative flex items-center">
        {/* Previous Button */}
        <button
          onClick={goToPrevious}
          disabled={!canGoPrevious}
          className={`absolute left-0 z-10 p-2 rounded-full shadow-md transition-all duration-200 ${
            canGoPrevious
              ? "bg-white hover:bg-gray-50 text-gray-700 hover:text-gray-900 border border-gray-200"
              : "bg-gray-100 text-gray-400 cursor-not-allowed border border-gray-200"
          }`}
          aria-label="Previous dates"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        {/* Dates Container */}
        <div
          ref={scrollContainerRef}
          className="flex space-x-3 overflow-hidden px-5 py-2"
        >
          {visibleDatesData.map((dateObj, index) => (
            <button
              key={dateObj.fullDate}
              onClick={() => handleDateSelect(dateObj.date)}
              className={`flex-shrink-0 px-3 py-3 rounded-xl border text-center min-w-[60px] transition-all duration-200 transform hover:scale-105 ${
                isDateSelected(dateObj.date)
                  ? "bg-[#00897B] text-white border-[#00897B] shadow-lg"
                  : dateObj.isToday
                  ? "bg-blue-50 text-blue-700 border-blue-200 hover:bg-[#00796B]"
                  : "bg-white text-gray-700 border-gray-200 hover:bg-[#00796B] hover:bg-gray-100"
              }`}
            >
              <div className="text-xs font-medium mb-1">{dateObj.dayName}</div>
              <div className="text-lg font-bold mb-1">{dateObj.day}</div>
              <div className="text-xs">{dateObj.month}</div>
            </button>
          ))}
        </div>

        {/* Next Button */}
        <button
          onClick={goToNext}
          disabled={!canGoNext}
          className={`absolute right-0 z-10 p-2 rounded-full shadow-md transition-all duration-200 ${
            canGoNext
              ? "bg-white hover:bg-gray-50 text-gray-700 hover:text-gray-900 border border-gray-200"
              : "bg-gray-100 text-gray-400 cursor-not-allowed border border-gray-200"
          }`}
          aria-label="Next dates"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* Date Navigation Info */}
      <div className="mt-4 text-center">
        <p className="text-md text-gray-600 mt-1">
          Selected:{" "}
          {selectedDate.toLocaleDateString("en-US", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </p>
      </div>

      {/* Quick Navigation */}
      <div className="mt-4 flex flex-wrap gap-4 justify-center">
        <button
          onClick={() => {
            onDateSelect(new Date());
            setCurrentStartIndex(0);
          }}
          className="px-4 py-2 text-xs bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-lg transition-colors"
        >
          Today
        </button>
        <button
          onClick={() => {
            const nextWeek = new Date();
            nextWeek.setDate(nextWeek.getDate() + 7);
            onDateSelect(nextWeek);
          }}
          className="px-4 py-2 text-xs bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-lg transition-colors"
        >
          Next Week
        </button>
      </div>
    </div>
  );
};

export default YearCalendarDateSelector;
