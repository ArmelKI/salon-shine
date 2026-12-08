const starts = [
  "08:00", "08:30", "09:00", "09:30", "10:00", "10:30",
  "11:00", "11:30", "12:00", "14:00", "14:30", "15:00",
  "15:30", "16:00", "16:30", "17:00", "17:30", "18:00",
  "18:30", "19:00", "19:30",
];

const minutes = (time: string) => {
  const [hours, mins] = time.split(":").map(Number);
  return hours * 60 + mins;
};

const clock = (value: number) => [Math.floor(value / 60), value % 60]
  .map(part => String(part).padStart(2, "0")).join(":");

export function closingTime(day: number) {
  return day === 0 ? "18:00" : "20:00";
}

export function bookingEnd(start: string, duration: number) {
  return clock(minutes(start) + duration);
}

export function bookingStarts(day: number, duration: number) {
  const opening = day === 0 ? "09:00" : "08:00";
  const closing = closingTime(day);
  return starts.filter(start => start >= opening && bookingEnd(start, duration) <= closing);
}
