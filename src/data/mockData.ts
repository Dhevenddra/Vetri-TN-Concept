/**
 * Hardcoded mock data for the mockup screens. No fetching, no API.
 * All names are fictional and used only for illustrative purposes.
 *
 * Tamil strings are authentic (sourced from the project's own bilingual
 * reference). English is the default render; Tamil coexists where the
 * screen spec shows it (wordmarks, district names, scheme labels).
 */

/** Indian digit grouping (lakh/crore): 284567 → "2,84,567". */
export function inr(n: number): string {
  const s = String(Math.round(n));
  if (s.length <= 3) return s;
  const last3 = s.slice(-3);
  const rest = s.slice(0, -3);
  return rest.replace(/\B(?=(\d{2})+(?!\d))/g, ',') + ',' + last3;
}

export const user = {
  name: 'Geetha',
  nameTa: 'கீதா',
  fullName: 'Geetha Kumar',
  district: 'Chennai',
  districtTa: 'சென்னை',
  area: 'Manali, North Chennai',
  pincode: '600068',
  mobile: '+91 98765 43210',
  mobileTail: '3210',
  citizenId: 'TN-VTNS-2026-0028451',
  initials: 'GK',
  entitlementYear: 284567,
  unlockedThisMonth: 8784,
};

export const familyMembers = [
  {
    name: 'Madhu',
    relationship: 'Mother',
    entitlement: 124500,
    activeScheme: 'Senior Citizen Pension',
    initials: 'M',
    color: 'from-tvk-coral to-tvk-red',
  },
  {
    name: 'Geetha Kumar',
    relationship: 'Self',
    entitlement: 284567,
    activeScheme: '4 schemes active',
    initials: 'GK',
    color: 'from-tvk-peach to-tvk-coral',
    isSelf: true,
  },
  {
    name: 'Kavya',
    relationship: 'Sister',
    entitlement: 98000,
    activeScheme: 'Marudhamalai Scholarship eligible',
    initials: 'N',
    color: 'from-tvk-coral to-tvk-red-deep',
  },
  {
    name: 'Pooja',
    relationship: 'Daughter',
    entitlement: 76200,
    activeScheme: 'Free Higher Education enrolled',
    initials: 'UJ',
    color: 'from-tvk-peach to-tvk-coral',
  },
];

export const familyCombined = 684200;

export const trendingIssues = [
  {
    id: 1,
    title: 'Water supply disrupted in Korattur Phase 2',
    region: 'Chennai · TWAD Board',
    votes: 41600,
    isLive: true,
  },
  {
    id: 2,
    title: 'Pothole hotspot — Avadi–Tiruvallur highway',
    region: 'Tiruvallur · Highways',
    votes: 12400,
    isLive: false,
  },
];

export const tnLiveStats = {
  citizensActive: 41600,
  complaintsResolvedToday: 8243,
  schemesDisbursedToday: 12109,
  activeSLACases: 1284,
};

export const quickActions = [
  { label: 'Raise Complaint', labelTa: 'புகார் பதிவு', icon: 'alert-circle', tone: 'red' as const },
  { label: 'Track Application', labelTa: 'விண்ணப்பம் கண்காணி', icon: 'clock', tone: 'ink' as const },
  { label: 'Schemes for You', labelTa: 'உங்கள் திட்டங்கள்', icon: 'gift', tone: 'coral' as const },
  { label: 'Vote a Poll', labelTa: 'வாக்கெடுப்பு', icon: 'check-circle', tone: 'ink' as const },
  { label: 'More', labelTa: 'மேலும்', icon: 'grid', tone: 'ink' as const },
];

/** Home hero — civic pulse, not a money number. */
export const civicPulse = [
  { value: '3', label: 'services used this month' },
  { value: '1', label: 'complaint resolved in 4d' },
  { value: '92%', label: 'TN met SLA this month' },
];

/** Home "Recent activity" rail — the app as an account of civic life. */
export const recentActivity = [
  {
    id: 'a1',
    icon: 'check',
    tone: 'success' as const,
    title: 'Scholarship disbursed',
    detail: '₹14,987 · May 15',
    chip: { label: 'Received', tone: 'success' as const },
  },
  {
    id: 'a2',
    icon: 'clock',
    tone: 'warn' as const,
    title: 'Streetlight complaint',
    detail: 'Manali Rd · Day 3 of 15',
    chip: { label: 'In progress', tone: 'warn' as const },
  },
  {
    id: 'a3',
    icon: 'check',
    tone: 'success' as const,
    title: 'PDS subsidy adjustment',
    detail: '₹2,899 · May 9',
    chip: null,
  },
];

/** 7-day mock series for the Tamil Nadu Live sparklines. */
export const liveSpark = {
  resolved: [38, 41, 40, 47, 52, 58, 63],
  schemes: [60, 58, 62, 59, 61, 60, 63],
  sla: [22, 20, 19, 17, 16, 14, 13],
};

/* ---- Governance dashboard ---- */

export const governanceMetrics = [
  { key: 'resolution', label: 'Complaint Resolution %', unit: '%' },
  { key: 'disbursement', label: 'Scheme Disbursements', unit: '₹Cr' },
  { key: 'cases', label: 'Active SLA Cases', unit: '' },
  { key: 'satisfaction', label: 'Citizen Satisfaction', unit: '%' },
];

export const governanceStats = {
  totalComplaints: '1,28,432',
  slaMet: '89.4%',
  avgResolution: '6.2 days',
  spark: [42, 48, 45, 52, 58, 55, 63, 68, 64, 72],
};

export const districtResolutionData = [
  { district: 'Coimbatore', shortTa: 'கோவை', rate: 94.2 },
  { district: 'Chennai', shortTa: 'சென்னை', rate: 91.5 },
  { district: 'Madurai', shortTa: 'மதுரை', rate: 88.7 },
  { district: 'Salem', shortTa: 'சேலம்', rate: 85.3 },
  { district: 'Tiruchchirappalli', shortTa: 'திருச்சி', rate: 83.9 },
];

/** Per-district value 0..100 used to shade the interactive map. Keys match
 *  NAME_2 in public/data/tn-districts.json. Unlisted districts get a mid value. */
export const districtMetric: Record<string, number> = {
  Coimbatore: 94, Chennai: 92, Madurai: 89, Salem: 85, Tiruchchirappalli: 84,
  Erode: 81, Tirunelveli: 79, Vellore: 77, Thanjavur: 82, Dindigul: 74,
  Kancheepuram: 88, Thiruvallur: 86, Nilgiris: 71, Karur: 76, Namakkal: 78,
  Dharmapuri: 69, Cuddalore: 73, Villupuram: 67, Tiruvannamalai: 70,
  Sivaganga: 72, Theni: 75, Ramanathapuram: 68, Virudhunagar: 77,
  Pudukkottai: 70, Ariyalur: 66, Perambalur: 68, Nagapattinam: 74,
  Thiruvarur: 72, Thoothukudi: 80, Kanniyakumari: 83,
};

/* ---- Departments (Raise a Complaint) ---- */

export const departments = [
  { label: 'Water', labelTa: 'நீர்', icon: 'droplets' },
  { label: 'Electricity', labelTa: 'மின்சாரம்', icon: 'zap' },
  { label: 'Roads', labelTa: 'சாலைகள்', icon: 'route' },
  { label: 'Sanitation', labelTa: 'துப்புரவு', icon: 'trash-2' },
  { label: 'Land Records', labelTa: 'நில பதிவு', icon: 'map' },
  { label: 'Health', labelTa: 'சுகாதாரம்', icon: 'heart-pulse' },
  { label: 'Police', labelTa: 'காவல்', icon: 'shield' },
  { label: 'Transport', labelTa: 'போக்குவரத்து', icon: 'bus' },
  { label: 'Education', labelTa: 'கல்வி', icon: 'graduation-cap' },
];

/* ---- Privilege card ---- */

export const privilegeCard = {
  holder: 'Geetha Kumar',
  masked: '•••• 3210',
  wordmark: 'VTNS',
  issuance: 100,
};

/* ---- Settings ---- */

export const consentLog = [
  { dept: 'Revenue Department', purpose: 'Income certificate', date: '12 May 2026' },
  { dept: 'TANGEDCO', purpose: 'Subsidy verification', date: '04 May 2026' },
  { dept: 'School Education', purpose: 'Scholarship eligibility', date: '28 Apr 2026' },
];

/* ---- Bilingual UI strings (only where the spec shows Tamil) ---- */

export const t = {
  wordmark: 'வெற்றி தமிழ்நாடு',
  vanakkam: 'வணக்கம்',
  rightToServices: 'சேவை உரிமை சட்டம்',
  privilegeCard: 'குடிமக்கள் சலுகை அட்டை',
  english: 'English',
  tamil: 'தமிழ்',
};
