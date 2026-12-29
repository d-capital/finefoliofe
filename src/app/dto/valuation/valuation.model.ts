export interface ValuationResult {
  fairPrice: number;
  formula: string;
  explanation: string;
  resultPercent: number;
  resultLabel: 'Undervalued' | 'Overvalued';
  netProfitHistory: { year: string; value: number }[];
  avgGrowth: {
    ttm: number;
    threeYears: number;
    fiveYears: number;
  };
  peg: number;
  averagePeg: number;
  averageSectorPeg: number;
  averagePe: number;
  averageHistoricPe: number;
  averageSectorPe: number;
  priceEarningsHistory?: { year: number; value: number }[];
}