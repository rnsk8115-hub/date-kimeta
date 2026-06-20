import { DiagnosisResult, PartnerProfile } from "./types";

const DIAGNOSIS_KEY = "date-kimeta-diagnoses";
const PARTNER_KEY = "date-kimeta-partner";

export function getDiagnoses(): DiagnosisResult[] {
  if (typeof window === "undefined") return [];
  try {
    const data = localStorage.getItem(DIAGNOSIS_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export function saveDiagnosis(result: DiagnosisResult): void {
  try {
    const diagnoses = getDiagnoses();
    diagnoses.unshift(result);
    localStorage.setItem(DIAGNOSIS_KEY, JSON.stringify(diagnoses));
  } catch {
    // 容量超過の場合は最新1件だけ保存
    localStorage.setItem(DIAGNOSIS_KEY, JSON.stringify([result]));
  }
}

export function getDiagnosisById(id: string): DiagnosisResult | null {
  return getDiagnoses().find((d) => d.id === id) ?? null;
}

export function deleteDiagnosis(id: string): void {
  const diagnoses = getDiagnoses().filter((d) => d.id !== id);
  localStorage.setItem(DIAGNOSIS_KEY, JSON.stringify(diagnoses));
}

export function getPartner(): PartnerProfile | null {
  if (typeof window === "undefined") return null;
  try {
    const data = localStorage.getItem(PARTNER_KEY);
    return data ? JSON.parse(data) : null;
  } catch {
    return null;
  }
}

export function savePartner(partner: PartnerProfile): void {
  localStorage.setItem(PARTNER_KEY, JSON.stringify(partner));
}

export function deletePartner(): void {
  localStorage.removeItem(PARTNER_KEY);
}
