"use client";

import { useId, useState } from "react";
import { STATE_RATES, US_AVERAGE_CENTS_PER_KWH } from "@/lib/rates";
import {
  costPerDay,
  costPerHour,
  costPerMonth,
  costPerYear,
  fmtUsd,
  kwhPerDay,
} from "@/lib/cost";

type Props = {
  /** Preset values from an appliance page; generic defaults otherwise. */
  defaultWatts?: number;
  defaultHoursPerDay?: number;
  dutyCycle?: number;
  /** Explains the duty-cycle assumption when it isn't 1. */
  dutyCycleNote?: string;
  heading?: string;
};

const US_OPTION = "US";

export function CostCalculator({
  defaultWatts = 1000,
  defaultHoursPerDay = 4,
  dutyCycle = 1,
  dutyCycleNote,
  heading = "Electricity cost calculator",
}: Props) {
  const id = useId();
  const [watts, setWatts] = useState(defaultWatts);
  const [hours, setHours] = useState(defaultHoursPerDay);
  const [stateCode, setStateCode] = useState<string>(US_OPTION);

  const rate =
    stateCode === US_OPTION
      ? US_AVERAGE_CENTS_PER_KWH
      : STATE_RATES.find((s) => s.code === stateCode)?.centsPerKwh ??
        US_AVERAGE_CENTS_PER_KWH;

  const safeWatts = Math.min(Math.max(watts || 0, 0), 20000);
  const safeHours = Math.min(Math.max(hours || 0, 0), 24);

  const results = [
    { label: "Per hour (running)", value: costPerHour(safeWatts, rate, dutyCycle) },
    { label: "Per day", value: costPerDay(safeWatts, safeHours, rate, dutyCycle) },
    { label: "Per month", value: costPerMonth(safeWatts, safeHours, rate, dutyCycle) },
    { label: "Per year", value: costPerYear(safeWatts, safeHours, rate, dutyCycle) },
  ];

  return (
    <section
      aria-label={heading}
      className="border-2 border-ink bg-card shadow-[6px_6px_0_0_var(--color-amber)]"
    >
      <h2 className="border-b-2 border-ink px-5 py-3 font-[family-name:var(--font-display)] text-lg font-bold">
        {heading}
      </h2>
      <div className="grid gap-6 p-5 sm:grid-cols-2">
        <div className="space-y-5">
          <div>
            <label htmlFor={`${id}-watts`} className="mb-1 block text-sm font-semibold">
              Power draw (watts)
            </label>
            <input
              id={`${id}-watts`}
              type="number"
              inputMode="numeric"
              min={0}
              max={20000}
              value={watts}
              onChange={(e) => setWatts(Number(e.target.value))}
              className="num w-full border-2 border-ink bg-paper px-3 py-2 text-lg outline-none focus:border-amber-deep"
            />
          </div>
          <div>
            <label htmlFor={`${id}-hours`} className="mb-1 block text-sm font-semibold">
              Hours used per day{" "}
              <span className="num text-amber-deep">{safeHours}h</span>
            </label>
            <input
              id={`${id}-hours`}
              type="range"
              min={0.25}
              max={24}
              step={0.25}
              value={safeHours}
              onChange={(e) => setHours(Number(e.target.value))}
              className="w-full accent-[var(--color-amber-deep)]"
            />
          </div>
          <div>
            <label htmlFor={`${id}-state`} className="mb-1 block text-sm font-semibold">
              Your state
            </label>
            <select
              id={`${id}-state`}
              value={stateCode}
              onChange={(e) => setStateCode(e.target.value)}
              className="w-full border-2 border-ink bg-paper px-3 py-2 outline-none focus:border-amber-deep"
            >
              <option value={US_OPTION}>
                U.S. average ({US_AVERAGE_CENTS_PER_KWH}¢/kWh)
              </option>
              {STATE_RATES.map((s) => (
                <option key={s.code} value={s.code}>
                  {s.name} ({s.centsPerKwh}¢/kWh)
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <dl className="divide-y divide-rule border-2 border-ink">
            {results.map((r) => (
              <div key={r.label} className="flex items-baseline justify-between px-4 py-2.5">
                <dt className="text-sm text-ink-soft">{r.label}</dt>
                <dd className="num text-lg font-semibold">{fmtUsd(r.value)}</dd>
              </div>
            ))}
            <div className="flex items-baseline justify-between bg-paper px-4 py-2.5">
              <dt className="text-sm text-ink-soft">Energy per month</dt>
              <dd className="num text-sm">
                {(kwhPerDay(safeWatts, safeHours, dutyCycle) * 30.4).toFixed(0)} kWh
              </dd>
            </div>
          </dl>
          {dutyCycleNote ? (
            <p className="mt-3 text-xs leading-relaxed text-ink-soft">{dutyCycleNote}</p>
          ) : null}
        </div>
      </div>
    </section>
  );
}
