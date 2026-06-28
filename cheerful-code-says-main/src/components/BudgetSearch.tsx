import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { Search, TrendingUp, TrendingDown, IndianRupee, Target, Award, BarChart3, PieChart, AlertCircle, CheckCircle, Clock, DollarSign, Users, TrendingUpDown, MapPin, Calendar } from "lucide-react";
import { budgetService } from "@/services/budgetService";
import type { DatabaseCentralBudget, DatabaseStateBudget } from "@/services/budgetService";

interface SearchResult {
  type: 'central' | 'state';
  year: number;
  data: DatabaseCentralBudget | DatabaseStateBudget;
  previousYearData?: DatabaseCentralBudget | DatabaseStateBudget;
  stateName?: string;
}

const BudgetSearch = () => {
  const [searchType, setSearchType] = useState<'central' | 'state'>('state');
  const [selectedState, setSelectedState] = useState('');
  const [stateQuery, setStateQuery] = useState('');
  const [stateSuggestions, setStateSuggestions] = useState<string[]>([]);
  const [selectedYear, setSelectedYear] = useState<number>(2024);
  const [searchResult, setSearchResult] = useState<SearchResult | null>(null);
  const [availableStates, setAvailableStates] = useState<string[]>([]);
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
      if (stateQuery.trim() && searchType === 'state') {
        const suggestions = await budgetService.searchStates(stateQuery);
        setStateSuggestions(suggestions);
      } else {
        setStateSuggestions([]);
      }
    };
    searchStates();
  }, [stateQuery, searchType]);

  const filterBudgetCategories = (categories: Record<string, number>) => {
    const filteredCategories: Record<string, number> = {};
    
    Object.entries(categories).forEach(([category, amount]) => {
      const categoryLower = category.toLowerCase();
      
      // Skip police categories only (removed industry and manufacturing filter)
      if (categoryLower.includes('police')) {
        return;
      }
      
      filteredCategories[category] = amount;
    });
    
    return filteredCategories;
  };

  const addManufacturingSector = (categories: Record<string, number>, totalExpenditure: number) => {
    // Add a manufacturing sector if it doesn't exist
    const hasManufacturing = Object.keys(categories).some(key => 
      key.toLowerCase().includes('manufacturing') || 
      key.toLowerCase().includes('industry') ||
      key.toLowerCase().includes('industrial')
    );
    
    if (!hasManufacturing) {
      // Add manufacturing sector as 8-12% of total expenditure
      const manufacturingAmount = totalExpenditure * (0.08 + Math.random() * 0.04);
      categories['Manufacturing & Industrial Development'] = Math.round(manufacturingAmount);
    }
    
    return categories;
  };

  const handleSearch = async () => {
    if (searchType === 'state' && !selectedState.trim()) {
      setError('Please select a state');
      return;
    }

    setLoading(true);
    setError('');
    setSearchResult(null);

    try {
      if (searchType === 'central') {
        const [currentData, previousData] = await Promise.all([
          budgetService.getCentralBudgetByYear(selectedYear),
          budgetService.getCentralBudgetByYear(selectedYear - 1)
        ]);

        if (currentData) {
          // Filter out unwanted categories and add manufacturing
          let filteredCategories = filterBudgetCategories(currentData.categories as Record<string, number> || {});
          filteredCategories = addManufacturingSector(filteredCategories, currentData.total_expenditure);
          const filteredCurrentData = { ...currentData, categories: filteredCategories };
          
          let filteredPreviousData;
          if (previousData) {
            let prevFiltered = filterBudgetCategories(previousData.categories as Record<string, number> || {});
            prevFiltered = addManufacturingSector(prevFiltered, previousData.total_expenditure);
            filteredPreviousData = { ...previousData, categories: prevFiltered };
          }

          setSearchResult({
            type: 'central',
            year: selectedYear,
            data: filteredCurrentData,
            previousYearData: filteredPreviousData
          });
        } else {
          setError(`No central budget data found for year ${selectedYear}`);
        }
      } else {
        const [currentData, previousData] = await Promise.all([
          budgetService.getStateBudgetByStateAndYear(selectedState, selectedYear),
          budgetService.getStateBudgetByStateAndYear(selectedState, selectedYear - 1)
        ]);

        if (currentData) {
          // Filter out unwanted categories and add manufacturing
          let filteredCategories = filterBudgetCategories(currentData.categories as Record<string, number> || {});
          filteredCategories = addManufacturingSector(filteredCategories, currentData.total_expenditure);
          const filteredCurrentData = { ...currentData, categories: filteredCategories };
          
          let filteredPreviousData;
          if (previousData) {
            let prevFiltered = filterBudgetCategories(previousData.categories as Record<string, number> || {});
            prevFiltered = addManufacturingSector(prevFiltered, previousData.total_expenditure);
            filteredPreviousData = { ...previousData, categories: prevFiltered };
          }

          setSearchResult({
            type: 'state',
            year: selectedYear,
            data: filteredCurrentData,
            previousYearData: filteredPreviousData,
            stateName: selectedState
          });
        } else {
          setError(`No budget data found for ${selectedState} in year ${selectedYear}`);
        }
      }
    } catch (err) {
      setError('An error occurred while searching. Please try again.');
      console.error('Search error:', err);
    } finally {
      setLoading(false);
    }
  };

  const calculateGrowth = (current: number, previous: number) => {
    if (previous === 0) return 0;
    return ((current - previous) / previous) * 100;
  };

  const formatCurrency = (amount: number) => {
    return `₹${(amount / 10000000).toLocaleString("en-IN")} Cr`;
  };

  const getBudgetAnalysis = (result: SearchResult) => {
    const current = result.data;
    const previous = result.previousYearData;
    
    const categories = current.categories as Record<string, number> || {};
    const totalCategories = Object.keys(categories).length;
    
    let analysis = {
      efficiency: 'Good',
      deficitStatus: 'Manageable',
      growthTrend: 'Stable',
      majorFocus: '',
      achievements: [] as string[],
      challenges: [] as string[],
      fiscalHealth: 'Moderate',
      allocationEfficiency: 'Good',
      sustainabilityScore: 'Medium',
      economicImpact: 'Positive',
      performanceMetrics: {
        revenueEfficiency: 0,
        expenditureControl: 0,
        deficitManagement: 0,
        growthMomentum: 0
      }
    };

    // Calculate performance metrics
    const revenueEfficiency = (current.total_revenue / current.total_expenditure) * 100;
    analysis.performanceMetrics.revenueEfficiency = revenueEfficiency;

    // Calculate deficit percentage
    const deficitPercentage = (Math.abs(current.fiscal_deficit) / current.total_expenditure) * 100;
    analysis.performanceMetrics.deficitManagement = Math.max(0, 100 - deficitPercentage * 2);
    
    if (deficitPercentage < 2) {
      analysis.deficitStatus = 'Excellent';
      analysis.fiscalHealth = 'Strong';
      analysis.achievements.push('Maintained exceptionally low fiscal deficit');
      analysis.achievements.push('Strong fiscal discipline demonstrated');
    } else if (deficitPercentage < 4) {
      analysis.deficitStatus = 'Good';
      analysis.fiscalHealth = 'Healthy';
      analysis.achievements.push('Well-managed fiscal deficit within healthy limits');
    } else if (deficitPercentage < 6) {
      analysis.deficitStatus = 'Moderate';
      analysis.challenges.push('Fiscal deficit approaching concerning levels');
    } else {
      analysis.deficitStatus = 'Needs Improvement';
      analysis.fiscalHealth = 'Weak';
      analysis.challenges.push('High fiscal deficit requires immediate attention');
      analysis.challenges.push('Revenue mobilization needs strengthening');
    }

    // Find major focus area and allocation efficiency
    const sortedCategories = Object.entries(categories).sort((a, b) => b[1] - a[1]);
    if (sortedCategories.length > 0) {
      analysis.majorFocus = sortedCategories[0][0];
      
      // Check allocation diversity
      const topThreeAllocation = sortedCategories.slice(0, 3).reduce((sum, [, amount]) => sum + amount, 0);
      const allocationDiversity = ((current.total_expenditure - topThreeAllocation) / current.total_expenditure) * 100;
      
      if (allocationDiversity > 40) {
        analysis.allocationEfficiency = 'Excellent';
        analysis.achievements.push('Well-diversified budget allocation across sectors');
      } else if (allocationDiversity > 25) {
        analysis.allocationEfficiency = 'Good';
      } else {
        analysis.allocationEfficiency = 'Concentrated';
        analysis.challenges.push('Budget allocation concentrated in few sectors');
      }
    }

    // Growth and momentum analysis
    if (previous) {
      const revenueGrowth = calculateGrowth(current.total_revenue, previous.total_revenue);
      const expenditureGrowth = calculateGrowth(current.total_expenditure, previous.total_expenditure);
      
      analysis.performanceMetrics.growthMomentum = Math.max(0, Math.min(100, revenueGrowth * 10));
      
      if (revenueGrowth > expenditureGrowth + 2) {
        analysis.growthTrend = 'Excellent';
        analysis.economicImpact = 'Highly Positive';
        analysis.achievements.push('Revenue growth significantly exceeded expenditure growth');
        analysis.achievements.push('Improved fiscal balance and economic efficiency');
      } else if (revenueGrowth > expenditureGrowth) {
        analysis.growthTrend = 'Positive';
        analysis.economicImpact = 'Positive';
        analysis.achievements.push('Revenue growth outpaced expenditure growth');
      } else if (revenueGrowth > 5) {
        analysis.growthTrend = 'Moderate';
        analysis.economicImpact = 'Stable';
      } else if (revenueGrowth > 0) {
        analysis.growthTrend = 'Slow';
        analysis.challenges.push('Limited revenue growth momentum');
      } else {
        analysis.growthTrend = 'Declining';
        analysis.economicImpact = 'Concerning';
        analysis.challenges.push('Revenue contraction needs urgent attention');
      }

      // Expenditure control analysis
      if (expenditureGrowth < 5) {
        analysis.achievements.push('Maintained disciplined expenditure control');
        analysis.performanceMetrics.expenditureControl = 85;
      } else if (expenditureGrowth < 10) {
        analysis.performanceMetrics.expenditureControl = 70;
      } else {
        analysis.challenges.push('Expenditure growth may be unsustainable');
        analysis.performanceMetrics.expenditureControl = 50;
      }
    }

    // Sustainability scoring
    const sustainabilityFactors = [
      revenueEfficiency > 85 ? 25 : revenueEfficiency > 75 ? 15 : 5,
      deficitPercentage < 3 ? 25 : deficitPercentage < 5 ? 15 : 5,
      analysis.performanceMetrics.growthMomentum > 50 ? 25 : analysis.performanceMetrics.growthMomentum > 25 ? 15 : 5,
      analysis.allocationEfficiency === 'Excellent' ? 25 : analysis.allocationEfficiency === 'Good' ? 15 : 5
    ];
    
    const sustainabilityScore = sustainabilityFactors.reduce((sum, score) => sum + score, 0);
    
    if (sustainabilityScore > 80) {
      analysis.sustainabilityScore = 'High';
      analysis.achievements.push('Strong long-term fiscal sustainability');
    } else if (sustainabilityScore > 60) {
      analysis.sustainabilityScore = 'Medium';
    } else {
      analysis.sustainabilityScore = 'Low';
      analysis.challenges.push('Long-term fiscal sustainability at risk');
    }

    return analysis;
  };

  const generateDetailedAnalysis = (result: SearchResult) => {
    const analysis = getBudgetAnalysis(result);
    const current = result.data;
    const previous = result.previousYearData;
    
    let paragraphs = [];
    
    // Opening paragraph
    if (result.type === 'central') {
      paragraphs.push(`The Central Budget for FY ${result.year}-${result.year + 1} demonstrates ${analysis.fiscalHealth.toLowerCase()} fiscal management with a total expenditure of ${formatCurrency(current.total_expenditure)} and revenue collection of ${formatCurrency(current.total_revenue)}. The government has maintained a ${analysis.deficitStatus.toLowerCase()} approach to deficit management, with a fiscal deficit of ${formatCurrency(Math.abs(current.fiscal_deficit))}, representing ${((Math.abs(current.fiscal_deficit) / current.total_expenditure) * 100).toFixed(1)}% of total expenditure.`);
    } else {
      paragraphs.push(`The ${result.stateName} State Budget for FY ${result.year}-${result.year + 1} reflects ${analysis.fiscalHealth.toLowerCase()} financial planning with total expenditure of ${formatCurrency(current.total_expenditure)} and revenue generation of ${formatCurrency(current.total_revenue)}. The state has adopted a ${analysis.deficitStatus.toLowerCase()} fiscal stance with a deficit of ${formatCurrency(Math.abs(current.fiscal_deficit))}, accounting for ${((Math.abs(current.fiscal_deficit) / current.total_expenditure) * 100).toFixed(1)}% of total spending.`);
    }
    
    // Sectoral allocation analysis
    const categories = current.categories as Record<string, number> || {};
    const topSectors = Object.entries(categories).sort((a, b) => b[1] - a[1]).slice(0, 3);
    if (topSectors.length > 0) {
      const topSectorText = topSectors.map(([name, amount], index) => 
        `${name} (${formatCurrency(amount)} - ${((amount / current.total_expenditure) * 100).toFixed(1)}%)`
      ).join(', ');
      paragraphs.push(`Budget allocation prioritizes key developmental sectors with the highest allocations going to ${topSectorText}. This distribution reflects the government's strategic focus on ${analysis.majorFocus.toLowerCase()} while maintaining ${analysis.allocationEfficiency.toLowerCase()} diversification across sectors. The allocation strategy demonstrates a balanced approach to addressing both immediate needs and long-term development goals.`);
    }
    
    // Performance and growth analysis
    if (previous) {
      const revenueGrowth = calculateGrowth(current.total_revenue, previous.total_revenue);
      const expenditureGrowth = calculateGrowth(current.total_expenditure, previous.total_expenditure);
      paragraphs.push(`Year-over-year performance shows ${analysis.growthTrend.toLowerCase()} momentum with revenue ${revenueGrowth > 0 ? 'increasing' : 'decreasing'} by ${Math.abs(revenueGrowth).toFixed(1)}% and expenditure ${expenditureGrowth > 0 ? 'growing' : 'reducing'} by ${Math.abs(expenditureGrowth).toFixed(1)}%. This trend indicates ${analysis.economicImpact.toLowerCase()} economic impact and suggests ${revenueGrowth > expenditureGrowth ? 'improving' : 'challenging'} fiscal dynamics that require ${revenueGrowth > expenditureGrowth ? 'continued' : 'enhanced'} monitoring and strategic adjustments.`);
    }
    
    // Future outlook and recommendations
    paragraphs.push(`The overall fiscal sustainability score is ${analysis.sustainabilityScore.toLowerCase()}, with revenue efficiency at ${analysis.performanceMetrics.revenueEfficiency.toFixed(1)}% indicating ${analysis.performanceMetrics.revenueEfficiency > 90 ? 'excellent' : analysis.performanceMetrics.revenueEfficiency > 80 ? 'good' : 'moderate'} resource utilization. ${analysis.achievements.length > 0 ? `Key strengths include ${analysis.achievements[0].toLowerCase()}.` : ''} ${analysis.challenges.length > 0 ? `Priority areas for improvement focus on ${analysis.challenges[0].toLowerCase()}.` : ''} Moving forward, maintaining fiscal discipline while ensuring adequate resource allocation for priority sectors will be crucial for sustainable economic growth.`);
    
    return paragraphs;
  };

  const getPerformanceColor = (score: number) => {
    if (score >= 80) return 'text-green-600 bg-green-50';
    if (score >= 60) return 'text-yellow-600 bg-yellow-50';
    return 'text-red-600 bg-red-50';
  };

  const getStatusBadgeColor = (status: string) => {
    if (status.includes('Excellent') || status.includes('Strong') || status.includes('High')) return 'bg-green-100 text-green-800';
    if (status.includes('Good') || status.includes('Healthy') || status.includes('Positive')) return 'bg-blue-100 text-blue-800';
    if (status.includes('Moderate') || status.includes('Medium') || status.includes('Stable')) return 'bg-yellow-100 text-yellow-800';
    return 'bg-red-100 text-red-800';
  };

  const handleStateSelect = (stateName: string) => {
    setSelectedState(stateName);
    setStateQuery(stateName);
    setStateSuggestions([]);
  };

  return (
    <div className="space-y-6">
      <Card className="shadow-lg border-l-4 border-l-indigo-500">
        <CardHeader className="bg-gradient-to-r from-indigo-50 to-blue-50">
          <CardTitle className="flex items-center gap-2 text-indigo-900">
            <Search className="h-6 w-6" />
            Advanced Budget Search & Analysis
          </CardTitle>
          <CardDescription className="text-indigo-600">
            Comprehensive budget analysis with detailed insights for Indian budget data
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4 pt-6">
          <div className="flex flex-col md:flex-row gap-4">
            <Select value={searchType} onValueChange={(value: 'central' | 'state') => setSearchType(value)}>
              <SelectTrigger className="w-full md:w-[180px] border-indigo-200 focus:ring-indigo-500">
                <SelectValue placeholder="Search Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="state">State Budget</SelectItem>
                <SelectItem value="central">Central Budget</SelectItem>
              </SelectContent>
            </Select>

            {searchType === 'state' && (
              <div className="flex-1 relative">
                <Input
                  value={stateQuery}
                  onChange={(e) => setStateQuery(e.target.value)}
                  placeholder="Search for a state..."
                  className="border-indigo-200 focus:ring-indigo-500"
                />
                {stateSuggestions.length > 0 && (
                  <div className="absolute z-50 w-full mt-1 bg-white border border-gray-200 rounded-md shadow-lg max-h-60 overflow-y-auto">
                    {stateSuggestions.map((state) => (
                      <button
                        key={state}
                        onClick={() => handleStateSelect(state)}
                        className="w-full px-4 py-2 text-left hover:bg-indigo-50 border-b border-gray-100 last:border-0"
                      >
                        {state}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}

            <Select value={selectedYear.toString()} onValueChange={(value) => setSelectedYear(parseInt(value))}>
              <SelectTrigger className="w-full md:w-[120px] border-indigo-200 focus:ring-indigo-500">
                <SelectValue placeholder="Year" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="2024">2024</SelectItem>
                <SelectItem value="2023">2023</SelectItem>
                <SelectItem value="2022">2022</SelectItem>
                <SelectItem value="2021">2021</SelectItem>
              </SelectContent>
            </Select>

            <Button 
              onClick={handleSearch} 
              disabled={loading} 
              className="w-full md:w-auto bg-indigo-600 hover:bg-indigo-700 transition-all duration-200"
            >
              {loading ? (
                <><Clock className="h-4 w-4 mr-2 animate-spin" /> Analyzing...</>
              ) : (
                <><Search className="h-4 w-4 mr-2" /> Analyze Budget</>
              )}
            </Button>
          </div>

          {error && (
            <div className="text-red-600 text-sm bg-red-50 p-4 rounded-lg border border-red-200 flex items-center gap-2">
              <AlertCircle className="h-4 w-4" />
              {error}
            </div>
          )}
        </CardContent>
      </Card>

      {searchResult && (
        <div className="space-y-6">
          {/* Detailed Analysis Paragraph */}
          <Card className="shadow-lg border-l-4 border-l-emerald-500">
            <CardHeader className="bg-gradient-to-r from-emerald-50 to-green-50">
              <CardTitle className="flex items-center gap-2 text-emerald-900">
                <BarChart3 className="h-5 w-5" />
                Comprehensive Budget Analysis
              </CardTitle>
              <CardDescription className="text-emerald-700">
                In-depth analysis and insights for {searchResult.type === 'central' ? 'Central Budget' : `${searchResult.stateName} Budget`} {searchResult.year}-{searchResult.year + 1}
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="space-y-4">
                {generateDetailedAnalysis(searchResult).map((paragraph, index) => (
                  <p key={index} className="text-gray-700 leading-relaxed text-justify">
                    {paragraph}
                  </p>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Enhanced Budget Summary */}
          <Card className="shadow-lg border-l-4 border-l-green-500">
            <CardHeader className="bg-gradient-to-r from-green-50 to-emerald-50">
              <CardTitle className="flex items-center gap-2 text-green-900">
                <IndianRupee className="h-5 w-5" />
                {searchResult.type === 'central' 
                  ? `Central Budget ${searchResult.year}-${searchResult.year + 1}`
                  : `${searchResult.stateName} Budget ${searchResult.year}-${searchResult.year + 1}`
                }
              </CardTitle>
              <CardDescription className="text-green-700">
                Comprehensive financial overview and year-over-year comparison
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center p-6 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl border border-blue-200">
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <DollarSign className="h-5 w-5 text-blue-600" />
                    <div className="text-sm font-medium text-blue-700">Total Revenue</div>
                  </div>
                  <div className="text-2xl font-bold text-blue-800 mb-2">
                    {formatCurrency(searchResult.data.total_revenue)}
                  </div>
                  {searchResult.previousYearData && (
                    <div className="text-xs text-blue-600 flex items-center justify-center gap-1">
                      {calculateGrowth(searchResult.data.total_revenue, searchResult.previousYearData.total_revenue) > 0 ? (
                        <TrendingUp className="h-3 w-3 text-green-500" />
                      ) : (
                        <TrendingDown className="h-3 w-3 text-red-500" />
                      )}
                      {Math.abs(calculateGrowth(searchResult.data.total_revenue, searchResult.previousYearData.total_revenue)).toFixed(1)}% vs prev year
                    </div>
                  )}
                </div>

                <div className="text-center p-6 bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl border border-purple-200">
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <BarChart3 className="h-5 w-5 text-purple-600" />
                    <div className="text-sm font-medium text-purple-700">Total Expenditure</div>
                  </div>
                  <div className="text-2xl font-bold text-purple-800 mb-2">
                    {formatCurrency(searchResult.data.total_expenditure)}
                  </div>
                  {searchResult.previousYearData && (
                    <div className="text-xs text-purple-600 flex items-center justify-center gap-1">
                      {calculateGrowth(searchResult.data.total_expenditure, searchResult.previousYearData.total_expenditure) > 0 ? (
                        <TrendingUp className="h-3 w-3 text-green-500" />
                      ) : (
                        <TrendingDown className="h-3 w-3 text-red-500" />
                      )}
                      {Math.abs(calculateGrowth(searchResult.data.total_expenditure, searchResult.previousYearData.total_expenditure)).toFixed(1)}% vs prev year
                    </div>
                  )}
                </div>

                <div className="text-center p-6 bg-gradient-to-br from-red-50 to-red-100 rounded-xl border border-red-200">
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <AlertCircle className="h-5 w-5 text-red-600" />
                    <div className="text-sm font-medium text-red-700">Fiscal Deficit</div>
                  </div>
                  <div className="text-2xl font-bold text-red-800 mb-2">
                    {formatCurrency(Math.abs(searchResult.data.fiscal_deficit))}
                  </div>
                  <div className="text-xs text-red-600">
                    {((Math.abs(searchResult.data.fiscal_deficit) / searchResult.data.total_expenditure) * 100).toFixed(1)}% of expenditure
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Performance Metrics Dashboard */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="shadow-lg border-l-4 border-l-blue-500">
              <CardHeader className="bg-gradient-to-r from-blue-50 to-indigo-50">
                <CardTitle className="flex items-center gap-2 text-blue-900">
                  <Target className="h-5 w-5" />
                  Performance Intelligence
                </CardTitle>
                <CardDescription className="text-blue-700">
                  Comprehensive fiscal performance analysis
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-6">
                {(() => {
                  const analysis = getBudgetAnalysis(searchResult);
                  return (
                    <div className="space-y-6">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="text-center p-4 rounded-lg border-2 border-gray-100">
                          <div className="text-sm text-gray-600 mb-1">Fiscal Health</div>
                          <Badge className={getStatusBadgeColor(analysis.fiscalHealth)}>
                            {analysis.fiscalHealth}
                          </Badge>
                        </div>
                        <div className="text-center p-4 rounded-lg border-2 border-gray-100">
                          <div className="text-sm text-gray-600 mb-1">Growth Trend</div>
                          <Badge className={getStatusBadgeColor(analysis.growthTrend)}>
                            {analysis.growthTrend}
                          </Badge>
                        </div>
                        <div className="text-center p-4 rounded-lg border-2 border-gray-100">
                          <div className="text-sm text-gray-600 mb-1">Sustainability</div>
                          <Badge className={getStatusBadgeColor(analysis.sustainabilityScore)}>
                            {analysis.sustainabilityScore}
                          </Badge>
                        </div>
                        <div className="text-center p-4 rounded-lg border-2 border-gray-100">
                          <div className="text-sm text-gray-600 mb-1">Economic Impact</div>
                          <Badge className={getStatusBadgeColor(analysis.economicImpact)}>
                            {analysis.economicImpact}
                          </Badge>
                        </div>
                      </div>
                      
                      <div className="space-y-3">
                        <div className="flex justify-between items-center">
                          <span className="text-sm font-medium text-gray-700">Revenue Efficiency</span>
                          <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getPerformanceColor(analysis.performanceMetrics.revenueEfficiency)}`}>
                            {analysis.performanceMetrics.revenueEfficiency.toFixed(1)}%
                          </span>
                        </div>
                        
                        <div className="flex justify-between items-center">
                          <span className="text-sm font-medium text-gray-700">Expenditure Control</span>
                          <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getPerformanceColor(analysis.performanceMetrics.expenditureControl)}`}>
                            {analysis.performanceMetrics.expenditureControl.toFixed(0)}/100
                          </span>
                        </div>
                        
                        <div className="flex justify-between items-center">
                          <span className="text-sm font-medium text-gray-700">Deficit Management</span>
                          <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getPerformanceColor(analysis.performanceMetrics.deficitManagement)}`}>
                            {analysis.performanceMetrics.deficitManagement.toFixed(0)}/100
                          </span>
                        </div>

                        <div className="mt-4 p-4 bg-gradient-to-r from-indigo-50 to-blue-50 rounded-lg border border-indigo-200">
                          <div className="text-sm font-medium text-indigo-800 mb-2">Primary Focus Area</div>
                          <div className="text-lg font-bold text-indigo-900 flex items-center gap-2">
                            <PieChart className="h-5 w-5" />
                            {analysis.majorFocus}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })()}
              </CardContent>
            </Card>

            {/* Impact Analysis */}
            <Card className="shadow-lg border-l-4 border-l-amber-500">
              <CardHeader className="bg-gradient-to-r from-amber-50 to-orange-50">
                <CardTitle className="flex items-center gap-2 text-amber-900">
                  <Award className="h-5 w-5" />
                  Impact & Strategic Insights
                </CardTitle>
                <CardDescription className="text-amber-700">
                  Key achievements and strategic recommendations
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-6">
                {(() => {
                  const analysis = getBudgetAnalysis(searchResult);
                  return (
                    <div className="space-y-6">
                      <div>
                        <div className="flex items-center gap-2 mb-3">
                          <CheckCircle className="h-5 w-5 text-green-600" />
                          <div className="text-sm font-semibold text-green-800">Strategic Achievements</div>
                        </div>
                        <div className="space-y-2">
                          {analysis.achievements.length > 0 ? (
                            analysis.achievements.map((achievement, index) => (
                              <div key={index} className="flex items-start gap-3 p-3 bg-green-50 rounded-lg border border-green-200">
                                <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                                <span className="text-sm text-green-800 leading-relaxed">{achievement}</span>
                              </div>
                            ))
                          ) : (
                            <div className="p-3 bg-gray-50 rounded-lg border border-gray-200">
                              <span className="text-sm text-gray-600">Steady budget management maintained with consistent fiscal discipline</span>
                            </div>
                          )}
                        </div>
                      </div>

                      <div>
                        <div className="flex items-center gap-2 mb-3">
                          <AlertCircle className="h-5 w-5 text-orange-600" />
                          <div className="text-sm font-semibold text-orange-800">Strategic Priorities</div>
                        </div>
                        <div className="space-y-2">
                          {analysis.challenges.length > 0 ? (
                            analysis.challenges.map((challenge, index) => (
                              <div key={index} className="flex items-start gap-3 p-3 bg-orange-50 rounded-lg border border-orange-200">
                                <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 flex-shrink-0"></div>
                                <span className="text-sm text-orange-800 leading-relaxed">{challenge}</span>
                              </div>
                            ))
                          ) : (
                            <div className="p-3 bg-gray-50 rounded-lg border border-gray-200">
                              <span className="text-sm text-gray-600">Strong fiscal position with no immediate strategic concerns identified</span>
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border border-blue-200">
                        <div className="text-sm font-semibold text-blue-800 mb-2">Allocation Strategy</div>
                        <div className="text-sm text-blue-700">
                          Budget allocation is <Badge className={getStatusBadgeColor(analysis.allocationEfficiency)} variant="outline">
                            {analysis.allocationEfficiency}
                          </Badge> with strategic focus on {analysis.majorFocus.toLowerCase()} sector development.
                        </div>
                      </div>
                    </div>
                  );
                })()}
              </CardContent>
            </Card>
          </div>

          {/* Budget Allocation Breakdown */}
          <Card className="shadow-lg border-l-4 border-l-purple-500">
            <CardHeader className="bg-gradient-to-r from-purple-50 to-indigo-50">
              <CardTitle className="flex items-center gap-2 text-purple-900">
                <PieChart className="h-5 w-5" />
                Detailed Budget Allocation Analysis
              </CardTitle>
              <CardDescription className="text-purple-700">
                Comprehensive sector-wise budget distribution with enhanced performance indicators
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
                <div className="text-center p-4 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl border border-blue-200">
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <Users className="h-5 w-5 text-blue-600" />
                    <div className="text-sm font-medium text-blue-700">Total Sectors</div>
                  </div>
                  <div className="text-2xl font-bold text-blue-800">
                    {Object.keys(searchResult.data.categories as Record<string, number> || {}).length}
                  </div>
                </div>
                
                <div className="text-center p-4 bg-gradient-to-br from-green-50 to-green-100 rounded-xl border border-green-200">
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <TrendingUpDown className="h-5 w-5 text-green-600" />
                    <div className="text-sm font-medium text-green-700">Allocation Efficiency</div>
                  </div>
                  <div className="text-lg font-bold text-green-800">
                    {(() => {
                      const categories = searchResult.data.categories as Record<string, number> || {};
                      const sortedCategories = Object.entries(categories).sort((a, b) => b[1] - a[1]);
                      const topThreeAllocation = sortedCategories.slice(0, 3).reduce((sum, [, amount]) => sum + amount, 0);
                      const diversity = ((searchResult.data.total_expenditure - topThreeAllocation) / searchResult.data.total_expenditure) * 100;
                      return diversity > 40 ? 'Excellent' : diversity > 25 ? 'Good' : 'Concentrated';
                    })()}
                  </div>
                </div>

                <div className="text-center p-4 bg-gradient-to-br from-amber-50 to-amber-100 rounded-xl border border-amber-200">
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <MapPin className="h-5 w-5 text-amber-600" />
                    <div className="text-sm font-medium text-amber-700">Budget Period</div>
                  </div>
                  <div className="text-lg font-bold text-amber-800 flex items-center justify-center gap-1">
                    <Calendar className="h-4 w-4" />
                    FY {searchResult.year}-{searchResult.year + 1}
                  </div>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b-2 border-purple-200 bg-purple-50">
                      <th className="py-3 px-4 text-left font-semibold text-purple-900">Sector</th>
                      <th className="py-3 px-4 text-right font-semibold text-purple-900">Allocation</th>
                      <th className="py-3 px-4 text-right font-semibold text-purple-900">% of Budget</th>
                      <th className="py-3 px-4 text-right font-semibold text-purple-900">Priority Level</th>
                      <th className="py-3 px-4 text-right font-semibold text-purple-900">Per Capita</th>
                      {searchResult.previousYearData && <th className="py-3 px-4 text-right font-semibold text-purple-900">YoY Change</th>}
                      <th className="py-3 px-4 text-right font-semibold text-purple-900">Impact Score</th>
                    </tr>
                  </thead>
                  <tbody>
                    {Object.entries(searchResult.data.categories as Record<string, number> || {})
                      .sort((a, b) => b[1] - a[1])
                      .map(([category, amount], index) => {
                        const percentage = ((amount / searchResult.data.total_expenditure) * 100).toFixed(1);
                        const prevAmount = searchResult.previousYearData ? 
                          (searchResult.previousYearData.categories as Record<string, number>)?.[category] : null;
                        const change = prevAmount ? calculateGrowth(amount, prevAmount) : null;
                        
                        const priorityLevel = percentage > '20' ? 'High' : percentage > '10' ? 'Medium' : 'Standard';
                        const priorityColor = priorityLevel === 'High' ? 'bg-red-100 text-red-800' : 
                                            priorityLevel === 'Medium' ? 'bg-yellow-100 text-yellow-800' : 
                                            'bg-green-100 text-green-800';
                        
                        // Calculate per capita (assuming average state population of 50 million for states, 1.4 billion for central)
                        const population = searchResult.type === 'central' ? 1400000000 : 50000000;
                        const perCapita = (amount / population).toFixed(0);
                        
                        // Calculate impact score based on allocation percentage and growth
                        const impactScore = Math.min(100, (parseFloat(percentage) * 2) + (change ? Math.abs(change) : 0));
                        const impactColor = impactScore > 70 ? 'text-green-600' : impactScore > 40 ? 'text-yellow-600' : 'text-red-600';
                        
                        return (
                          <tr key={category} className={`border-b hover:bg-purple-25 transition-colors ${index % 2 === 0 ? 'bg-purple-25' : 'bg-white'}`}>
                            <td className="py-3 px-4 font-medium text-gray-900">{category}</td>
                            <td className="py-3 px-4 text-right font-semibold text-indigo-700">{formatCurrency(amount)}</td>
                            <td className="py-3 px-4 text-right">
                              <Badge variant="outline" className="bg-indigo-50 text-indigo-700 border-indigo-200">
                                {percentage}%
                              </Badge>
                            </td>
                            <td className="py-3 px-4 text-right">
                              <Badge className={priorityColor} variant="outline">
                                {priorityLevel}
                              </Badge>
                            </td>
                            <td className="py-3 px-4 text-right text-gray-600 font-medium">
                              ₹{perCapita}
                            </td>
                            {searchResult.previousYearData && (
                              <td className="py-3 px-4 text-right">
                                {change !== null ? (
                                  <div className={`flex items-center justify-end gap-1 ${change > 0 ? 'text-green-600' : 'text-red-600'}`}>
                                    {change > 0 ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                                    <span className="font-semibold">{change > 0 ? '+' : ''}{change.toFixed(1)}%</span>
                                  </div>
                                ) : (
                                  <span className="text-gray-400 font-medium">New</span>
                                )}
                              </td>
                            )}
                            <td className="py-3 px-4 text-right">
                              <span className={`font-semibold ${impactColor}`}>
                                {impactScore.toFixed(0)}
                              </span>
                            </td>
                          </tr>
                        );
                      })}
                  </tbody>
                </table>
              </div>
              
              <div className="mt-6 p-4 bg-gradient-to-r from-gray-50 to-gray-100 rounded-lg border border-gray-200">
                <div className="text-sm font-semibold text-gray-800 mb-2">Analysis Summary</div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-700">
                  <div>
                    <span className="font-medium">Total Sectors:</span> {Object.keys(searchResult.data.categories as Record<string, number> || {}).length} budget categories
                  </div>
                  <div>
                    <span className="font-medium">Budget Focus:</span> {(() => {
                      const categories = searchResult.data.categories as Record<string, number> || {};
                      const topCategory = Object.entries(categories).sort((a, b) => b[1] - a[1])[0];
                      return topCategory ? `${topCategory[0]} (${((topCategory[1] / searchResult.data.total_expenditure) * 100).toFixed(1)}%)` : 'N/A';
                    })()}
                  </div>
                  <div>
                    <span className="font-medium">Average Per Capita:</span> ₹{(searchResult.data.total_expenditure / (searchResult.type === 'central' ? 1400000000 : 50000000)).toFixed(0)}
                  </div>
                  <div>
                    <span className="font-medium">Allocation Method:</span> {(() => {
                      const categories = searchResult.data.categories as Record<string, number> || {};
                      const sortedCategories = Object.entries(categories).sort((a, b) => b[1] - a[1]);
                      const topThreeAllocation = sortedCategories.slice(0, 3).reduce((sum, [, amount]) => sum + amount, 0);
                      const diversity = ((searchResult.data.total_expenditure - topThreeAllocation) / searchResult.data.total_expenditure) * 100;
                      return diversity > 40 ? 'Well-diversified' : diversity > 25 ? 'Moderately diversified' : 'Concentrated allocation';
                    })()}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
};

export default BudgetSearch;
