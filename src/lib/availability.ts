import { Attorney } from "@/types";
import { ATTORNEYS } from "@/data/attorneys";

export const DEMO_TIMEZONE = "UTC+00:00 (Demonstration Time)";

export function formatDateISO(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function isPastDate(dateISO: string): boolean {
  const todayISO = formatDateISO(new Date());
  return dateISO < todayISO;
}

export function isWeekend(dateISO: string): boolean {
  const [y, m, d] = dateISO.split("-").map(Number);
  const dt = new Date(y, m - 1, d);
  const day = dt.getDay();
  return day === 0 || day === 6;
}

export interface TimeSlotOption {
  time: string; // "09:00"
  label: string; // "09:00 AM"
  available: boolean;
}

function formatTimeLabel(hour: number, minute: number): string {
  const period = hour >= 12 ? "PM" : "AM";
  const displayHour = hour % 12 === 0 ? 12 : hour % 12;
  return `${String(displayHour).padStart(2, "0")}:${String(minute).padStart(
    2,
    "0"
  )} ${period}`;
}

/**
 * Generates illustrative time slots for a given date, attorney (or "any"), and duration.
 * Respects working hours, configured breaks, and closing times.
 */
export function generateTimeSlots(
  dateISO: string,
  attorneySlug: string | "any" | null,
  durationMinutes: 30 | 45 | 60
): TimeSlotOption[] {
  if (!dateISO || isPastDate(dateISO) || isWeekend(dateISO)) {
    return [];
  }

  let startHour = 9;
  let endHour = 17;
  let breakStart = 12;
  let breakEnd = 13;

  if (attorneySlug && attorneySlug !== "any") {
    const attorney: Attorney | undefined = ATTORNEYS.find(
      (a) => a.slug === attorneySlug
    );
    if (attorney) {
      startHour = attorney.workingHours.startHour;
      endHour = attorney.workingHours.endHour;
      breakStart = attorney.workingHours.breakStartHour ?? 12;
      breakEnd = attorney.workingHours.breakEndHour ?? 13;
    }
  }

  const slots: TimeSlotOption[] = [];
  const startMinutes = startHour * 60;
  const endMinutes = endHour * 60;
  const breakStartMin = breakStart * 60;
  const breakEndMin = breakEnd * 60;

  // Deterministic pseudo-availability based on date string
  const dateHash = dateISO
    .split("")
    .reduce((acc, ch) => acc + ch.charCodeAt(0), 0);

  for (let m = startMinutes; m + durationMinutes <= endMinutes; m += 30) {
    const slotEnd = m + durationMinutes;
    // Skip if overlaps with configured break
    if (m < breakEndMin && slotEnd > breakStartMin) {
      continue;
    }
    const hour = Math.floor(m / 60);
    const minute = m % 60;
    const time = `${String(hour).padStart(2, "0")}:${String(minute).padStart(
      2,
      "0"
    )}`;
    const available = (dateHash + hour + minute) % 5 !== 0;
    slots.push({
      time,
      label: formatTimeLabel(hour, minute),
      available,
    });
  }

  return slots;
}
