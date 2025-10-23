import React, { useState, useRef, useEffect } from "react";
import { cn } from "../../utils/cn";
import { Icon } from "../Icon/Icon";

export interface DatePickerProps {
  value?: string;
  onChange?: (date: string) => void;
  isOpen?: boolean;
  onClose?: () => void;
  onOpen?: () => void;
  disabled?: boolean;
  minDate?: string;
  maxDate?: string;
  range?: boolean;
  startDate?: string;
  endDate?: string;
  onStartDateChange?: (date: string) => void;
  onEndDateChange?: (date: string) => void;
  className?: string;
}

const DatePicker: React.FC<DatePickerProps> = ({
  value = "",
  onChange,
  isOpen = false,
  onClose,
  onOpen,
  disabled = false,
  minDate,
  maxDate,
  range = false,
  startDate = "",
  endDate = "",
  onStartDateChange,
  onEndDateChange,
  className,
}) => {
  const [currentMonth, setCurrentMonth] = useState<number>(
    new Date().getMonth()
  );
  const [currentYear, setCurrentYear] = useState<number>(
    new Date().getFullYear()
  );
  const [selectedDate, setSelectedDate] = useState<string>(value);
  const [rangeStartDate, setRangeStartDate] = useState<string>(startDate);
  const [rangeEndDate, setRangeEndDate] = useState<string>(endDate);
  const [isSelectingEndDate, setIsSelectingEndDate] = useState<boolean>(false);

  const datePickerRef = useRef<HTMLDivElement>(null);

  // Date parsing function
  const parseDate = (dateStr: string): Date | null => {
    if (!dateStr) return null;
    const date = new Date(dateStr);
    return isNaN(date.getTime()) ? null : date;
  };

  const formatDate = (date: Date): string => {
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(
      2,
      "0"
    )}-${String(date.getDate()).padStart(2, "0")}`;
  };

  useEffect(() => {
    if (range) {
      setRangeStartDate(startDate);
      setRangeEndDate(endDate);
    } else {
      setSelectedDate(value);
    }
  }, [value, startDate, endDate, range]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        datePickerRef.current &&
        !datePickerRef.current.contains(event.target as Node)
      ) {
        onClose?.();
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      return () =>
        document.removeEventListener("mousedown", handleClickOutside);
    }
  }, [isOpen, onClose]);

  const goToPreviousMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear(currentYear - 1);
    } else {
      setCurrentMonth(currentMonth - 1);
    }
  };

  const goToNextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear(currentYear + 1);
    } else {
      setCurrentMonth(currentMonth + 1);
    }
  };

  const handleDateSelect = (date: Date) => {
    if (disabled) return;

    const dateStr = formatDate(date);

    if (minDate && dateStr < minDate) return;
    if (maxDate && dateStr > maxDate) return;

    if (range) {
      if (!rangeStartDate || (rangeStartDate && rangeEndDate)) {
        setRangeStartDate(dateStr);
        setRangeEndDate("");
        setIsSelectingEndDate(true);
        onStartDateChange?.(dateStr);
      } else if (rangeStartDate && !rangeEndDate) {
        if (dateStr >= rangeStartDate) {
          setRangeEndDate(dateStr);
          setIsSelectingEndDate(false);
          onEndDateChange?.(dateStr);
        } else {
          setRangeStartDate(dateStr);
          setRangeEndDate("");
          onStartDateChange?.(dateStr);
        }
      }
    } else {
      setSelectedDate(dateStr);
      onChange?.(dateStr);
    }
  };

  const generateCalendarData = () => {
    const firstDay = new Date(currentYear, currentMonth, 1);
    const lastDay = new Date(currentYear, currentMonth + 1, 0);
    const startDate = new Date(firstDay);
    startDate.setDate(startDate.getDate() - firstDay.getDay());

    const calendarDays = [];
    const currentDate = new Date(startDate);

    for (let i = 0; i < 42; i++) {
      calendarDays.push(new Date(currentDate));
      currentDate.setDate(currentDate.getDate() + 1);
    }

    return calendarDays;
  };

  const isCurrentMonth = (date: Date): boolean => {
    return date.getMonth() === currentMonth;
  };

  const isToday = (date: Date): boolean => {
    const today = new Date();
    return (
      date.getDate() === today.getDate() &&
      date.getMonth() === today.getMonth() &&
      date.getFullYear() === today.getFullYear()
    );
  };

  const isSelected = (date: Date): boolean => {
    const dateStr = formatDate(date);
    if (range) {
      return dateStr === rangeStartDate || dateStr === rangeEndDate;
    }
    return dateStr === selectedDate;
  };

  const isInRange = (date: Date): boolean => {
    if (!range || !rangeStartDate || !rangeEndDate) return false;
    const dateStr = formatDate(date);
    return dateStr > rangeStartDate && dateStr < rangeEndDate;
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

  const dayNames = ["S", "M", "T", "W", "T", "F", "S"];

  if (!isOpen) return null;

  const calendarDays = generateCalendarData();

  return (
    <div
      ref={datePickerRef}
      className={cn(
        "absolute z-50 bg-white border border-outline-primary rounded-lg shadow-lg",
        "w-[280px] p-4",
        className
      )}
    >
      <div className="flex items-center justify-between mb-4">
        <button
          type="button"
          onClick={goToPreviousMonth}
          disabled={disabled}
          className="p-1 hover:bg-gray-100 rounded transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Icon name="chevron-left" size="16" color="#707070" />
        </button>

        <div className="text-body1-m font-medium text-label-primary">
          {monthNames[currentMonth]} {currentYear}
        </div>

        <button
          type="button"
          onClick={goToNextMonth}
          disabled={disabled}
          className="p-1 hover:bg-gray-100 rounded transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Icon name="chevron-right" size="16" color="#707070" />
        </button>
      </div>

      <div className="grid grid-cols-7 gap-1 mb-2">
        {dayNames.map((day, index) => (
          <div
            key={`${day}-${index}`}
            className="h-8 flex items-center justify-center text-caption text-label-helper"
          >
            {day}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1">
        {calendarDays.map((date, index) => {
          const dateStr = formatDate(date);
          const isCurrentMonthDay = isCurrentMonth(date);
          const isTodayDate = isToday(date);
          const isSelectedDate = isSelected(date);
          const isInRangeDate = isInRange(date);
          const isDisabled = Boolean(
            disabled ||
              (minDate && dateStr < minDate) ||
              (maxDate && dateStr > maxDate)
          );

          return (
            <button
              key={index}
              type="button"
              onClick={() => handleDateSelect(date)}
              disabled={isDisabled}
              className={cn(
                "h-8 w-8 flex items-center justify-center text-caption rounded transition-colors",
                "hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-50",
                !isCurrentMonthDay && "text-label-helper",
                isCurrentMonthDay && "text-label-primary",
                isTodayDate && "bg-blue-100 text-blue-600 font-medium",
                isSelectedDate && "bg-button-primary text-white font-medium",
                isInRangeDate && "bg-blue-50 text-blue-600",
                isDisabled && "text-label-disabled"
              )}
            >
              {date.getDate()}
            </button>
          );
        })}
      </div>

      {range && (rangeStartDate || rangeEndDate) && (
        <div className="mt-4 p-2 bg-gray-50 rounded text-caption text-label-helper">
          {rangeStartDate && !rangeEndDate && (
            <div>Start Date: {rangeStartDate}</div>
          )}
          {rangeStartDate && rangeEndDate && (
            <div>
              {rangeStartDate} - {rangeEndDate}
            </div>
          )}
        </div>
      )}

      <div className="flex gap-2 mt-4">
        <button
          type="button"
          onClick={onClose}
          className="flex-1 px-4 py-2 text-body2-m font-medium text-label-secondary border border-outline-primary rounded-md hover:bg-gray-50 transition-colors"
          disabled={disabled}
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={() => {
            if (range) {
              if (rangeStartDate && rangeEndDate) {
                onClose?.();
              }
            } else {
              if (selectedDate) {
                onChange?.(selectedDate);
                onClose?.();
              }
            }
          }}
          className="flex-1 px-4 py-2 text-body2-m font-medium text-white bg-button-primary rounded-md hover:bg-control-blueHover transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          disabled={
            disabled ||
            (range ? !rangeStartDate || !rangeEndDate : !selectedDate)
          }
        >
          Apply
        </button>
      </div>
    </div>
  );
};

export { DatePicker };
