
import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { X, Plus, TrendingUp, TrendingDown, BarChart3, PieChart, MapPin, Users } from "lucide-react";
import { budgetService } from "@/services/budgetService";

interface StateComparisonData {
  stateName: string;
  budgets: any[];
  analytics: any;
}

const StateComparison = () => {
  const [selectedStates, setSelectedStates] = useState<string[]>([]);
  const [stateQuery, setStateQuery] = useState('');
  const [stateSuggestions, setStateSuggestions] = useState<string[]>([]);
  const [availableStates, setAvailableStates] = useState<string[]>([]);
  const [selectedYear, setSelectedYear] = useState<number>(2024);
  const [comparisonData, setComparisonData] = useState<StateComparisonData[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchStates = async () => {
      const states = await budgetService.getUniqueStates();
      setAvailableStates(states);
    };
    fetchStates();
  }, []);

  useEffect(() => {
    const searchStates = async () => {
      if (stateQuery.trim()) {
        const suggestions = await budgetService.searchStates(stateQuery);
        setStateSuggestions(suggestions.filter(state => !selectedStates.includes(state)));
      } else {
        setStateSuggestions([]);
      }
    };
    searchStates();
  }, [stateQuery, selectedStates]);

  const addState = (stateName: string) => {
    if (!selectedStates.includes(stateName) && selectedStates.length < 5) {
      setSelectedStates([...selectedStates, stateName]);
      setStateQuery('');
      setStateSuggestions([]);
    }
  };

  const removeState = (stateName: string) => {
    setSelectedStates(selectedStates.filter(state => state !== stateName));
  };

  const handleCompare = async () => {
    if (selectedStates.length < 2) {
      setError('Please select at least 2 states to compare');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const data = await budgetService.compareStates(selectedStates, selectedYear);
      setComparisonData(data);
    } catch (err) {
      setError('An error occurred while comparing states. Please try again.');
      console.error('Comparison error:', err);
    } finally {
      setLoading(false);
    }
  };

  const formatCurrency = (amount: number) => {
    return `₹${(amount / 10000000).toLocaleString("en-IN")} Cr`;
  };

  const calculateGrowth = (current: number, previous: number) => {
    if (previous === 0) return 0;
    return ((current - previous) / previous) * 100;
  };

  const getTopCategory = (categories: Record<string, number>) => {
    const entries = Object.entries(categories || {});
    if (entries.length === 0) return 'N/A';
    const topEntry = entries.sort(([,a], [,b]) => (b as number) - (a as number))[0];
    return topEntry[0];
  };

  return (
    <div className="space-y-6">
      <Card className="shadow-lg border-l-4 border-l-green-500">
        <CardHeader className="bg-gradient-to-r from-green-50 to-emerald-50">
          <CardTitle className="flex items-center gap-2 text-green-900">
            <MapPin className="h-6 w-6" />
            State Budget Comparison Tool
          </CardTitle>
          <CardDescription className="text-green-700">
            Compare budget allocations and performance across multiple Indian states
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6 pt-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Search and Add States (Max 5)
              </label>
              <div className="relative">
                <Input
                  value={stateQuery}
                  onChange={(e) => setStateQuery(e.target.value)}
                  placeholder="Type state name to search..."
                  className="border-green-200 focus:ring-green-500"
                />
                {stateSuggestions.length > 0 && (
                  <div className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-md shadow-lg max-h-60 overflow-y-auto">
                    {stateSuggestions.map((state) => (
                      <button
                        key={state}
                        onClick={() => addState(state)}
                        className="w-full px-4 py-2 text-left hover:bg-green-50 border-b border-gray-100 last:border-0"
                      >
                        {state}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Select Year
              </label>
              <Select value={selectedYear.toString()} onValueChange={(value) => setSelectedYear(parseInt(value))}>
                <SelectTrigger className="border-green-200 focus:ring-green-500">
                  <SelectValue placeholder="Year" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="2024">2024</SelectItem>
                  <SelectItem value="2023">2023</SelectItem>
                  <SelectItem value="2022">2022</SelectItem>
                  <SelectItem value="2021">2021</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Selected States ({selectedStates.length}/5)
            </label>
            <div className="flex flex-wrap gap-2 min-h-[3rem] p-3 border border-gray-200 rounded-lg bg-gray-50">
              {selectedStates.length === 0 ? (
                <span className="text-gray-500 text-sm">No states selected</span>
              ) : (
                selectedStates.map((state) => (
                  <Badge key={state} variant="secondary" className="flex items-center gap-1 px-3 py-1 bg-green-100 text-green-800">
                    {state}
                    <X 
                      className="h-3 w-3 cursor-pointer hover:text-red-600" 
                      onClick={() => removeState(state)}
                    />
                  </Badge>
                ))
              )}
            </div>
          </div>

          <div className="flex gap-4">
            <Button 
              onClick={handleCompare} 
              disabled={loading || selectedStates.length < 2}
              className="bg-green-600 hover:bg-green-700"
            >
              {loading ? 'Comparing...' : 'Compare States'}
            </Button>
            
            <Button 
              variant="outline" 
              onClick={() => {
                setSelectedStates([]);
                setComparisonData([]);
                setError('');
              }}
              className="border-green-200 text-green-700 hover:bg-green-50"
            >
              Clear All
            </Button>
          </div>

          {error && (
            <div className="text-red-600 text-sm bg-red-50 p-4 rounded-lg border border-red-200">
              {error}
            </div>
          )}
        </CardContent>
      </Card>

      {comparisonData.length > 0 && (
        <div className="space-y-6">
          {/* Comparison Overview */}
          <Card className="shadow-lg border-l-4 border-l-blue-500">
            <CardHeader className="bg-gradient-to-r from-blue-50 to-indigo-50">
              <CardTitle className="flex items-center gap-2 text-blue-900">
                <BarChart3 className="h-5 w-5" />
                Comparison Overview - {selectedYear}
              </CardTitle>
              <CardDescription className="text-blue-700">
                Key financial metrics comparison across selected states
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b-2 border-blue-200 bg-blue-50">
                      <th className="py-3 px-4 text-left font-semibold text-blue-900">State</th>
                      <th className="py-3 px-4 text-right font-semibold text-blue-900">Total Revenue</th>
                      <th className="py-3 px-4 text-right font-semibold text-blue-900">Total Expenditure</th>
                      <th className="py-3 px-4 text-right font-semibold text-blue-900">Fiscal Deficit</th>
                      <th className="py-3 px-4 text-right font-semibold text-blue-900">Deficit %</th>
                      <th className="py-3 px-4 text-right font-semibold text-blue-900">Top Category</th>
                    </tr>
                  </thead>
                  <tbody>
                    {comparisonData.map((stateData, index) => {
                      const latestBudget = stateData.budgets.find(b => b.year === selectedYear) || stateData.budgets[0];
                      if (!latestBudget) return null;
                      
                      const deficitPercentage = ((Math.abs(latestBudget.fiscal_deficit) / latestBudget.total_expenditure) * 100).toFixed(1);
                      const topCategory = getTopCategory(latestBudget.categories);
                      
                      return (
                        <tr key={stateData.stateName} className={`border-b hover:bg-blue-25 transition-colors ${index % 2 === 0 ? 'bg-blue-25' : 'bg-white'}`}>
                          <td className="py-3 px-4 font-medium text-gray-900">{stateData.stateName}</td>
                          <td className="py-3 px-4 text-right font-semibold text-green-700">{formatCurrency(latestBudget.total_revenue)}</td>
                          <td className="py-3 px-4 text-right font-semibold text-purple-700">{formatCurrency(latestBudget.total_expenditure)}</td>
                          <td className="py-3 px-4 text-right font-semibold text-red-700">{formatCurrency(Math.abs(latestBudget.fiscal_deficit))}</td>
                          <td className="py-3 px-4 text-right">
                            <Badge variant="outline" className={`${
                              parseFloat(deficitPercentage) < 3 ? 'bg-green-100 text-green-800 border-green-200' :
                              parseFloat(deficitPercentage) < 5 ? 'bg-yellow-100 text-yellow-800 border-yellow-200' :
                              'bg-red-100 text-red-800 border-red-200'
                            }`}>
                              {deficitPercentage}%
                            </Badge>
                          </td>
                          <td className="py-3 px-4 text-right text-gray-600">{topCategory}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>

          {/* Detailed State Analysis */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {comparisonData.map((stateData) => {
              const latestBudget = stateData.budgets.find(b => b.year === selectedYear) || stateData.budgets[0];
              const previousBudget = stateData.budgets.find(b => b.year === selectedYear - 1);
              
              if (!latestBudget) return null;

              const categories = latestBudget.categories || {};
              const topCategories = Object.entries(categories)
                .sort(([,a], [,b]) => (b as number) - (a as number))
                .slice(0, 3);

              const revenueGrowth = previousBudget ? calculateGrowth(latestBudget.total_revenue, previousBudget.total_revenue) : null;
              const expenditureGrowth = previousBudget ? calculateGrowth(latestBudget.total_expenditure, previousBudget.total_expenditure) : null;

              return (
                <Card key={stateData.stateName} className="shadow-lg border-l-4 border-l-purple-500">
                  <CardHeader className="bg-gradient-to-r from-purple-50 to-indigo-50">
                    <CardTitle className="flex items-center gap-2 text-purple-900">
                      <Users className="h-5 w-5" />
                      {stateData.stateName} Analysis
                    </CardTitle>
                    <CardDescription className="text-purple-700">
                      Budget breakdown and performance metrics for {selectedYear}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="pt-6 space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="text-center p-3 bg-green-50 rounded-lg border border-green-200">
                        <div className="text-sm text-green-600 font-medium">Revenue</div>
                        <div className="text-lg font-bold text-green-800">{formatCurrency(latestBudget.total_revenue)}</div>
                        {revenueGrowth !== null && (
                          <div className={`text-xs flex items-center justify-center gap-1 ${revenueGrowth > 0 ? 'text-green-600' : 'text-red-600'}`}>
                            {revenueGrowth > 0 ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                            {Math.abs(revenueGrowth).toFixed(1)}% YoY
                          </div>
                        )}
                      </div>
                      
                      <div className="text-center p-3 bg-purple-50 rounded-lg border border-purple-200">
                        <div className="text-sm text-purple-600 font-medium">Expenditure</div>
                        <div className="text-lg font-bold text-purple-800">{formatCurrency(latestBudget.total_expenditure)}</div>
                        {expenditureGrowth !== null && (
                          <div className={`text-xs flex items-center justify-center gap-1 ${expenditureGrowth > 0 ? 'text-red-600' : 'text-green-600'}`}>
                            {expenditureGrowth > 0 ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                            {Math.abs(expenditureGrowth).toFixed(1)}% YoY
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                      <div className="text-sm font-medium text-gray-700 mb-3 flex items-center gap-2">
                        <PieChart className="h-4 w-4" />
                        Top Budget Allocations
                      </div>
                      <div className="space-y-2">
                        {topCategories.map(([category, amount], index) => (
                          <div key={category} className="flex justify-between items-center">
                            <span className="text-sm text-gray-600">{category}</span>
                            <div className="flex items-center gap-2">
                              <span className="text-sm font-medium">{formatCurrency(amount as number)}</span>
                              <Badge variant="outline" className="text-xs">
                                {(((amount as number) / latestBudget.total_expenditure) * 100).toFixed(1)}%
                              </Badge>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="text-center p-3 bg-red-50 rounded-lg border border-red-200">
                      <div className="text-sm text-red-600 font-medium">Fiscal Deficit</div>
                      <div className="text-lg font-bold text-red-800">{formatCurrency(Math.abs(latestBudget.fiscal_deficit))}</div>
                      <div className="text-xs text-red-600">
                        {((Math.abs(latestBudget.fiscal_deficit) / latestBudget.total_expenditure) * 100).toFixed(1)}% of expenditure
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

export default StateComparison;
