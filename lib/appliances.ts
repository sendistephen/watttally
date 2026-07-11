/**
 * Appliance specs + page content. Wattage figures are typical ranges for
 * common U.S. residential models; every figure below goes through human
 * review before publish (see REVIEW-CHECKLIST.md at the repo root).
 * Dollar figures in prose assume the national average residential rate —
 * exact numbers on the page are computed from lib/cost.ts at build time.
 */

export type Faq = { q: string; a: string };

export type Appliance = {
  slug: string;
  /** e.g. "Space Heater" */
  name: string;
  /** e.g. "a space heater" — used to compose headings/sentences */
  aName: string;
  wattsMin: number;
  wattsTypical: number;
  wattsMax: number;
  /** Fraction of switched-on time the element/compressor actually draws power */
  dutyCycle: number;
  defaultHoursPerDay: number;
  usageNote: string;
  /** Wattage columns for the cost matrix table */
  wattOptions: number[];
  /** Hours-per-day rows for the cost matrix table */
  hourOptions: number[];
  metaDescription: string;
  intro: string[];
  mathNote: string;
  tips: string[];
  faqs: Faq[];
};

export const APPLIANCES: Appliance[] = [
  {
    slug: "space-heater",
    name: "Space Heater",
    aName: "a space heater",
    wattsMin: 750,
    wattsTypical: 1500,
    wattsMax: 1500,
    dutyCycle: 1,
    defaultHoursPerDay: 6,
    usageNote: "6 hours/day on the high (1,500 W) setting",
    wattOptions: [750, 1000, 1500],
    hourOptions: [1, 4, 6, 8, 12, 24],
    metaDescription:
      "See what a space heater costs to run per hour, per day, and per month in your state, using current EIA electricity rates. Interactive calculator plus cost tables for 750 W and 1,500 W heaters.",
    intro: [
      "Almost every plug-in space heater sold in the United States tops out at 1,500 watts — that's the most a standard 120-volt outlet can safely supply continuously. So unlike most appliances, the wattage question is easy. The cost question is not, because it depends entirely on two things you control: how many hours the heater runs, and what your utility charges per kilowatt-hour, which varies more than threefold between states.",
      "On the high setting, a 1,500-watt heater consumes exactly 1.5 kilowatt-hours every hour it runs. At the national average residential rate, that works out to roughly 28 cents per hour — about $1.70 for a six-hour evening, or a little over $50 a month if you do that daily through the winter. In Washington or Idaho that same habit costs closer to $32 a month; in Connecticut or California it can exceed $90. The calculator below does this math with your state's actual rate.",
      "One thing resistance heaters cannot do is become more efficient: every model, from a $25 box fan heater to a $400 designer tower, converts electricity to heat at the same 1:1 ratio. A higher price buys better safety features, quieter fans, and smarter thermostats — not cheaper heat. The only ways to spend less are to run it fewer hours, heat a smaller space, or use it to zone-heat one room while keeping the central thermostat lower.",
    ],
    mathNote:
      "A heater with a thermostat cycles on and off to hold temperature, so a heater 'on' for 8 hours may only draw power for 5–6 of them. The tables below assume continuous draw — treat them as the ceiling, and use the calculator's hours input to model your real usage.",
    tips: [
      "Zone-heat: drop the central thermostat a few degrees and heat only the occupied room — the savings on whole-house heating usually exceed the heater's cost.",
      "Use the built-in thermostat or a plug-in timer so the heater cycles instead of running flat-out.",
      "The low (750 W) setting costs exactly half as much per hour — in a small room it's often enough.",
      "Never run a space heater on an extension cord or power strip; beyond the fire risk, voltage drop wastes energy as cord heat.",
      "If you heat one room daily all winter, compare against a small heat pump — it delivers the same heat for roughly a third of the electricity.",
    ],
    faqs: [
      {
        q: "How much does it cost to run a 1,500-watt space heater for 24 hours?",
        a: "A 1,500 W heater running continuously uses 36 kWh per day. At the national average residential rate of about 19¢/kWh, that's roughly $6.80 per day, or about $200 a month — which is why running one around the clock is rarely a good idea.",
      },
      {
        q: "Is it cheaper to run a space heater or central heat?",
        a: "For heating one room, the space heater usually wins. For heating the whole house, central systems win — especially heat pumps, which produce 2–3 units of heat per unit of electricity, versus exactly 1 for any plug-in resistance heater.",
      },
      {
        q: "Do 'energy-efficient' space heaters exist?",
        a: "Not in the way ads imply. All resistance heaters are 100% efficient at converting electricity to heat, so a 1,500 W 'efficient' model produces exactly as much heat per dollar as any other 1,500 W model. Features like thermostats and eco modes save money only by running the element fewer minutes per hour.",
      },
      {
        q: "How much does the low setting cost per hour?",
        a: "Most heaters' low setting is 750 W, which costs about 14¢ per hour at the national average rate — exactly half the high setting.",
      },
    ],
  },
  {
    slug: "window-air-conditioner",
    name: "Window Air Conditioner",
    aName: "a window air conditioner",
    wattsMin: 450,
    wattsTypical: 900,
    wattsMax: 1500,
    dutyCycle: 0.75,
    defaultHoursPerDay: 8,
    usageNote: "8 hours/day, 10,000 BTU unit (~900 W), compressor cycling normally",
    wattOptions: [450, 900, 1500],
    hourOptions: [4, 8, 12, 24],
    metaDescription:
      "What a window AC unit costs to run per hour, day, and month in your state — 5,000 to 14,000 BTU sizes, current EIA electricity rates, and an interactive calculator.",
    intro: [
      "A window air conditioner's power draw scales with its cooling capacity: a small 5,000 BTU bedroom unit pulls around 450 watts while running, a common 10,000 BTU unit around 900 watts, and a large 14,000 BTU unit can reach 1,500 watts. But unlike a space heater, an AC compressor cycles on and off as the room reaches temperature — so a unit that's 'on' for eight hours typically draws full power for five to six of them.",
      "Accounting for that cycling, a mid-size 10,000 BTU window unit running eight hours a day costs somewhere around a dollar a day at the national average electricity rate — roughly $31 a month. In cheap-power states like Idaho or North Dakota that drops toward $20; in California or New England the same unit and habits can cost $55–60 a month. Run it around the clock during a heat wave and multiply accordingly.",
      "Efficiency genuinely varies between models, which makes AC different from resistance heating. The measure to check is CEER (Combined Energy Efficiency Ratio) on the yellow EnergyGuide label — a unit with a CEER of 15 delivers the same cooling for about 25% less electricity than one rated 12. Over a few summers, that gap often exceeds the price difference between models.",
    ],
    mathNote:
      "The tables assume a 75% compressor duty cycle — typical for a correctly sized unit on a hot day. An oversized unit short-cycles (lower duty, but clammy air); an undersized one runs continuously (100% duty). Humid climates push duty cycles higher.",
    tips: [
      "Buy the right size: bigger is not better. An oversized unit cools the air before dehumidifying it, leaving the room cold but damp.",
      "Check the CEER rating when buying — the difference between mediocre and efficient is real money every summer.",
      "Each degree you raise the setpoint cuts cooling energy roughly 3–5%. 76°F costs meaningfully less than 71°F.",
      "Seal the gaps around the unit; leaking hot air makes the compressor run longer for the same comfort.",
      "Clean the filter monthly in summer — a clogged filter can add 5–15% to running costs.",
      "Pair with a ceiling fan: moving air feels ~4°F cooler, letting you raise the setpoint.",
    ],
    faqs: [
      {
        q: "How much does it cost to run a window AC unit all day?",
        a: "A typical 10,000 BTU unit (about 900 W, cycling normally) running 24 hours uses roughly 16 kWh — about $3 per day at the national average rate, or $90+ per month. Most households only need that during heat waves.",
      },
      {
        q: "Does a window AC use more electricity than central air?",
        a: "Per hour, far less — a window unit draws 450–1,500 W versus 3,000–5,000 W for central AC. But central air cools the whole house. Cooling only the rooms you occupy with right-sized window units is usually cheaper overall.",
      },
      {
        q: "What does 5,000 BTU vs 12,000 BTU mean for my bill?",
        a: "BTUs measure cooling output, and power draw scales with it. A 5,000 BTU unit costs roughly 8–9¢ per running hour at average rates; a 12,000 BTU unit costs about 2.5 times that. Size to the room: about 20 BTU per square foot is the standard rule.",
      },
    ],
  },
  {
    slug: "central-air-conditioning",
    name: "Central Air Conditioning",
    aName: "central air conditioning",
    wattsMin: 3000,
    wattsTypical: 3500,
    wattsMax: 5000,
    dutyCycle: 0.7,
    defaultHoursPerDay: 8,
    usageNote: "8 hours/day, 3-ton system (~3,500 W), normal cycling",
    wattOptions: [3000, 3500, 5000],
    hourOptions: [4, 8, 12, 16],
    metaDescription:
      "Central air conditioning running costs per day and per month by state, based on system size (tons), current EIA electricity rates, and typical summer usage. Includes calculator.",
    intro: [
      "Central air is usually the single largest line item on a summer electric bill. A typical three-ton system — the size fitted to many 1,500–2,000 sq ft American homes — draws around 3,500 watts while the compressor runs. Larger five-ton systems reach 5,000 watts or more. That's three to five times the draw of the biggest window unit, which is why summer bills in hot states routinely jump by $100 or more.",
      "With normal cycling, a three-ton system running eight hours a day costs roughly $3.70 a day at the national average rate — about $112 a month. In Texas or Florida heat, where systems commonly run twelve or more hours daily through summer, expect $150–250 a month for cooling alone even at those states' below-average electricity rates. In California, with rates near 35¢/kWh, the same runtime can exceed $350.",
      "Age matters enormously here. Efficiency is rated in SEER2, and the minimum for new systems (13.4–14.3 depending on region) already beats most fifteen-year-old installations by 20–40%. If your system predates 2010, a significant share of every cooling dollar is paying for obsolete technology — worth knowing when weighing repair against replacement.",
    ],
    mathNote:
      "The tables assume a 70% compressor duty cycle. 'Hours per day' means hours the system is actively cooling, not hours the thermostat is set — on a 95°F afternoon, an AC may effectively run continuously.",
    tips: [
      "A programmable or smart thermostat that raises the setpoint while you're out typically cuts cooling costs 8–15% with zero comfort loss when you're home.",
      "Change the filter on schedule; restricted airflow forces longer run times.",
      "Have the refrigerant charge and coils checked every couple of years — a dirty condenser coil quietly adds 10–20%.",
      "Shade the outdoor condenser unit if you can do it without blocking airflow.",
      "Seal and insulate ductwork in attics and crawl spaces; leaky ducts waste 20–30% of cooled air in a typical older home.",
      "Each degree of setpoint costs roughly 3–5% of cooling energy — 78°F with fans often feels like 74°F without.",
    ],
    faqs: [
      {
        q: "How much does central air cost per month in summer?",
        a: "For a three-ton system at the national average rate: about $56/month at 4 hours of daily runtime, $112 at 8 hours, and $170+ at 12 hours. Hot-climate summers at high runtimes commonly land between $150 and $250 per month.",
      },
      {
        q: "How many watts does central AC use?",
        a: "Roughly 1,000–1,200 watts per ton of cooling while the compressor runs. A 2-ton system draws about 2,000–2,400 W, a 3-ton about 3,000–3,600 W, and a 5-ton about 5,000–6,000 W, plus a few hundred watts for the air-handler fan.",
      },
      {
        q: "Is it cheaper to leave the AC on all day or turn it off when I leave?",
        a: "Setting the temperature up (not off) while you're away wins. Turning the system fully off lets heat and humidity soak into walls and furniture, and the recovery run costs most of what you saved. A setback of 7–10°F for 8 hours is the standard recommendation.",
      },
    ],
  },
  {
    slug: "clothes-dryer",
    name: "Clothes Dryer",
    aName: "an electric clothes dryer",
    wattsMin: 1800,
    wattsTypical: 3000,
    wattsMax: 5000,
    dutyCycle: 1,
    defaultHoursPerDay: 0.75,
    usageNote: "one ~45-minute load per day, standard 3,000 W electric dryer",
    wattOptions: [1800, 3000, 5000],
    hourOptions: [0.75, 1.5, 2.25],
    metaDescription:
      "What an electric dryer costs per load and per month in your state — standard, large, and heat-pump dryers compared at current EIA electricity rates.",
    intro: [
      "A standard electric clothes dryer draws around 3,000 watts while heating — among the highest draws in the house — but only for the length of a cycle. A typical 45-minute load therefore uses about 2.25 kilowatt-hours: roughly 42 cents at the national average rate. A household running five loads a week spends about $9 a month; a big family doing ten loads or drying heavy towels and bedding can double or triple that.",
      "Per-load cost varies more than people expect. Older or oversized dryers can draw 5,000 watts; overloaded drums and clogged lint screens stretch cycles from 45 minutes toward 90. The same laundry habit that costs $9 a month in a well-maintained machine in Louisiana can cost $35+ in an inefficient one in Massachusetts. The calculator below works in hours — enter your total weekly drying time divided by seven, or use the per-load table.",
      "If you're replacing a dryer, heat-pump models change the math: they draw around 700–1,000 watts and use roughly half to a third of the energy per load, at the cost of longer cycles and a higher purchase price. In high-rate states they typically pay back the premium within the machine's life; at 13¢/kWh in Idaho, they may not.",
    ],
    mathNote:
      "Tables assume the heating element runs for the full cycle, which is approximately true for standard dryers on high heat. 'Hours per day' of 0.75 equals one 45-minute load daily; 1.5 equals two loads, and so on.",
    tips: [
      "Clean the lint screen every load — a restricted screen measurably lengthens cycles.",
      "Use the moisture sensor ('auto dry') instead of timed dry; over-drying is pure waste and hard on fabric.",
      "Dry consecutive loads back-to-back to reuse the heat already in the drum.",
      "Don't overload: one oversized load often takes longer than two right-sized ones.",
      "Check the exterior vent flap and duct for lint buildup yearly — it's a fire risk and an efficiency drain.",
      "A drying rack for the slow items (jeans, hoodies) trims the longest, costliest part of many loads.",
    ],
    faqs: [
      {
        q: "How much does one dryer load cost?",
        a: "A standard 3,000 W electric dryer running a 45-minute cycle uses about 2.25 kWh — roughly 42¢ at the national average rate, ranging from about 28¢ in the cheapest states to over $1 in Hawaii.",
      },
      {
        q: "Is drying clothes at night cheaper?",
        a: "Only if you're on a time-of-use plan. Most U.S. households pay a flat rate, where timing changes nothing. If your utility offers off-peak pricing, night rates can be 30–50% lower — check your bill for 'TOU' or peak/off-peak tiers.",
      },
      {
        q: "Do gas dryers cost less to run?",
        a: "Usually yes — a gas dryer heats with natural gas at a typical cost of 15–25¢ per load in fuel, plus a small amount of electricity for the drum motor. Where gas is already plumbed, running costs are commonly half those of a standard electric model.",
      },
    ],
  },
  {
    slug: "refrigerator",
    name: "Refrigerator",
    aName: "a refrigerator",
    wattsMin: 100,
    wattsTypical: 150,
    wattsMax: 250,
    dutyCycle: 0.35,
    defaultHoursPerDay: 24,
    usageNote: "24 h/day plugged in, compressor cycling ~35% of the time (modern full-size fridge)",
    wattOptions: [100, 150, 250],
    hourOptions: [24],
    metaDescription:
      "How much electricity a refrigerator uses per month and year in your state — modern vs. older models, computed from current EIA electricity rates.",
    intro: [
      "A refrigerator is always plugged in but rarely working hard: the compressor draws around 100–250 watts when running, and it runs roughly a third of the time once the cabinet is cold. A modern full-size fridge therefore uses about 1.2–1.5 kilowatt-hours a day — around $7 a month at the national average rate, or $85 a year. It's usually a top-five electricity user in the home not because it's hungry, but because it never clocks out.",
      "Age is the biggest variable. Efficiency standards have tightened repeatedly since the 1990s, and a pre-2001 fridge can use two to three times the energy of a current ENERGY STAR model doing the same job. That aging 'beer fridge' running in a hot garage is the classic offender: an old unit in a 95°F garage can cost $20+ a month by itself — often more than a new fridge's payment would be.",
      "Since you can't meaningfully change how many hours a fridge runs, the calculator's lever here is the wattage and duty cycle, which stand in for the model's age and condition. If you want a precise number for your unit, the yellow EnergyGuide label lists estimated annual kWh — multiply by your state rate from the table below.",
    ],
    mathNote:
      "A '150 W' fridge at 35% duty uses ~1.26 kWh/day — matching the ~450 kWh/yr typical of modern full-size models. Choose the higher wattage columns to approximate older or garage-kept units, where hot ambient air pushes duty cycles up.",
    tips: [
      "Keep condenser coils (back or underneath) dust-free; a yearly vacuum genuinely helps aging units.",
      "Set 37°F for the fridge, 0°F for the freezer — colder than that costs money for no food-safety benefit.",
      "Check the door gasket with the dollar-bill test: if a closed door won't grip a bill, the gasket is leaking cold air.",
      "A full (but not stuffed) fridge holds temperature better than an empty one.",
      "If a second fridge in the garage is more than 15 years old, price out replacing or retiring it — it's likely the most expensive appliance per useful watt in the house.",
    ],
    faqs: [
      {
        q: "How much does a refrigerator cost to run per month?",
        a: "A modern full-size refrigerator uses roughly 35–45 kWh per month — about $7–9 at the national average rate. Older models, garage units in hot climates, and large side-by-sides with ice makers can run $15–25.",
      },
      {
        q: "Should I unplug my fridge to save money?",
        a: "Not a working kitchen fridge — spoiled food costs more than the electricity. The real candidates are second fridges and old freezers kept nearly empty; unplugging one of those can save $100–250 a year.",
      },
      {
        q: "How many watts does a refrigerator use?",
        a: "Around 100–250 W while the compressor runs, with brief startup surges of 700–1,000 W. Averaged over a day with normal cycling, a modern fridge draws the equivalent of about 50–60 W continuously.",
      },
    ],
  },
  {
    slug: "hot-tub",
    name: "Hot Tub",
    aName: "a hot tub",
    wattsMin: 3000,
    wattsTypical: 4000,
    wattsMax: 6000,
    dutyCycle: 1,
    defaultHoursPerDay: 1.5,
    usageNote: "240 V tub held at 102°F, heater running ~1.5 h/day equivalent (temperate climate)",
    wattOptions: [3000, 4000, 6000],
    hourOptions: [1, 1.5, 2.5, 4],
    metaDescription:
      "What a hot tub adds to your electric bill per month, by state and season — heater wattage, standby losses, and an interactive calculator using current EIA rates.",
    intro: [
      "A hot tub's cost isn't about the hours you soak — it's about holding 300+ gallons at 102°F around the clock. The 240-volt heater in a full-size tub draws 4,000–6,000 watts when running, and how often it runs depends on your climate, your cover, and the tub's insulation. A well-covered modern tub in a temperate climate needs the equivalent of about one to two hours of heater time a day; a poorly insulated tub facing a Minnesota January can need three times that.",
      "In practice that puts a typical tub at $25–50 a month at the national average electricity rate, with the honest range across climates, tub quality, and state rates running from under $20 (efficient tub, mild climate, cheap power) to over $100 (older tub, cold winter, New England rates). Owners' bills spike visibly in winter — heat loss scales with the temperature gap between the water and the outside air.",
      "The cover is the whole game. Nearly all heat escapes from the water surface, so a dense, well-fitting, unwaterlogged cover is the difference between the low and high ends of that range. If your cover has gained noticeable weight, it has absorbed water and lost most of its insulating value — replacing it is the rare accessory that pays for itself.",
    ],
    mathNote:
      "'Hours per day' here means heater runtime equivalent, not soak time. 1.5 h/day at 4,000 W ≈ 6 kWh/day, matching the commonly measured 150–250 kWh/month for insulated tubs in moderate climates. Cold climates: use the 2.5–4 h rows in winter.",
    tips: [
      "Replace a waterlogged cover — it's the single highest-return spend a tub owner can make.",
      "Lower the setpoint to 95–98°F during weeks you won't use the tub; each degree held costs real money in winter.",
      "Run filtration cycles at the minimum your water chemistry allows; pumps add 100–300 W for hours daily.",
      "A floating thermal blanket under the cover cuts evaporation, the main heat-loss path.",
      "Windbreaks help: wind across the cover strips heat like blowing on soup.",
      "On time-of-use plans, schedule heating for off-peak hours.",
    ],
    faqs: [
      {
        q: "How much does a hot tub raise your electric bill?",
        a: "Most owners see $25–50 per month at average rates, with winter months at the high end. Efficient tubs in mild climates with cheap power can stay under $20; older tubs in cold, high-rate states can exceed $100 in January.",
      },
      {
        q: "Does it cost more to keep a hot tub hot or reheat it each time?",
        a: "For regular use (2+ times a week), holding temperature under a good cover is cheaper — reheating 300 gallons from cold takes 8+ hours of full-power heating. If you use the tub rarely, lowering the setpoint between sessions wins.",
      },
      {
        q: "How many watts is a hot tub heater?",
        a: "Full-size 240 V tubs use 4,000–6,000 W heaters (plug-in 120 V models: ~1,500 W, which heat slowly). Circulation pumps add 100–300 W during filtration, and jet pumps 1,500–2,500 W while you're actually soaking.",
      },
    ],
  },
  {
    slug: "pool-pump",
    name: "Pool Pump",
    aName: "a pool pump",
    wattsMin: 1100,
    wattsTypical: 2000,
    wattsMax: 2500,
    dutyCycle: 1,
    defaultHoursPerDay: 8,
    usageNote: "single-speed 1.5 HP pump (~2,000 W), 8 h/day in season",
    wattOptions: [1100, 2000, 2500],
    hourOptions: [4, 6, 8, 12],
    metaDescription:
      "Pool pump running costs per month by state — single-speed vs. variable-speed, hours per day, and an interactive calculator using current EIA electricity rates.",
    intro: [
      "A single-speed 1.5-horsepower pool pump draws about 2,000 watts — and unlike most appliances on this site, it's typically scheduled to run six to twelve hours every day of the swim season. That combination makes the pump, not the house, the biggest electricity user at many homes with pools: eight hours daily costs about $92 a month at the national average rate, and over $170 in California, where pools are most common.",
      "This is also the appliance with the clearest fix. A variable-speed pump moving the same daily water volume at low speed uses 50–80% less energy, because pumping power rises with the cube of motor speed — half speed moves half the water for roughly one-eighth the power. Replacing a single-speed pump commonly saves $40–100 a month in season, which is why several states now effectively require variable-speed models for new installations and why utilities offer rebates for the swap.",
      "If a new pump isn't in the budget, runtime is the lever: most residential pools only need one full turnover of the water per day, which many pumps achieve in 6–8 hours, not the 10–12 some installers set by default. Cutting two hours a day from a 2,000-watt pump saves about $23 a month at average rates.",
    ],
    mathNote:
      "Tables assume full rated draw for the scheduled hours — accurate for single-speed pumps. For a variable-speed pump at low RPM, use the 1,100 W column at your runtime as a rough (still conservative) proxy, or take 20–50% of the single-speed figure.",
    tips: [
      "Upgrade to a variable-speed pump when the current one fails — or before; payback is typically 1–3 seasons. Check your utility for rebates.",
      "Run one turnover per day: pool volume ÷ pump flow rate = hours needed. Many pools are over-circulated.",
      "Keep skimmer and pump baskets clear and filters backwashed — a strained pump moves less water per watt.",
      "On time-of-use plans, run the pump overnight at off-peak rates.",
      "Downsizing matters at replacement: an oversized pump wastes energy at every hour it runs.",
    ],
    faqs: [
      {
        q: "How much does it cost to run a pool pump 24 hours a day?",
        a: "A 2,000 W single-speed pump running continuously uses 48 kWh/day — about $9 per day or $275 per month at the national average rate. Almost no residential pool needs that; one water turnover per day is the standard target.",
      },
      {
        q: "How many hours a day should a pool pump run?",
        a: "Long enough to filter the pool's full volume once — commonly 6–8 hours for typical residential pools and pumps. Heavy use, hot weather, or algae problems may justify more temporarily.",
      },
      {
        q: "How much does a variable-speed pool pump save?",
        a: "Typically 50–80% of pump energy. If a single-speed pump costs you $90 a month, a variable-speed replacement doing the same filtration usually lands between $20 and $45 — often saving $300–700 per season.",
      },
    ],
  },
  {
    slug: "gaming-pc",
    name: "Gaming PC",
    aName: "a gaming PC",
    wattsMin: 250,
    wattsTypical: 450,
    wattsMax: 800,
    dutyCycle: 1,
    defaultHoursPerDay: 4,
    usageNote: "mid-to-high-end desktop (~450 W under load) + monitor, 4 h/day gaming",
    wattOptions: [250, 450, 800],
    hourOptions: [2, 4, 8, 24],
    metaDescription:
      "What a gaming PC costs to run per hour, month, and year in your state — by GPU tier and hours played, at current EIA electricity rates.",
    intro: [
      "A gaming PC's real-world draw depends almost entirely on the graphics card and what you're asking of it. A mid-range build pulls 250–350 watts in a demanding game; a high-end rig with a flagship GPU can sustain 500–800 watts. Add 20–40 watts for a monitor. But the same machine browsing the web or sitting on the desktop idles at 60–120 watts — the headline wattage only applies while you're actually gaming.",
      "In money terms, a 450-watt session costs about 8–9 cents an hour at the national average rate. Four hours a night lands around $10 a month; a heavy eight-hour daily habit on a high-end rig is $25–45 depending on the state. Compared with the price of the hardware itself, electricity is a minor cost — but the always-on machine is a different story.",
      "Leaving a PC running 24/7 at idle wastes more than most gaming does: 100 idle watts around the clock is about $14 a month at average rates, more than the actual gaming cost of most players. Sleep mode drops that to 1–5 watts. If your machine needs to stay up for downloads or remote access, that's a choice with a visible price tag — the calculator's 24-hour row shows it for your state.",
    ],
    mathNote:
      "Tables assume the listed wattage for the full hours entered — realistic for gaming sessions. For mixed use, model gaming hours at 450–800 W and desktop hours at ~100 W separately, then add the results.",
    tips: [
      "Enable sleep after 15–30 minutes idle; it's the biggest saving available and costs nothing.",
      "Cap your frame rate at your monitor's refresh rate — rendering 240 fps for a 144 Hz panel burns watts for frames you never see.",
      "Undervolting a modern GPU often cuts 10–20% of power at a few percent performance cost.",
      "An 80 PLUS Gold or better power supply wastes less as heat, which also means less fan noise and summer AC load.",
      "Check what's auto-starting: game launchers and background apps keep an 'idle' machine drawing more than it should.",
    ],
    faqs: [
      {
        q: "How much electricity does a gaming PC use per month?",
        a: "At four hours of gaming a day on a ~450 W system, about 55 kWh — roughly $10 a month at the national average rate. High-end rigs with long sessions can reach $30–45; modest builds with moderate play stay under $8.",
      },
      {
        q: "Does leaving a PC on overnight cost a lot?",
        a: "At 100 W idle, every additional always-on hour costs about 2¢ — around $7 a month for each idle 12-hour block per day. Sleep mode reduces the draw to 1–5 W, which rounds to zero. Over a year, sleep instead of idle saves $80+ at average rates.",
      },
      {
        q: "Do consoles use less electricity than gaming PCs?",
        a: "Generally yes: current-generation consoles draw about 150–200 W in gameplay — comparable to an efficiency-focused PC and roughly a quarter of a high-end rig. At typical play hours the difference is a few dollars a month.",
      },
    ],
  },
];

export function applianceBySlug(slug: string) {
  return APPLIANCES.find((a) => a.slug === slug);
}
