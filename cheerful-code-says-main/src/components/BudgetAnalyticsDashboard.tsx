
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';
import { TrendingUp, TrendingDown, DollarSign, PieChart as PieChartIcon, BarChart3 } from 'lucide-react';
import { budgetService } from "@/services/budgetService";
import { useToast } from "@/hooks/use-toast";

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8', '#82ca9d', '#ffc658', '#ff7c7c'];

const BudgetAnalyticsDashboard = () => {
  const [budgetType, setBudgetType] = useState<'central' | 'state'>('central');
  const [selectedState, setSelectedState] = useState<string>('');
  const [selectedYear, setSelectedYear] = useState<number>(2024);
  const [states, setStates] = useState<string[]>([]);
  const [analytics, setAnalytics] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [budgetData, setBudgetData] = useState<any[]>([]);
  const { toast } = useToast();

  useEffect(() => {
    loadStates();
  }, []);

  useEffect(() => {
    loadAnalytics();
  }, [budgetType, selectedState, selectedYear]);

  const loadStates = async () => {
    try {
      const statesList = await budgetService.getUniqueStates();
      setStates(statesList);
      if (statesList.length > 0) {
        setSelectedState(statesList[0]);
      }
    } catch (error) {
      console.error('Error loading states:', error);
      toast({
        title: "Error",
        description: "Failed to load states data",
        variant: "destructive",
      });
    }
  };

  const loadAnalytics = async () => {
    setLoading(true);
    try {
      console.log('Loading analytics for:', { budgetType, selectedState, selectedYear });
      
      // Load budget data for charts
      let budgets;
      if (budgetType === 'central') {
        budgets = await budgetService.getCentralBudgets();
      } else {
        budgets = selectedState 
          ? await budgetService.getStateBudgetsByState(selectedState)
          : await budgetService.getStateBudgets();
      }
      
      setBudgetData(budgets);
      
      // Load analytics
      const analyticsData = await budgetService.getBudgetAnalytics(
        budgetType, 
        budgetType === 'state' ? selectedState : undefined, 
        selectedYear
      );
      
      console.log('Analytics data loaded:', analyticsData);
      setAnalytics(analyticsData);
    } catch (error) {
      console.error('Error loading analytics:', error);
      toast({
        title: "Error",
        description: "Failed to load budget analytics",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      notation: 'compact',
      maximumFractionDigits: 1
    }).format(amount);
  };

  const formatNumber = (num: number) => {
    return new Intl.NumberFormat('en-IN', {
      notation: 'compact',
      maximumFractionDigits: 1
    }).format(num);
  };

  const prepareCategoryData = () => {
    if (!analytics?.categoryAnalysis) return [];
    
    return Object.entries(analytics.categoryAnalysis).map(([category, amount]) => ({
      name: category,
      value: amount as number,
      formattedValue: formatCurrency(amount as number)
    }));
  };

  const prepareTrendData = () => {
    return budgetData
      .filter(b => budgetType === 'central' || !selectedState || b.state_name === selectedState)
      .sort((a, b) => a.year - b.year)
      .map(budget => ({
        year: budget.year,
        revenue: budget.total_revenue,
        expenditure: budget.total_expenditure,
        deficit: Math.abs(budget.fiscal_deficit)
      }));
  };

  if (loading) {
    return (
      <div className="p-6">
        <div className="text-center">Loading analytics...</div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <h1 className="text-3xl font-bold">Budget Analytics Dashboard</h1>
        
        <div className="flex flex-col sm:flex-row gap-2">
          <Select value={budgetType} onValueChange={(value: 'central' | 'state') => setBudgetType(value)}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Select budget type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="central">Central Budget</SelectItem>
              <SelectItem value="state">State Budget</SelectItem>
            </SelectContent>
          </Select>

          {budgetType === 'state' && (
            <Select value={selectedState} onValueChange={setSelectedState}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Select state" />
              </SelectTrigger>
              <SelectContent>
                {states.map((state) => (
                  <SelectItem key={state} value={state}>{state}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}

          <Select value={selectedYear.toString()} onValueChange={(value) => setSelectedYear(parseInt(value))}>
            <SelectTrigger className="w-[120px]">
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

      {analytics && (
        <>
          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Average Revenue</CardTitle>
                <DollarSign className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{formatCurrency(analytics.summary.totalRevenue)}</div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Average Expenditure</CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{formatCurrency(analytics.summary.totalExpenditure)}</div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Average Deficit</CardTitle>
                <TrendingDown className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-red-600">{formatCurrency(Math.abs(analytics.summary.averageDeficit))}</div>
                <p className="text-xs text-muted-foreground mt-1">
                  {analytics.summary.deficitAsPercentage.toFixed(1)}% of revenue
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Budgets</CardTitle>
                <BarChart3 className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{analytics.summary.totalBudgets}</div>
              </CardContent>
            </Card>
          </div>

          {/* Charts Row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Category Distribution */}
            <Card>
              <CardHeader>
                <CardTitle>Budget Allocation by Category</CardTitle>
                <CardDescription>Distribution of budget across different sectors</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={prepareCategoryData()}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {prepareCategoryData().map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value) => formatCurrency(value as number)} />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Top Categories */}
            <Card>
              <CardHeader>
                <CardTitle>Top Budget Categories</CardTitle>
                <CardDescription>Highest spending categories</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={analytics.topCategories}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis 
                      dataKey="category" 
                      angle={-45}
                      textAnchor="end"
                      height={100}
                      interval={0}
                      fontSize={12}
                    />
                    <YAxis tickFormatter={(value) => formatNumber(value)} />
                    <Tooltip formatter={(value) => formatCurrency(value as number)} />
                    <Bar dataKey="amount" fill="#8884d8" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Trends Chart */}
          <Card>
            <CardHeader>
              <CardTitle>Budget Trends Over Time</CardTitle>
              <CardDescription>Revenue, expenditure, and deficit trends</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <LineChart data={prepareTrendData()}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="year" />
                  <YAxis tickFormatter={(value) => formatNumber(value)} />
                  <Tooltip formatter={(value) => formatCurrency(value as number)} />
                  <Line type="monotone" dataKey="revenue" stroke="#8884d8" strokeWidth={2} name="Revenue" />
                  <Line type="monotone" dataKey="expenditure" stroke="#82ca9d" strokeWidth={2} name="Expenditure" />
                  <Line type="monotone" dataKey="deficit" stroke="#ff7c7c" strokeWidth={2} name="Deficit" />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Growth Analysis */}
          {analytics.growthAnalysis && (
            <Card>
              <CardHeader>
                <CardTitle>Year-over-Year Growth Analysis</CardTitle>
                <CardDescription>Comparing latest year with previous year</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="text-center p-4 bg-blue-50 rounded-lg">
                    <div className="text-lg font-semibold text-blue-600">Revenue Growth</div>
                    <div className="text-2xl font-bold">
                      {analytics.growthAnalysis.revenueGrowth > 0 ? '+' : ''}
                      {analytics.growthAnalysis.revenueGrowth.toFixed(1)}%
                    </div>
                  </div>
                  <div className="text-center p-4 bg-green-50 rounded-lg">
                    <div className="text-lg font-semibold text-green-600">Expenditure Growth</div>
                    <div className="text-2xl font-bold">
                      {analytics.growthAnalysis.expenditureGrowth > 0 ? '+' : ''}
                      {analytics.growthAnalysis.expenditureGrowth.toFixed(1)}%
                    </div>
                  </div>
                  <div className="text-center p-4 bg-red-50 rounded-lg">
                    <div className="text-lg font-semibold text-red-600">Deficit Change</div>
                    <div className="text-2xl font-bold">
                      {formatCurrency(analytics.growthAnalysis.deficitChange)}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </>
      )}

      {!analytics && !loading && (
        <Card>
          <CardContent className="text-center py-8">
            <p className="text-lg text-muted-foreground">No data available for the selected criteria.</p>
            <p className="text-sm text-muted-foreground mt-2">Please try different filters or check if data exists in the database.</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default BudgetAnalyticsDashboard;
