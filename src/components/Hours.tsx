import * as React from "react";
import type { HolidayHour, HoursWeek, OpenInterval } from "../types/yext";

export interface HoursProps {
  title?: string;
  hours?: HoursWeek;
  holidayHours?: HolidayHour[];
}

const order: (keyof HoursWeek)[] = [
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
  "sunday",
];

const dayLabels: Record<string, string> = {
  monday: "E",
  tuesday: "T",
  wednesday: "K",
  thursday: "N",
  friday: "R",
  saturday: "L",
  sunday: "P",
};

function normalizeTime(t?: string) {
  if (!t) return "";
  if (/^\d{4}$/.test(t)) return `${t.slice(0, 2)}:${t.slice(2)}`;
  return t;
}

function formatIntervals(intervals?: OpenInterval[]) {
  if (!intervals || intervals.length === 0) return "suletud";
  return intervals
    .map((i) => `${normalizeTime(i.start)}–${normalizeTime(i.end)}`)
    .join(", ");
}

function formatDate(dateStr?: string) {
  if (!dateStr) return "";
  const [y, m, d] = dateStr.split("-");
  if (!y || !m || !d) return dateStr;
  return `${d}.${m}.${y}`;
}

/**
 * Groups consecutive days that share identical hours
 * Example:
 * E–R 09:00–17:00 · L 10:00–14:00 · P suletud
 */
function buildWeeklyLine(hours: HoursWeek) {
  const parts: string[] = [];

  let startDay: string | null = null;
  let lastDay: string | null = null;
  let lastValue: string | null = null;

  const flush = () => {
    if (!startDay || !lastValue) return;
    if (startDay === lastDay) {
      parts.push(`${dayLabels[startDay]} ${lastValue}`);
    } else {
      parts.push(`${dayLabels[startDay]}–${dayLabels[lastDay!]} ${lastValue}`);
    }
  };

  order.forEach((dayKey) => {
    const day = hours[dayKey];
    const value = day?.isClosed
      ? "suletud"
      : formatIntervals(day?.openIntervals);

    if (value === lastValue) {
      lastDay = dayKey;
    } else {
      flush();
      startDay = dayKey;
      lastDay = dayKey;
      lastValue = value;
    }
  });

  flush();
  return parts.join(" · ");
}

const Hours: React.FC<HoursProps> = ({
  title = "Lahtiolekuajad",
  hours,
  holidayHours,
}) => {
  if (!hours && (!holidayHours || holidayHours.length === 0)) return null;

  const weeklyLine = hours ? buildWeeklyLine(hours) : "";

  const holidayLine =
    holidayHours
      ?.filter((h) => h?.date)
      .map((h) => {
        const date = formatDate(h.date);
        const value = h.isClosed
          ? "suletud"
          : formatIntervals(h.openIntervals);
        return `${date} ${value}`;
      })
      .join(" · ") || "";

  return (
    <div className="mt-6 text-sm text-pruun leading-relaxed">
      {weeklyLine && (
        <div>
          <span className="font-semibold text-dgreen">{title}:</span>{" "}
          <span>{weeklyLine}</span>
        </div>
      )}

      {holidayLine && (
        <div className="mt-1 text-xs text-slate-600">
          <span className="font-semibold text-dgreen">Pühad:</span>{" "}
          <span>{holidayLine}</span>
        </div>
      )}
    </div>
  );
};

export default Hours;
