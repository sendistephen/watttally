"use client";

import { useId, useState } from "react";
import { STATE_RATES, US_AVERAGE_CENTS_PER_KWH } from "@/lib/rates";
import { CHARGING_EFFICIENCY, fmtUsd } from "@/lib/cost";

const US_OPTION = "US";

export function EvCalculator() {
  const id = useId();
  const [batteryKwh, setBatteryKwh] = useState(75);
  const [milesPerKwh, setMilesPerKwh] = useState(3.5);
  const [milesPerMonth, setMilesPerMonth] = useState(1100);
  const [stateCode, setStateCode] = useState(US_OPTION);

  const rate =
    stateCode === US_OPTION
      ? US_AVERAGE_CENTS_PER_KWH
      : STATE_RATES.find((s) => s.code === stateCode)?.centsPerKwh ??
        US_AVERAGE_CENTS_PER_KWH;

  const fullCharge = (batteryKwh / CHARGING_EFFICIENCY) * (rate / 100);
  const perMile = rate / 100 / (milesPerKwh * CHARGING_EFFICIENCY);
  const perMonth = perMile * milesPerMonth;

  return (
    <section
      aria-label="EV home charging cost calculator"
      className="border-2 border-ink bg-card shadow-[6px_6px_0_0_var(--color-amber)]"
    >
      <h2 className="border-b-2 border-ink px-5 py-3 font-[family-name:var(--font-display)] text-lg font-bold">
        Home charging cost calculator
      </h2>
      <div className="grid gap-6 p-5 sm:grid-cols-2">
        <div className="space-y-5">
          <div>
            <label htmlFor={`${id}-battery`} className="mb-1 block text-sm font-semibold">
              Battery size <span className="num text-amber-deep">{batteryKwh} kWh</span>
            </label>
            <input
              id={`${id}-battery`}
              type="range"
              min={40}
              max={130}
              step={1}
              value={batteryKwh}
              onChange={(e) => setBatteryKwh(Number(e.target.value))}
              className="w-full accent-[var(--color-amber-deep)]"
            />
          </div>
          <div>
            <label htmlFor={`${id}-eff`} className="mb-1 block text-sm font-semibold">
              Efficiency <span className="num text-amber-deep">{milesPerKwh.toFixed(1)} mi/kWh</span>
            </label>
            <input
              id={`${id}-eff`}
              type="range"
              min={2}
              max={4.8}
              step={0.1}
              value={milesPerKwh}
              onChange={(e) => setMilesPerKwh(Number(e.target.value))}
              className="w-full accent-[var(--color-amber-deep)]"
            />
            <p className="mt-1 text-xs text-ink-soft">
              Sedans ~3.5–4.5, crossovers ~3–3.5, trucks ~2–2.5
            </p>
          </div>
          <div>
            <label htmlFor={`${id}-miles`} className="mb-1 block text-sm font-semibold">
              Miles driven per month
            </label>
            <input
              id={`${id}-miles`}
              type="number"
              inputMode="numeric"
              min={0}
              max={10000}
              value={milesPerMonth}
              onChange={(e) => setMilesPerMonth(Number(e.target.value))}
              className="num w-full border-2 border-ink bg-paper px-3 py-2 text-lg outline-none focus:border-amber-deep"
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
            <div className="flex items-baseline justify-between px-4 py-2.5">
              <dt className="text-sm text-ink-soft">Full charge (0→100%)</dt>
              <dd className="num text-lg font-semibold">{fmtUsd(fullCharge)}</dd>
            </div>
            <div className="flex items-baseline justify-between px-4 py-2.5">
              <dt className="text-sm text-ink-soft">Per 100 miles</dt>
              <dd className="num text-lg font-semibold">{fmtUsd(perMile * 100)}</dd>
            </div>
            <div className="flex items-baseline justify-between px-4 py-2.5">
              <dt className="text-sm text-ink-soft">Per month</dt>
              <dd className="num text-lg font-semibold">{fmtUsd(perMonth)}</dd>
            </div>
            <div className="flex items-baseline justify-between px-4 py-2.5">
              <dt className="text-sm text-ink-soft">Per year</dt>
              <dd className="num text-lg font-semibold">{fmtUsd(perMonth * 12)}</dd>
            </div>
          </dl>
          <p className="mt-3 text-xs leading-relaxed text-ink-soft">
            Assumes 90% charging efficiency — about 10% of wall electricity is lost
            as heat during AC charging, so we count what your meter sees, not what
            the battery stores.
          </p>
        </div>
      </div>
    </section>
  );
}
