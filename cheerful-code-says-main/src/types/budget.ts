
export interface BudgetItem {
  id: string;
  year: number;
  amount: number;
  category: string;
  subcategory?: string;
  description: string;
}

export interface CentralBudget {
  id: string;
  year: number;
  totalRevenue: number;
  totalExpenditure: number;
  fiscalDeficit: number;
  gdpPercentage: number;
  categories: {
    [key: string]: number;
  };
  details: BudgetItem[];
}

export interface StateBudget {
  id: string;
  stateName: string;
  year: number;
  totalRevenue: number;
  totalExpenditure: number;
  fiscalDeficit: number;
  gsdpPercentage: number;
  categories: {
    [key: string]: number;
  };
  details: BudgetItem[];
}

export interface CitizenComment {
  id: string;
  name: string;
  email: string;
  state: string;
  budgetType: "central" | "state";
  stateId?: string;
  year: number;
  category?: string;
  comment: string;
  sentiment: "positive" | "neutral" | "negative";
  timestamp: string;
}

export interface EconomicIndicator {
  year: number;
  gdp: number;
  gdpGrowthRate: number;
  perCapitaIncome: number;
  inflation: number;
  unemploymentRate: number;
}
