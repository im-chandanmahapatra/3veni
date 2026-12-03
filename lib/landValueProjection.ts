export type GrowthScenarioId = 'conservative' | 'balanced' | 'corridor';

export interface GrowthScenario {
  id: GrowthScenarioId;
  label: string;
  subtitle: string;
  annualRate: number;
  description: string;
}

export interface InfrastructurePhase {
  id: 'raw-baseline' | 'civic-spine' | 'social-corridor' | 'mature-society';
  phaseIndex: number;
  code: string;
  yearRangeLabel: string;
  minYear: number;
  maxYear: number;
  title: string;
  shortTitle: string;
  readinessPercent: number;
  indicativeMultiplierRange: string;
  image: string;
  imageAlt: string;
  plateCaption: string;
  summary: string;
  valueDriver: string;
  infrastructureLayers: {
    label: string;
    detail: string;
    status: 'baseline' | 'progressing' | 'commissioned';
  }[];
}

export interface YearlyProjectionPoint {
  year: number;
  totalValueInr: number;
  principalInr: number;
  profitInr: number;
  ratePerSqFt: number;
  multiple: number;
  phaseId: InfrastructurePhase['id'];
}

export interface LandProjectionSummary {
  plotAreaSqFt: number;
  entryRatePerSqFt: number;
  horizonYears: number;
  scenario: GrowthScenario;
  initialInvestmentInr: number;
  projectedValueInr: number;
  projectedProfitInr: number;
  projectedRatePerSqFt: number;
  totalReturnPercent: number;
  multiple: number;
  activePhase: InfrastructurePhase;
  timeline: YearlyProjectionPoint[];
}

export const GROWTH_SCENARIOS: GrowthScenario[] = [
  {
    id: 'conservative',
    label: 'Steady Organic',
    subtitle: '9.5% Annualized',
    annualRate: 0.095,
    description: 'Gradual peripheral appreciation led by baseline plot demarcation and regional growth.',
  },
  {
    id: 'balanced',
    label: 'Planned Infrastructure',
    subtitle: '13.5% Annualized',
    annualRate: 0.135,
    description: 'Paved avenues, underground utilities, civic parks, and scheduled neighborhood build-out.',
  },
  {
    id: 'corridor',
    label: 'Express Corridor Catalyst',
    subtitle: '17.5% Annualized',
    annualRate: 0.175,
    description: 'Arterial highway widening, transit links, and early social infrastructure convergence.',
  },
];

export const INFRASTRUCTURE_PHASES: InfrastructurePhase[] = [
  {
    id: 'raw-baseline',
    phaseIndex: 0,
    code: 'PHASE 00',
    yearRangeLabel: 'Year 0',
    minYear: 0,
    maxYear: 0,
    title: 'Raw Contoured Earth & Survey Baseline',
    shortTitle: 'Normal Land',
    readinessPercent: 15,
    indicativeMultiplierRange: '1.00× Baseline',
    image: '/images/evolution/phase-0-raw-land.jpg',
    imageAlt:
      'Open contoured valley meadow land with natural grass, stone survey pillars, heritage trees, and unpaved earth track in morning sunlight',
    plateCaption: 'YEAR 0 · NATURAL CONTOURED MEADOW & SURVEY BOUNDARIES',
    summary:
      'Unimproved contoured terrain with natural elevation, native trees, and stone survey boundary markers. Lowest entry cost per sq. ft.',
    valueDriver: 'Early-stage land entry prior to civic engineering and public corridor completion.',
    infrastructureLayers: [
      { label: 'Topographic & Soil Study', detail: 'Natural drainage slopes mapped', status: 'commissioned' },
      { label: 'Corner Boundary Stones', detail: 'Physical parcel demarcation', status: 'commissioned' },
      { label: 'Compacted Approach Track', detail: 'Initial site inspection access', status: 'progressing' },
      { label: 'Internal Paved Avenues & Utilities', detail: 'Scheduled for next phase', status: 'baseline' },
    ],
  },
  {
    id: 'civic-spine',
    phaseIndex: 1,
    code: 'PHASE 01',
    yearRangeLabel: 'Years 1 – 2',
    minYear: 1,
    maxYear: 2,
    title: 'Primary Civic Spine & Underground Utilities',
    shortTitle: 'Roads & Utilities',
    readinessPercent: 48,
    indicativeMultiplierRange: '1.25× – 1.40×',
    image: '/images/evolution/phase-1-civic-spine.jpg',
    imageAlt:
      'Same hillside transformed with a 40-ft stone-curbed paved avenue, dry-stone terraced plot walls, sandstone gatehouse, streetlamps, and avenue saplings',
    plateCaption: 'YEARS 1–2 · 40 FT PAVED AVENUE, STONE TERRACES & UTILITIES',
    summary:
      'Normal earth converts into a structured layout: 30–40 ft stone-curbed avenues, underground water and electrical conduits, stormwater channels, and gated stone walls.',
    valueDriver: 'Visible civic infrastructure turns raw acreage into ready-to-build residential plots.',
    infrastructureLayers: [
      { label: '30–40 ft Stone-Curbed Avenues', detail: 'All-weather internal road network', status: 'commissioned' },
      { label: 'Underground Power & Water Ducts', detail: 'Concealed trenching per parcel', status: 'commissioned' },
      { label: 'Stormwater & Percolation Drains', detail: 'Contour-aligned monsoon runoff', status: 'commissioned' },
      { label: 'Perimeter Wall & Entry Gatehouse', detail: 'Controlled society frontage', status: 'progressing' },
    ],
  },
  {
    id: 'social-corridor',
    phaseIndex: 2,
    code: 'PHASE 02',
    yearRangeLabel: 'Years 3 – 5',
    minYear: 3,
    maxYear: 5,
    title: 'Social Commons & Arterial Connectivity',
    shortTitle: 'Society Commons',
    readinessPercent: 78,
    indicativeMultiplierRange: '1.70× – 2.15×',
    image: '/images/evolution/phase-2-emerging-society.jpg',
    imageAlt:
      'Developing residential enclave showing taller avenue trees, a landscaped central park pavilion, and the first sandstone and terracotta courtyard homes',
    plateCaption: 'YEARS 3–5 · COMMUNITY PARK PAVILION & FIRST COURTYARD HOMES',
    summary:
      'Avenue saplings mature into shade corridors, central landscaped parks and community pavilions open, solar street lighting activates, and nearby highway/school hubs connect.',
    valueDriver: 'End-user families begin building courtyard homes as urban connectivity matures.',
    infrastructureLayers: [
      { label: 'Central Park & Community Pavilion', detail: 'Shared green commons & seating', status: 'commissioned' },
      { label: 'Solar Avenue Lighting', detail: 'Low-glare warm evening lighting', status: 'commissioned' },
      { label: 'First Courtyard Residences', detail: 'Early plot holders commence build', status: 'commissioned' },
      { label: 'External Arterial Road & Retail', detail: 'Surrounding civic links active', status: 'progressing' },
    ],
  },
  {
    id: 'mature-society',
    phaseIndex: 3,
    code: 'PHASE 03',
    yearRangeLabel: 'Years 6 – 12',
    minYear: 6,
    maxYear: 12,
    title: 'Established Infrastructure Residential Society',
    shortTitle: 'Thriving Society',
    readinessPercent: 100,
    indicativeMultiplierRange: '2.40× – 3.50×+',
    image: '/images/evolution/phase-3-mature-society.jpg',
    imageAlt:
      'Established tree-canopied residential society with contemporary honed sandstone, rammed earth, and terracotta courtyard villas nestled into lush gardens',
    plateCaption: 'YEARS 6–12 · MATURE CANOPY & ESTABLISHED ARCHITECTURAL SOCIETY',
    summary:
      'A self-sustaining, tree-canopied residential neighborhood with occupied architectural homes, active civic maintenance, scarce resale parcels, and strong rental or capital liquidity.',
    valueDriver: 'Supply scarcity in an inhabited neighborhood commands premium resale and build value.',
    infrastructureLayers: [
      { label: 'Mature Canopy & Microclimate', detail: 'Established avenue & park shade', status: 'commissioned' },
      { label: 'Inhabited Residential Fabric', detail: 'Bespoke homes & neighborhood life', status: 'commissioned' },
      { label: 'Smart Grid & Rainwater Reserve', detail: 'Long-term utility resilience', status: 'commissioned' },
      { label: 'Scarce Resale Inventory', detail: 'High-liquidity urban extension', status: 'commissioned' },
    ],
  },
];

export const PLOT_AREA_PRESETS = [
  { label: '2,400 sq. ft.', sublabel: 'Starter Plot', areaSqFt: 2400 },
  { label: '3,600 sq. ft.', sublabel: 'Corner Format', areaSqFt: 3600 },
  { label: '4,800 sq. ft.', sublabel: 'Ridge Terrace', areaSqFt: 4800 },
  { label: '10,890 sq. ft.', sublabel: '0.25 Acre', areaSqFt: 10890 },
];

/**
 * Resolves the infrastructure transformation stage for a given holding year.
 */
export function getInfrastructurePhaseForYear(year: number): InfrastructurePhase {
  const clamped = Math.max(0, Math.round(year));
  if (clamped === 0) return INFRASTRUCTURE_PHASES[0]!;
  if (clamped <= 2) return INFRASTRUCTURE_PHASES[1]!;
  if (clamped <= 5) return INFRASTRUCTURE_PHASES[2]!;
  return INFRASTRUCTURE_PHASES[3]!;
}

/**
 * Formats INR values cleanly using Lakhs / Crores notation for Indian land investments.
 */
export function formatInrCompact(amountInr: number): string {
  if (!Number.isFinite(amountInr) || amountInr <= 0) return '₹0';
  if (amountInr >= 1_00_00_000) {
    return `₹${(amountInr / 1_00_00_000).toFixed(2)} Cr`;
  }
  if (amountInr >= 1_00_000) {
    return `₹${(amountInr / 1_00_000).toFixed(2)} L`;
  }
  return `₹${Math.round(amountInr).toLocaleString('en-IN')}`;
}

export function formatRatePerSqFt(rate: number): string {
  if (!Number.isFinite(rate) || rate <= 0) return '₹0 / sq. ft.';
  return `₹${Math.round(rate).toLocaleString('en-IN')} / sq. ft.`;
}

/**
 * Calculates year-by-year land appreciation blending base annualized compounding
 * with modest civic-milestone step unlocks as roads, utilities, and social commons complete.
 */
export function calculateLandProjection(params: {
  plotAreaSqFt: number;
  entryRatePerSqFt: number;
  horizonYears: number;
  scenarioId: GrowthScenarioId;
}): LandProjectionSummary {
  const plotAreaSqFt = Math.max(600, Math.min(50000, Math.round(params.plotAreaSqFt)));
  const entryRatePerSqFt = Math.max(500, Math.min(50000, Math.round(params.entryRatePerSqFt)));
  const horizonYears = Math.max(0, Math.min(12, Math.round(params.horizonYears)));
  const scenario =
    GROWTH_SCENARIOS.find((item) => item.id === params.scenarioId) ?? GROWTH_SCENARIOS[1]!;

  const initialInvestmentInr = plotAreaSqFt * entryRatePerSqFt;

  // Infrastructure readiness weighting slightly accelerates value realization around
  // key physical completion windows (Years 2 & 5) while converging cleanly to CAGR long-term.
  const chartMaxYear = Math.max(12, horizonYears);
  const timeline: YearlyProjectionPoint[] = [];

  for (let year = 0; year <= chartMaxYear; year += 1) {
    let multiplier = 1;
    if (year > 0) {
      const compoundBase = Math.pow(1 + scenario.annualRate, year);
      // Small civic-milestone inflection: +2.5% when roads/utilities finish (yr 2-4),
      // tapering to neutral at yr 8+ so long-term terminal value honors the stated CAGR.
      const milestoneInflection =
        year >= 2 && year <= 5
          ? 1 + 0.025 * Math.sin(((year - 1) / 5) * Math.PI)
          : 1;
      multiplier = compoundBase * milestoneInflection;
    }

    const totalValueInr = Math.round(initialInvestmentInr * multiplier);
    const profitInr = Math.max(0, totalValueInr - initialInvestmentInr);
    const ratePerSqFt = Math.round(entryRatePerSqFt * multiplier);

    timeline.push({
      year,
      totalValueInr,
      principalInr: initialInvestmentInr,
      profitInr,
      ratePerSqFt,
      multiple: Number(multiplier.toFixed(2)),
      phaseId: getInfrastructurePhaseForYear(year).id,
    });
  }

  const selectedPoint = timeline[horizonYears] ?? timeline[0]!;
  const totalReturnPercent =
    initialInvestmentInr > 0
      ? Math.round((selectedPoint.profitInr / initialInvestmentInr) * 100)
      : 0;

  return {
    plotAreaSqFt,
    entryRatePerSqFt,
    horizonYears,
    scenario,
    initialInvestmentInr,
    projectedValueInr: selectedPoint.totalValueInr,
    projectedProfitInr: selectedPoint.profitInr,
    projectedRatePerSqFt: selectedPoint.ratePerSqFt,
    totalReturnPercent,
    multiple: selectedPoint.multiple,
    activePhase: getInfrastructurePhaseForYear(horizonYears),
    timeline,
  };
}
