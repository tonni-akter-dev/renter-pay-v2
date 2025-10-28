"use client";

import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { endOfMonth } from "date-fns";
import { Button } from "../ui/Button";

interface DateRange {
  start: Date | null;
  end: Date | null;
}

type PresetType =
  | "today"
  | "yesterday"
  | "last7"
  | "last30"
  | "month"
  | "year"
  | "custom";

export function DateRangePicker({ closePicker }: { closePicker?: () => void }) {
  const [dateRange, setDateRange] = useState<DateRange>({
    start: null,
    end: null,
  });
  const [currentMonth, setCurrentMonth] = useState(new Date()); // September 2025
  const [selectedPreset, setSelectedPreset] = useState<PresetType>("last7");

  const getDaysInMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
  };

  const getPresetDates = (preset: PresetType): DateRange => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    switch (preset) {
      case "today": {
        setCurrentMonth(new Date());
        return { start: new Date(today), end: new Date(today) };
      }
      case "yesterday": {
        const yesterday = new Date(today);
        yesterday.setDate(yesterday.getDate() - 1);
        setCurrentMonth(new Date());
        return { start: yesterday, end: yesterday };
      }
      case "last7": {
        const start = new Date(today);
        start.setDate(start.getDate() - 6);
        setCurrentMonth(new Date());
        return { start, end: new Date(today) };
      }
      case "last30": {
        const start = new Date(today);
        start.setDate(start.getDate() - 29);
        setCurrentMonth(new Date());
        return { start, end: new Date(today) };
      }
      case "month": {
        const start = new Date(today.getFullYear(), today.getMonth(), 1);
        setCurrentMonth(new Date());
        return { start, end: new Date(endOfMonth(today)) };
      }
      case "year": {
        const start = new Date(today.getFullYear(), 0, 1);
        return { start, end: new Date(today) };
      }
      default:
        return { start: null, end: null };
    }
  };

  const handlePresetClick = (preset: PresetType) => {
    setSelectedPreset(preset);
    if (preset !== "custom") {
      setDateRange(getPresetDates(preset));
    }
  };

  useEffect(() => {
    // Initialize with last 7 days
    setCurrentMonth(new Date());
    setDateRange(getPresetDates("last7"));
  }, []);

  const handleDateClick = (day: number) => {
    const clickedDate = new Date(
      currentMonth.getFullYear(),
      currentMonth.getMonth(),
      day
    );
    clickedDate.setHours(0, 0, 0, 0);

    if (!dateRange.start || (dateRange.start && dateRange.end)) {
      setDateRange({ start: clickedDate, end: null });
    } else if (clickedDate < dateRange.start) {
      setDateRange({ start: clickedDate, end: dateRange.start });
    } else {
      setDateRange({ ...dateRange, end: clickedDate });
    }
    setSelectedPreset("custom");
  };

  const isDateInRange = (day: number): boolean => {
    if (!dateRange.start || !dateRange.end) return false;
    const date = new Date(
      currentMonth.getFullYear(),
      currentMonth.getMonth(),
      day
    );
    return date >= dateRange.start && date <= dateRange.end;
  };

  const isDateStart = (day: number): boolean => {
    if (!dateRange.start) return false;
    const date = new Date(
      currentMonth.getFullYear(),
      currentMonth.getMonth(),
      day
    );
    return date.getTime() === dateRange.start.getTime();
  };

  const isDateEnd = (day: number): boolean => {
    if (!dateRange.end) return false;
    const date = new Date(
      currentMonth.getFullYear(),
      currentMonth.getMonth(),
      day
    );
    return date.getTime() === dateRange.end.getTime();
  };

  const renderCalendarDays = () => {
    const daysInMonth = getDaysInMonth(currentMonth);
    const firstDay = getFirstDayOfMonth(currentMonth);
    const prevMonthDays = getDaysInMonth(
      new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1)
    );

    const days = [];

    // Previous month's days
    for (let i = firstDay - 1; i >= 0; i--) {
      days.push(
        <div
          key={`prev-${i}`}
          className="text-center text-muted-foreground py-1"
        >
          {prevMonthDays - i}
        </div>
      );
    }

    // Current month's days
    for (let day = 1; day <= daysInMonth; day++) {
      const isStart = isDateStart(day);
      const isEnd = isDateEnd(day);
      const inRange = isDateInRange(day);

      days.push(
        <button
          key={`current-${day}`}
          onClick={() => handleDateClick(day)}
          className={`py-1 text-center  transition-colors ${
            isStart
              ? " bg-primary-100 text-primary-400 rounded-s-sm font-semibold"
              : isEnd
              ? "bg-primary-100 text-primary-400 rounded-e-sm font-semibold"
              : inRange
              ? "bg-primary-100 text-primary-400 font-semibold"
              : "text-foreground hover:bg-muted"
          }`}
        >
          {day}
        </button>
      );
    }

    // Next month's days
    const remainingDays = 35 - days.length;
    for (let day = 1; day <= remainingDays; day++) {
      days.push(
        <div
          key={`next-${day}`}
          className="text-center text-muted-foreground py-1"
        >
          {day}
        </div>
      );
    }

    return days;
  };

  const monthYear = currentMonth.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });

  return (
    <div className="bg-white rounded-lg shadow-lg p-4 max-w-2xl w-full">
      <div className="flex gap-4">
        {/* Left Sidebar */}
        <div className="w-40 space-y-1 text-sm shadow-box h-max rounded-lg p-2 flex flex-col">
          <button
            onClick={() => handlePresetClick("today")}
            className={`w-full text-left px-3 py-1 rounded-md transition-colors ${
              selectedPreset === "today"
                ? "bg_gradient text-white"
                : "text-foreground hover:bg-muted"
            }`}
          >
            Today
          </button>
          <button
            onClick={() => handlePresetClick("yesterday")}
            className={`w-full text-left px-3 py-1 rounded-md transition-colors ${
              selectedPreset === "yesterday"
                ? "bg_gradient text-white"
                : "text-foreground hover:bg-muted"
            }`}
          >
            Yesterday
          </button>
          <button
            onClick={() => handlePresetClick("last7")}
            className={`w-full text-left px-3 py-1 rounded-md  transition-colors ${
              selectedPreset === "last7"
                ? "bg_gradient text-white"
                : "text-foreground hover:bg-muted"
            }`}
          >
            Last 7 Days
          </button>
          <button
            onClick={() => handlePresetClick("last30")}
            className={`w-full text-left px-3 py-1 rounded-md transition-colors ${
              selectedPreset === "last30"
                ? "bg_gradient text-white"
                : "text-foreground hover:bg-muted"
            }`}
          >
            Last 30 Days
          </button>
          <button
            onClick={() => handlePresetClick("month")}
            className={`w-full text-left px-3 py-1 rounded-md transition-colors ${
              selectedPreset === "month"
                ? "bg_gradient text-white"
                : "text-foreground hover:bg-muted"
            }`}
          >
            This Month
          </button>
          <button
            onClick={() => handlePresetClick("year")}
            className={`w-full text-left px-3 py-1 rounded-md transition-colors ${
              selectedPreset === "year"
                ? "bg_gradient text-white"
                : "text-foreground hover:bg-muted"
            }`}
          >
            This Year
          </button>
          <button
            onClick={() => handlePresetClick("custom")}
            className={`w-full text-left px-3 py-1 rounded-md transition-colors ${
              selectedPreset === "custom"
                ? "bg_gradient text-white"
                : "text-foreground hover:bg-muted"
            }`}
          >
            Custom Range
          </button>
        </div>

        {/* Calendar */}
        <div className="flex-1">
          {/* Month Navigation */}
          <div className="shadow-box px-3 py-2 rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <Button
                variant={"outline"}
                onClick={() =>
                  setCurrentMonth(
                    new Date(
                      currentMonth.getFullYear(),
                      currentMonth.getMonth() - 1
                    )
                  )
                }
                className="p-2 hover:bg-muted rounded-md transition-colors"
              >
                <ArrowLeft className="w-5 h-5" />
              </Button>
              <h2 className=" font-medium text-sm text-foreground">
                {monthYear}
              </h2>
              <Button
                variant={"outline"}
                onClick={() =>
                  setCurrentMonth(
                    new Date(
                      currentMonth.getFullYear(),
                      currentMonth.getMonth() + 1
                    )
                  )
                }
                className="p-2 hover:bg-muted rounded-md transition-colors"
              >
                <ArrowRight className="w-5 h-5" />
              </Button>
            </div>

            {/* Calendar Grid */}
            <div className="grid grid-cols-7 gap-y-1  mb-2 sh">
              {["S", "M", "T", "W", "T", "F", "S"].map((day, index) => (
                <div
                  key={day + index}
                  className="text-center font-medium text-sm text-muted-foreground py-1 px-2"
                >
                  {day}
                </div>
              ))}
              {renderCalendarDays()}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-end gap-3 mt-4">
            <Button
              variant="outline"
              onClick={() => {
                setDateRange({ start: null, end: null });
                setSelectedPreset("last7");
                if (closePicker) closePicker();
              }}
              className="border-primary-500 text-primary-500 hover:bg-primary-50"
            >
              Cancel
            </Button>
            <Button
              onClick={() => {
              }}
              className="bg_gradient text-white hover:bg-purple-700"
            >
              Apply
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
