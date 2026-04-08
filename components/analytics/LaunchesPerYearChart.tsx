"use client";

import { useMemo } from "react";
import {
  CartesianGrid,
  Area,
  AreaChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { SpaceXLaunch } from "@/types/launch";
import { computeLaunchesPerYear } from "@/utils/launch-analytics";

interface LaunchesPerYearChartProps {
  launches: SpaceXLaunch[];
}


export function LaunchesPerYearChart({ launches }: LaunchesPerYearChartProps) {
  const data = useMemo(() => computeLaunchesPerYear(launches), [launches]);

  if (data.length === 0) {
    return (
      <p className="rounded-xl border border-dashed border-slate-600 p-8 text-center text-slate-400">
        No launch data available for analytics.
      </p>
    );
  }

  return (
    <div className="h-[320px] w-full min-w-0">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 8, right: 8, left: -36, bottom: 0 }}>
          <CartesianGrid
            strokeDasharray="3 3"
            className="stroke-slate-700"
          />
          <XAxis
            dataKey="year"
            tick={{ fontSize: 12 }}
            className="fill-slate-400"
          />
          <YAxis
            allowDecimals={false}
            tick={{ fontSize: 12 }}
            className="fill-slate-400"
          />
          <Tooltip
            contentStyle={{
              borderRadius: "0.75rem",
              border: "1px solid rgb(71 85 105)",
              color: "#e2e8f0",
              background: "rgba(2, 6, 23, 0.9)",
            }}
            labelFormatter={(y) => `Year ${y}`}
            formatter={(value) => [value ?? "—", "Launches"]}
          />
          <defs>
            <linearGradient id="lineGradient" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#06b6d4" />
              <stop offset="100%" stopColor="#818cf8" />
            </linearGradient>
            <linearGradient id="colorGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.4} />
              <stop offset="95%" stopColor="#818cf8" stopOpacity={0} />
            </linearGradient>
          </defs>
          <Area
            dataKey="count"
            name="Launches"
            type="monotone"
            stroke="url(#lineGradient)"
            strokeWidth={3}
            fillOpacity={1}
            fill="url(#colorGradient)"
            dot={{ r: 3, fill: "#22d3ee", strokeWidth: 0 }}
            activeDot={{ r: 5, fill: "#22d3ee", strokeWidth: 0 }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
