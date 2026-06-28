
import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { BarChart, PieChart, Legend, Pie, Bar, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { IndianRupee, BarChart as BarChartIcon } from "lucide-react";
import { budgetService } from "@/services/budgetService";
import type { DatabaseStateBudget } from "@/services/budgetService";

const COLORS = ["#8884d8", "#82ca9d", "#ffc658", "#ff8042", "#0088fe", "#00C49F", "#FFBB28"];

const StateBudgetDashboard = () => {
  const [selectedState, setSelectedState] = useState<string>("Maharashtra");
  const [selectedYear, setSelectedYear] = useState<number>(2023);
  const [stateBudgets, setStateBudgets] = useState<DatabaseStateBudget[]>([]);
  const [availableStates, setAvailableStates] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const states = await budgetService.getUniqueStates();
        setAvailableStates(states);
        
        if (states.length > 0 && !states.includes(selectedState)) {
          setSelectedState(states[0]);
        }
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  useEffect(() => {
    const fetchStateBudgets = async () => {
      if (selectedState) {
        try {
          const budgets = await budgetService.getStateBudgetsByState(selectedState);
          setStateBudgets(budgets);
        } catch (error) {
          console.error('Error fetching state budgets:', error);
        }
      }
    };

    fetchStateBudgets();
  }, [selectedState]);

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="flex justify-center items-center h-64">
          <div className="text-lg">Loading state budget data...</div>
        </div>
      </div>
    );
  }

  const budget = stateBudgets.find(b => b.year === selectedYear) || stateBudgets[0];
  const yearOptions = [...new Set(stateBudgets.map(b => b.year))];
  
  if (!budget) {
    return (
      <div className="space-y-6">
        <div className="flex justify-center items-center h-64">
          <div className="text-lg">No budget data available for {selectedState}</div>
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

  const fiveYearData = stateBudgets.slice(-5).map(b => ({
    year: b.year,
    expenditure: b.total_expenditure / 1000, // Converting to thousands of crores
    revenue: b.total_revenue / 1000,
    deficit: b.fiscal_deficit / 1000
  }));

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <h2 className="text-2xl font-bold text-indigo-950">State Budget Analysis</h2>
        
        <div className="flex flex-wrap items-center gap-4">
          <Select
            value={selectedState}
            onValueChange={setSelectedState}
          >
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Select State" />
            </SelectTrigger>
            <SelectContent>
              {availableStates.map((state) => (
                <SelectItem key={state} value={state}>
                  {state}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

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
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="shadow-md">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <IndianRupee className="h-5 w-5" /> State Budget Overview
            </CardTitle>
            <CardDescription>{selectedState} Budget {selectedYear}-{selectedYear + 1}</CardDescription>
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
                <span className="text-sm font-medium">% of GSDP</span>
                <div className="text-xl font-bold text-purple-600">
                  {budget.gsdp_percentage}%
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-md">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChartIcon className="h-5 w-5" /> Budget Trend Analysis
            </CardTitle>
            <CardDescription>{selectedState}'s multi-year budget performance</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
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
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-1 gap-6">
        <Card className="shadow-md">
          <CardHeader>
            <CardTitle>Budget Allocation</CardTitle>
            <CardDescription>Sector-wise breakdown for {selectedState}, {selectedYear}-{selectedYear + 1}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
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
    </div>
  );
};

export default StateBudgetDashboard;
