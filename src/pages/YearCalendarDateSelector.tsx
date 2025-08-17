"use client";

import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface BookingCalendarProps {
  selectedDate: Date;
  onDateSelect: (date: Date) => void;
}

const BookingCalendar = ({
  selectedDate,
  onDateSelect,
}: BookingCalendarProps) => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const generateBookingDays = () => {
    const days = [];
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    for (let i = 0; i < 7; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      days.push(date);
    }
    return days;
  };

  const bookingDays = generateBookingDays();
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: -200, behavior: "smooth" });
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: 200, behavior: "smooth" });
    }
  };

  // const formatDate = (date: Date) => {
  //   return date.toLocaleDateString("en-US", {
  //     month: "short",
  //     day: "numeric",
  //   });
  // };

  const formatDay = (date: Date) => {
    return date.toLocaleDateString("en-US", { weekday: "short" });
  };

  const isSelected = (date: Date) => {
    return date.toDateString() === selectedDate.toDateString();
  };

  const getDisplayMonthYear = () => {
    const firstDay = bookingDays[0];
    const lastDay = bookingDays[bookingDays.length - 1];

    if (firstDay.getMonth() === lastDay.getMonth()) {
      return firstDay.toLocaleDateString("en-US", {
        month: "long",
        year: "numeric",
      });
    } else {
      return `${firstDay.toLocaleDateString("en-US", {
        month: "short",
      })} - ${lastDay.toLocaleDateString("en-US", {
        month: "short",
        year: "numeric",
      })}`;
    }
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-2">
      <div className="flex items-center justify-between mb-4">
        <button
          onClick={scrollLeft}
          className="p-2 hover:bg-gray-100 rounded-full"
        >
          <ChevronLeft className="w-5 h-5 text-gray-600" />
        </button>
        <h3 className="text-lg font-semibold text-gray-800">
          {getDisplayMonthYear()}
        </h3>
        <button
          onClick={scrollRight}
          className="p-2 hover:bg-gray-100 rounded-full"
        >
          <ChevronRight className="w-5 h-5 text-gray-600" />
        </button>
      </div>

      <div
        ref={scrollContainerRef}
        className="flex gap-3 overflow-x-auto scrollbar-hide pb-2"
        style={{
          scrollSnapType: "x mandatory",
          WebkitOverflowScrolling: "touch",
        }}
      >
        {bookingDays.map((date, index) => (
          <button
            key={index}
            onClick={() => onDateSelect(date)}
            className={`flex-shrink-0 p-4 rounded-lg text-center transition-colors min-w-[60px] scroll-snap-align-start ${
              isSelected(date)
                ? "bg-[#00897B] text-white shadow-md"
                : "bg-gray-100 text-gray-900 hover:bg-gray-200"
            }`}
            style={{ scrollSnapAlign: "start" }}
          >
            <div className="text-xs font-medium mb-1 uppercase">
              {formatDay(date)}
            </div>
            <div className="text-lg font-bold">{date.getDate()}</div>
            {/* <div className="text-xs opacity-75">
              {date.toLocaleDateString("en-US", { month: "short" })}
            </div> */}
          </button>
        ))}
      </div>

      <div className="flex justify-center mt-3 gap-1">
        {Array.from({ length: Math.ceil(bookingDays.length / 4) }).map(
          (_, index) => (
            <div key={index} className="w-2 h-2 rounded-full bg-gray-300" />
          )
        )}
      </div>
    </div>
  );
};

export default BookingCalendar;
