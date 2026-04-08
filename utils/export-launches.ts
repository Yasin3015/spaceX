import type { SpaceXLaunch } from "@/types/launch";
import { getLaunchDisplayStatus } from "@/utils/launch-status";

function buildCsv(launches: SpaceXLaunch[]): string {
  const headers = ["mission", "date_utc", "status", "flight_number", "id"];
  const rows = launches.map((l) => [
    `"${l.name.replace(/"/g, '""')}"`,
    `"${l.date_utc}"`,
    `"${getLaunchDisplayStatus(l)}"`,
    l.flight_number,
    `"${l.id}"`,
  ]);
  return [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
}

export function exportLaunchesAsCsv(launches: SpaceXLaunch[], filename = "missions-export.csv") {
  const csv = buildCsv(launches);
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.setAttribute("download", filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
