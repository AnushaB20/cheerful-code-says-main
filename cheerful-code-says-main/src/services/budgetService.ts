
import { supabase } from "@/integrations/supabase/client";
import type { Tables } from "@/integrations/supabase/types";

// Use Supabase generated types directly
export type DatabaseCentralBudget = Tables<'central_budgets'>;
export type DatabaseStateBudget = Tables<'state_budgets'>;
export type DatabaseEconomicIndicator = Tables<'economic_indicators'>;
export type DatabaseCitizenFeedback = Tables<'citizen_feedback'>;

export const budgetService = {
  // Central Budget operations
  async getCentralBudgets(): Promise<DatabaseCentralBudget[]> {
    console.log('Fetching central budgets...');
    const { data, error } = await supabase
      .from('central_budgets')
      .select('*')
      .order('year', { ascending: false });
    
    if (error) {
      console.error('Error fetching central budgets:', error);
      throw error;
    }
    console.log('Central budgets fetched:', data);
    return data || [];
  },

  async getCentralBudgetByYear(year: number): Promise<DatabaseCentralBudget | null> {
    console.log(`Fetching central budget for year: ${year}`);
    const { data, error } = await supabase
      .from('central_budgets')
      .select('*')
      .eq('year', year)
      .maybeSingle();
    
    if (error) {
      console.error('Error fetching central budget:', error);
      throw error;
    }
    console.log('Central budget data:', data);
    return data;
  },

  // State Budget operations
  async getStateBudgets(): Promise<DatabaseStateBudget[]> {
    console.log('Fetching state budgets...');
    const { data, error } = await supabase
      .from('state_budgets')
      .select('*')
      .order('year', { ascending: false })
      .order('state_name');
    
    if (error) {
      console.error('Error fetching state budgets:', error);
      throw error;
    }
    console.log('State budgets fetched:', data);
    return data || [];
  },

  async getStateBudgetsByState(stateName: string): Promise<DatabaseStateBudget[]> {
    console.log(`Fetching state budgets for: ${stateName}`);
    const { data, error } = await supabase
      .from('state_budgets')
      .select('*')
      .eq('state_name', stateName)
      .order('year', { ascending: false });
    
    if (error) {
      console.error('Error fetching state budgets:', error);
      throw error;
    }
    console.log('State budget data:', data);
    return data || [];
  },

  async getStateBudgetByStateAndYear(stateName: string, year: number): Promise<DatabaseStateBudget | null> {
    console.log(`Fetching state budget for ${stateName}, year: ${year}`);
    const { data, error } = await supabase
      .from('state_budgets')
      .select('*')
      .eq('state_name', stateName)
      .eq('year', year)
      .maybeSingle();
    
    if (error) {
      console.error('Error fetching state budget:', error);
      throw error;
    }
    console.log('State budget data:', data);
    return data;
  },

  async getUniqueStates(): Promise<string[]> {
    console.log('Fetching unique states...');
    const { data, error } = await supabase
      .from('state_budgets')
      .select('state_name')
      .order('state_name');
    
    if (error) {
      console.error('Error fetching states:', error);
      throw error;
    }
    
    const uniqueStates = [...new Set(data?.map(item => item.state_name) || [])];
    console.log('Unique states:', uniqueStates);
    return uniqueStates;
  },

  // Economic Indicators operations
  async getEconomicIndicators(): Promise<DatabaseEconomicIndicator[]> {
    console.log('Fetching economic indicators...');
    const { data, error } = await supabase
      .from('economic_indicators')
      .select('*')
      .order('year', { ascending: false });
    
    if (error) {
      console.error('Error fetching economic indicators:', error);
      throw error;
    }
    console.log('Economic indicators fetched:', data);
    return data || [];
  },

  async getEconomicIndicatorByYear(year: number): Promise<DatabaseEconomicIndicator | null> {
    console.log(`Fetching economic indicator for year: ${year}`);
    const { data, error } = await supabase
      .from('economic_indicators')
      .select('*')
      .eq('year', year)
      .maybeSingle();
    
    if (error) {
      console.error('Error fetching economic indicator:', error);
      throw error;
    }
    console.log('Economic indicator data:', data);
    return data;
  },

  // Citizen Feedback operations
  async getCitizenFeedback(): Promise<DatabaseCitizenFeedback[]> {
    console.log('Fetching citizen feedback...');
    const { data, error } = await supabase
      .from('citizen_feedback')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(50);
    
    if (error) {
      console.error('Error fetching citizen feedback:', error);
      throw error;
    }
    console.log('Citizen feedback fetched:', data);
    return data || [];
  },

  async submitCitizenFeedback(feedback: {
    name: string;
    email: string;
    state: string;
    budget_type: 'central' | 'state';
    state_id?: string;
    year: number;
    category?: string;
    comment: string;
    sentiment: 'positive' | 'neutral' | 'negative';
  }): Promise<DatabaseCitizenFeedback> {
    console.log('Submitting citizen feedback:', feedback);
    const { data, error } = await supabase
      .from('citizen_feedback')
      .insert([feedback])
      .select()
      .single();
    
    if (error) {
      console.error('Error submitting feedback:', error);
      throw error;
    }
    console.log('Feedback submitted successfully:', data);
    return data;
  },

  // Analytics helper functions
  async getBudgetAnalytics(budgetType: 'central' | 'state', stateName?: string, year?: number) {
    console.log(`Fetching budget analytics for ${budgetType}`, { stateName, year });
    
    if (budgetType === 'central') {
      const budgets = year 
        ? [await this.getCentralBudgetByYear(year)].filter(Boolean)
        : await this.getCentralBudgets();
      
      return this.calculateBudgetAnalytics(budgets);
    } else {
      const budgets = stateName 
        ? await this.getStateBudgetsByState(stateName)
        : await this.getStateBudgets();
      
      const filteredBudgets = year 
        ? budgets.filter(b => b.year === year)
        : budgets;
      
      return this.calculateBudgetAnalytics(filteredBudgets);
    }
  },

  calculateBudgetAnalytics(budgets: any[]) {
    if (!budgets.length) return null;

    const totalBudgets = budgets.length;
    const totalRevenue = budgets.reduce((sum, b) => sum + b.total_revenue, 0);
    const totalExpenditure = budgets.reduce((sum, b) => sum + b.total_expenditure, 0);
    const totalDeficit = budgets.reduce((sum, b) => sum + b.fiscal_deficit, 0);
    
    // Analyze categories
    const categoryAnalysis: { [key: string]: number } = {};
    budgets.forEach(budget => {
      if (budget.categories && typeof budget.categories === 'object') {
        Object.entries(budget.categories).forEach(([category, amount]) => {
          categoryAnalysis[category] = (categoryAnalysis[category] || 0) + (amount as number);
        });
      }
    });

    // Calculate year-over-year growth if multiple years
    let growthAnalysis = null;
    if (totalBudgets > 1) {
      const sortedBudgets = budgets.sort((a, b) => a.year - b.year);
      const latestBudget = sortedBudgets[sortedBudgets.length - 1];
      const previousBudget = sortedBudgets[sortedBudgets.length - 2];
      
      if (latestBudget && previousBudget) {
        growthAnalysis = {
          revenueGrowth: ((latestBudget.total_revenue - previousBudget.total_revenue) / previousBudget.total_revenue) * 100,
          expenditureGrowth: ((latestBudget.total_expenditure - previousBudget.total_expenditure) / previousBudget.total_expenditure) * 100,
          deficitChange: latestBudget.fiscal_deficit - previousBudget.fiscal_deficit
        };
      }
    }

    return {
      summary: {
        totalBudgets,
        totalRevenue: totalRevenue / totalBudgets, // Average
        totalExpenditure: totalExpenditure / totalBudgets, // Average
        averageDeficit: totalDeficit / totalBudgets,
        deficitAsPercentage: (totalDeficit / totalRevenue) * 100
      },
      categoryAnalysis,
      growthAnalysis,
      topCategories: Object.entries(categoryAnalysis)
        .sort(([,a], [,b]) => (b as number) - (a as number))
        .slice(0, 5)
        .map(([category, amount]) => ({ category, amount: amount as number }))
    };
  },

  // State comparison functionality
  async compareStates(stateNames: string[], year?: number) {
    console.log(`Comparing states: ${stateNames.join(', ')}`, { year });
    
    const stateData = await Promise.all(
      stateNames.map(async (stateName) => {
        const budgets = year 
          ? [await this.getStateBudgetByStateAndYear(stateName, year)].filter(Boolean)
          : await this.getStateBudgetsByState(stateName);
        
        return {
          stateName,
          budgets,
          analytics: this.calculateBudgetAnalytics(budgets)
        };
      })
    );

    return stateData;
  },

  // Search states with suggestions
  async searchStates(query: string): Promise<string[]> {
    console.log(`Searching states with query: ${query}`);
    const allStates = await this.getUniqueStates();
    
    if (!query) return allStates;
    
    const filteredStates = allStates.filter(state => 
      state.toLowerCase().includes(query.toLowerCase())
    );
    
    console.log('Filtered states:', filteredStates);
    return filteredStates;
  }
};
