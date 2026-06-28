import { useEffect, useState } from "react";
import { ChartContainer, ChartTooltipContent } from "@/components/ui/chart";
import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";
import type { Transaction } from "@/types/transaction";

interface ExpensePieChartProps {
  transactions: Transaction[];
}

interface ChartData {
  name: string;
  value: number;
  color: string;
}

const COLORS = [
  "#8884d8", "#82ca9d", "#ffc658", "#ff8042", "#0088fe", 
  "#00C49F", "#FFBB28", "#FF8042", "#a4de6c", "#d0ed57"
];

const ExpensePieChart = ({ transactions }: ExpensePieChartProps) => {
  const [chartData, setChartData] = useState<ChartData[]>([]);
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  
  useEffect(() => {
    const expensesByCategory = transactions
      .filter(t => t.type === "expense")
      .reduce<Record<string, number>>((acc, transaction) => {
        const { category, amount } = transaction;
        acc[category] = (acc[category] || 0) + amount;
        return acc;
      }, {});

    const chartData = Object.entries(expensesByCategory)
      .map(([name, value], index) => ({
        name,
        value,
        color: COLORS[index % COLORS.length],
      }))
      .sort((a, b) => b.value - a.value);

    setChartData(chartData);
  }, [transactions]);

  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
    };

    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  // If no expense transactions, show a message
  if (!transactions.some(t => t.type === "expense")) {
    return <div className="text-center py-8 text-muted-foreground">No expense data to display</div>;
  }

  const chartSize = windowWidth < 768 ? windowWidth * 0.6 : 200;

  return (
    <div className="flex justify-center items-center">
      <ChartContainer 
        config={{
          expense: { color: "#8884d8" },
        }}
        className="w-full h-[250px]"
      >
        <PieChart>
          <Pie
            data={chartData}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            outerRadius={chartSize / 2}
            label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
            labelLine={false}
          >
            {chartData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip content={<ChartTooltipContent />} />
          <Legend 
            formatter={(value) => <span className="text-xs">{value}</span>} 
            layout="horizontal"
            verticalAlign="bottom"
            align="center"
          />
        </PieChart>
      </ChartContainer>
    </div>
  );
};

export default ExpensePieChart;
