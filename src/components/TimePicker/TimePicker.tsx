import React, { useState, useRef, useEffect } from "react";
import { cn } from "../../utils/cn";
import { Icon } from "../Icon/Icon";

export interface TimePickerProps {
  value?: string;
  onChange?: (time: string) => void;
  isOpen?: boolean;
  onClose?: () => void;
  onOpen?: () => void;
  disabled?: boolean;
  minTime?: string;
  maxTime?: string;
  use24Hour?: boolean;
  className?: string;
}

const TimePicker: React.FC<TimePickerProps> = ({
  value = "",
  onChange,
  isOpen = false,
  onClose,
  onOpen,
  disabled = false,
  minTime,
  maxTime,
  use24Hour = true,
  className,
}) => {
  const [selectedHour, setSelectedHour] = useState<number>(0);
  const [selectedMinute, setSelectedMinute] = useState<number>(0);
  const [isHourFocused, setIsHourFocused] = useState<boolean>(false);
  const [isMinuteFocused, setIsMinuteFocused] = useState<boolean>(false);

  const timePickerRef = useRef<HTMLDivElement>(null);
  const hourInputRef = useRef<HTMLInputElement>(null);
  const minuteInputRef = useRef<HTMLInputElement>(null);

  const parseTime = (timeStr: string): { hour: number; minute: number } => {
    if (!timeStr || !timeStr.includes(":")) {
      return { hour: 0, minute: 0 };
    }
    const [hour, minute] = timeStr.split(":").map(Number);
    return { hour: hour || 0, minute: minute || 0 };
  };

  const formatTime = (hour: number, minute: number): string => {
    const h = hour.toString().padStart(2, "0");
    const m = minute.toString().padStart(2, "0");
    return `${h}:${m}`;
  };

  useEffect(() => {
    const { hour, minute } = parseTime(value);
    setSelectedHour(hour);
    setSelectedMinute(minute);
  }, [value]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        timePickerRef.current &&
        !timePickerRef.current.contains(event.target as Node)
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

  const handleHourChange = (newHour: number) => {
    if (disabled) return;

    const hour = Math.max(0, Math.min(use24Hour ? 23 : 12, newHour));
    setSelectedHour(hour);

    const newTime = formatTime(hour, selectedMinute);
    onChange?.(newTime);
  };

  const handleMinuteChange = (newMinute: number) => {
    if (disabled) return;

    const minute = Math.max(0, Math.min(59, newMinute));
    setSelectedMinute(minute);

    const newTime = formatTime(selectedHour, minute);
    onChange?.(newTime);
  };

  const hourOptions = Array.from({ length: use24Hour ? 24 : 12 }, (_, i) => {
    const hour = use24Hour ? i : i + 1;
    return hour;
  });

  const minuteOptions = Array.from({ length: 13 }, (_, i) => i * 5);

  if (!isOpen) return null;

  return (
    <div
      ref={timePickerRef}
      className={cn(
        "absolute z-50 bg-white border border-outline-primary rounded-lg shadow-lg",
        "w-[153px] p-4",
        className
      )}
    >
      <div className="flex items-center justify-center gap-4 mb-4">
        <div className="flex flex-col items-center w-full">
          <div className="relative flex flex-col max-h-[200px] overflow-y-scroll gap-2">
            {hourOptions.map((hour) => (
              <div
                key={hour}
                className="h-10 flex items-center justify-center cursor-pointer"
                onClick={() => handleHourChange(hour)}
              >
                {hour.toString().padStart(2, "0")}
              </div>
            ))}
          </div>
        </div>

        <div className="text-body1-m font-medium text-label-primary">:</div>

        <div className="flex flex-col items-center w-full">
          <div className="relative flex flex-col max-h-[200px] overflow-y-scroll gap-2">
            {minuteOptions.map((minute) => (
              <div
                key={minute}
                className="h-10 flex items-center justify-center cursor-pointer"
                onClick={() => handleMinuteChange(minute)}
              >
                {minute.toString().padStart(2, "0")}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export { TimePicker };
