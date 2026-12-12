/** Patient-facing labels for official specialisation names. Unknown names stay unchanged. */
const FAMILIAR_LABELS: Record<string, string> = {
  Cardiology: "Heart care",
  Dermatology: "Skin, hair and nail care",
  ENT: "Ear, nose and throat",
  "General Medicine": "General health",
  Gynaecology: "Women’s health",
  Neurology: "Brain and nerve care",
  Orthopaedics: "Bone and joint care",
  Paediatrics: "Children’s health",
  Psychiatry: "Mental health",
  Radiology: "Medical imaging and scans",
  Surgery: "Surgical consultations",
  Urology: "Urinary system care",
  Ophthalmology: "Eye care",
  Pulmonology: "Lung and breathing care",
  Endocrinology: "Diabetes and hormone care"
};

/** Shown first on the homepage. Not a popularity ranking. */
export const FEATURED_SPECIALITY_NAMES = [
  "General Medicine",
  "Cardiology",
  "Paediatrics",
  "Dermatology",
  "Orthopaedics",
  "ENT"
] as const;

export function familiarLabel(officialName: string): string | null {
  return FAMILIAR_LABELS[officialName] ?? null;
}

export function specialitySearchText(officialName: string): string {
  const familiar = familiarLabel(officialName);
  return familiar ? `${familiar} ${officialName}` : officialName;
}

export function matchesSpecialityQuery(officialName: string, query: string): boolean {
  const needle = query.trim().toLowerCase();
  if (!needle) return true;
  return specialitySearchText(officialName).toLowerCase().includes(needle);
}
