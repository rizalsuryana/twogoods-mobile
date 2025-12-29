export interface SuggestPricePayload {
  name: string;
  description: string;
  categories: string[];
  condition: "NEW" | "USED";
}

export interface SuggestPriceResponse {
  recommendedPrice: number;
  minRange: number;
  maxRange: number;
  reasoning: string;
}
