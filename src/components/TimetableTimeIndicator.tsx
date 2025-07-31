import React from "react";

interface TimeIndicatorData {
    position: number;
    color: string;
    isActive: boolean;
}

interface TimetableTimeIndicatorProps {
    timeData: TimeIndicatorData;
    showTimeLabel?: boolean;
    showDot?: boolean;
    className?: string;
}

const TimetableTimeIndicator: React.FC<TimetableTimeIndicatorProps> = ({
    timeData,
    showTimeLabel = false,
    showDot = true,
    className = "",
}) => {
    return (
        <div
            className={`absolute left-0 right-0 h-0.5 ${timeData.color === "red"
                    ? "bg-red-500 shadow-sm"
                    : "bg-neutral-400"
                } ${className}`}
            style={{ top: `${timeData.position}px` }}
        >
            {/* Dot indicator */}
            {showDot && (
                <div
                    className={`absolute ${showTimeLabel ? "-left-1" : "-right-1"
                        } -top-1 w-2 h-2 rounded-full ${timeData.color === "red"
                            ? "bg-red-500 shadow-md"
                            : "bg-neutral-400"
                        }`}
                ></div>
            )}

            {/* Time label */}
            {showTimeLabel && timeData.color === "red" && (
                <div className="absolute -left-12 -top-2 text-xs font-medium text-red-600 bg-white px-1 rounded shadow-sm whitespace-nowrap">
                    {new Date().toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                    })}
                </div>
            )}
        </div>
    );
};

export default TimetableTimeIndicator;
