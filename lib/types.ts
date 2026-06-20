export type Situation =
  | "cafe"
  | "movie"
  | "outdoor"
  | "dinner"
  | "amusement"
  | "museum";

export const situationLabels: Record<Situation, string> = {
  cafe: "カフェ",
  movie: "映画",
  outdoor: "野外・お散歩",
  dinner: "ディナー",
  amusement: "遊園地",
  museum: "美術館",
};

export const situationIcons: Record<Situation, string> = {
  cafe: "☕",
  movie: "🎬",
  outdoor: "🌿",
  dinner: "🍽️",
  amusement: "🎡",
  museum: "🎨",
};

export interface Improvement {
  part: string;
  current: string;
  suggestion: string;
}

export interface DiagnosisResult {
  id: string;
  date: string;
  situation: Situation;
  photoBase64: string;
  score: number;
  personalColor: {
    type: string;
    outfitMatch: boolean;
    advice: string;
  };
  colorAdvice: string;
  improvements: Improvement[];
  overallComment: string;
}

export interface PartnerProfile {
  nickname: string;
  ageGroup: string;
  height: string;
  build: string;
  hairStyle: string;
  occupation: string;
  hobbies: string[];
}

export interface PartnerSuggestion {
  style: string;
  reason: string;
  suggestions: {
    tops: string;
    bottoms: string;
    colors: string[];
    accessories: string;
    shoes: string;
    bag: string;
  };
  tips: string;
}
