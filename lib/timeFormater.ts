import dayjs from "dayjs";
import customParseFormat from "dayjs/plugin/customParseFormat";

dayjs.extend(customParseFormat);

export function to12Hour(time24: string, endFormat: boolean = true): string {
  const parsed = dayjs(time24, "HH:mm", true);

  if (!parsed.isValid()) {
    console.error("Invalid 24h time:", time24);
    return time24; // fail-safe
  }

  return endFormat ? parsed.format("h:mm A") : parsed.format("h:mm");
}
