import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { BarChart, PieChart, Legend, Pie, Bar, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { IndianRupee, BarChart as BarChartIcon, PieChart as PieChartIcon } from "lucide-react";
import { budgetService } from "@/services/budgetService";
import type { DatabaseCentralBudget, DatabaseEconomicIndicator } from "@/services/budgetService";

const COLORS = ["#8884d8", "#82ca9d", "#ffc658", "#ff8042", "#0088fe", "#00C49F", "#FFBB28"];

const CentralBudgetDashboard = () => {
  const [selectedYear, setSelectedYear] = useState<number>(2023);
  const [selectedView, setSelectedView] = useState<"overview" | "detailed" | "economic">("overview");
  const [centralBudgets, setCentralBudgets] = useState<DatabaseCentralBudget[]>([]);
  const [economicIndicators, setEconomicIndicators] = useState<DatabaseEconomicIndicator[]>([]);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const [budgets, indicators] = await Promise.all([
          budgetService.getCentralBudgets(),
          budgetService.getEconomicIndicators()
        ]);
        setCentralBudgets(budgets);
        setEconomicIndicators(indicators);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="flex justify-center items-center h-64">
          <div className="text-lg">Loading budget data...</div>
        </div>
      </div>
    );
  }

  const budget = centralBudgets.find(b => b.year === selectedYear) || centralBudgets[0];
  const economicData = economicIndicators.find(e => e.year === selectedYear) || economicIndicators[0];
  
  if (!budget) {
    return (
      <div className="space-y-6">
        <div className="flex justify-center items-center h-64">
          <div className="text-lg">No budget data available</div>
        </div>
      </div>
    );
  }
  
  // Handle categories - convert Json to Record<string, number>
  const categories = budget.categories as Record<string, number> || {};
  const categoryData = Object.entries(categories).map(([name, value]) => ({
    name,
    value,
  }));

  const yearOptions = centralBudgets.map(b => b.year);
  const fiveYearData = centralBudgets.slice(-5).map(b => ({
    year: b.year,
    expenditure: b.total_expenditure / 1000, // Converting to thousands of crores
    revenue: b.total_revenue / 1000,
    deficit: b.fiscal_deficit / 1000
  }));

  const gdpData = economicIndicators.slice(-5).map(ind => ({
    year: ind.year,
    gdp: ind.gdp / 100000, // Converting to lakh crores
    growth: ind.gdp_growth_rate
  }));

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <h2 className="text-2xl font-bold text-indigo-950">Central Budget Analysis</h2>
        
        <div className="flex items-center gap-4">
          <Select
            value={selectedYear.toString()}
            onValueChange={(value) => setSelectedYear(parseInt(value))}
          >
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Select Year" />
            </SelectTrigger>
            <SelectContent>
              {yearOptions.map((year) => (
                <SelectItem key={year} value={year.toString()}>
                  {year}-{year + 1}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Tabs value={selectedView} onValueChange={(v) => setSelectedView(v as any)}>
            <TabsList>
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="detailed">Detailed</TabsTrigger>
              <TabsTrigger value="economic">Economic Impact</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
      </div>

      {selectedView === "overview" && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="shadow-md">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <IndianRupee className="h-5 w-5" /> Total Budget
              </CardTitle>
              <CardDescription>Union Budget {selectedYear}-{selectedYear + 1}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium">Total Expenditure</span>
                  <div className="text-xl font-bold text-blue-600 flex items-center gap-1">
                    <IndianRupee className="h-4 w-4" />
                    {(budget.total_expenditure / 10000000).toLocaleString("en-IN")} Cr
                  </div>
                </div>
                
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium">Total Revenue</span>
                  <div className="text-xl font-bold text-green-600 flex items-center gap-1">
                    <IndianRupee className="h-4 w-4" />
                    {(budget.total_revenue / 10000000).toLocaleString("en-IN")} Cr
                  </div>
                </div>
                
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium">Fiscal Deficit</span>
                  <div className="text-xl font-bold text-red-600 flex items-center gap-1">
                    <IndianRupee className="h-4 w-4" />
                    {(budget.fiscal_deficit / 10000000).toLocaleString("en-IN")} Cr
                  </div>
                </div>
                
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium">% of GDP</span>
                  <div className="text-xl font-bold text-purple-600">
                    {budget.gdp_percentage}%
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-md md:col-span-2">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <PieChartIcon className="h-5 w-5" /> Budget Allocation
              </CardTitle>
              <CardDescription>Distribution by major sectors</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[250px]">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={categoryData}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      outerRadius={80}
                      label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                    >
                      {categoryData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value) => `₹${(Number(value) / 10000000).toLocaleString("en-IN")} Cr`} />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {selectedView === "detailed" && (
        <div className="grid grid-cols-1 gap-6">
          <Card className="shadow-md">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChartIcon className="h-5 w-5" /> Budget Trend
              </CardTitle>
              <CardDescription>Revenue, Expenditure and Deficit trends</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[350px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={fiveYearData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="year" />
                    <YAxis tickFormatter={(tick) => `${tick}K Cr`} />
                    <Tooltip formatter={(value) => `₹${value.toLocaleString("en-IN")} K Cr`} />
                    <Legend />
                    <Bar dataKey="revenue" name="Revenue" fill="#82ca9d" />
                    <Bar dataKey="expenditure" name="Expenditure" fill="#8884d8" />
                    <Bar dataKey="deficit" name="Deficit" fill="#ff8042" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
          
          <Card className="shadow-md">
            <CardHeader>
              <CardTitle>Budget Allocation Details</CardTitle>
              <CardDescription>Sector-wise breakdown of the {selectedYear}-{selectedYear + 1} budget</CardDescription>
            </CardHeader>
            <CardContent>
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b">
                    <th className="py-2 text-left">Sector</th>
                    <th className="py-2 text-right">Allocation (₹ Cr)</th>
                    <th className="py-2 text-right">% of Budget</th>
                  </tr>
                </thead>
                <tbody>
                  {categoryData.map((category, index) => (
                    <tr key={index} className="border-b">
                      <td className="py-2">{category.name}</td>
                      <td className="py-2 text-right">{(category.value / 10000000).toLocaleString("en-IN")}</td>
                      <td className="py-2 text-right">
                        {((category.value / budget.total_expenditure) * 100).toFixed(1)}%
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </CardContent>
          </Card>
        </div>
      )}

      {selectedView === "economic" && economicData && (
        <div className="grid grid-cols-1 gap-6">
          <Card className="shadow-md">
            <CardHeader>
              <CardTitle>Economic Indicators</CardTitle>
              <CardDescription>Impact on Indian Economy ({selectedYear})</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium">GDP</span>
                  <div className="text-lg font-bold text-blue-600">
                    ₹{(economicData.gdp / 10000000).toLocaleString("en-IN")} Cr
                  </div>
                </div>
                
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium">GDP Growth Rate</span>
                  <div className={`text-lg font-bold ${
                    economicData.gdp_growth_rate >= 7 ? "text-green-600" : 
                    economicData.gdp_growth_rate >= 5 ? "text-yellow-600" : "text-red-600"
                  }`}>
                    {economicData.gdp_growth_rate}%
                  </div>
                </div>
                
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium">Per Capita Income</span>
                  <div className="text-lg font-bold text-indigo-600">
                    ₹{economicData.per_capita_income.toLocaleString("en-IN")}
                  </div>
                </div>
                
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium">Inflation Rate</span>
                  <div className={`text-lg font-bold ${
                    economicData.inflation <= 4 ? "text-green-600" : 
                    economicData.inflation <= 6 ? "text-yellow-600" : "text-red-600"
                  }`}>
                    {economicData.inflation}%
                  </div>
                </div>
                
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium">Unemployment Rate</span>
                  <div className={`text-lg font-bold ${
                    economicData.unemployment_rate <= 4 ? "text-green-600" : 
                    economicData.unemployment_rate <= 7 ? "text-yellow-600" : "text-red-600"
                  }`}>
                    {economicData.unemployment_rate}%
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-md">
            <CardHeader>
              <CardTitle>GDP Trend & Growth</CardTitle>
              <CardDescription>Economic performance trend - Enhanced for better analysis</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[500px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={gdpData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e0e4e7" />
                    <XAxis 
                      dataKey="year" 
                      tick={{ fontSize: 14, fontWeight: 'bold' }}
                      tickLine={{ stroke: '#666' }}
                    />
                    <YAxis 
                      yAxisId="left" 
                      tickFormatter={(tick) => `${tick}L Cr`}
                      tick={{ fontSize: 12 }}
                      tickLine={{ stroke: '#666' }}
                    />
                    <YAxis 
                      yAxisId="right" 
                      orientation="right" 
                      tickFormatter={(tick) => `${tick}%`}
                      tick={{ fontSize: 12 }}
                      tickLine={{ stroke: '#666' }}
                    />
                    <Tooltip 
                      formatter={(value, name) => 
                        name === "gdp" 
                          ? [`₹${value.toLocaleString("en-IN")} Lakh Cr`, "GDP"] 
                          : [`${value}%`, "GDP Growth Rate"]
                      }
                      labelStyle={{ fontWeight: 'bold', color: '#333' }}
                      contentStyle={{ 
                        backgroundColor: '#f8f9fa', 
                        border: '1px solid #dee2e6',
                        borderRadius: '8px',
                        fontSize: '14px'
                      }}
                    />
                    <Legend 
                      wrapperStyle={{ fontSize: '14px', fontWeight: 'bold' }}
                    />
                    <Bar 
                      yAxisId="left" 
                      dataKey="gdp" 
                      name="GDP (Lakh Cr)" 
                      fill="#3b82f6" 
                      radius={[4, 4, 0, 0]}
                      maxBarSize={80}
                    />
                    <Bar 
                      yAxisId="right" 
                      dataKey="growth" 
                      name="GDP Growth Rate (%)" 
                      fill="#10b981" 
                      radius={[4, 4, 0, 0]}
                      maxBarSize={60}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
};

export default CentralBudgetDashboard;
