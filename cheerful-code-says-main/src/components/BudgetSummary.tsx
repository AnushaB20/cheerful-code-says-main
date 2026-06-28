import { Card, CardContent } from "@/components/ui/card";
import { IndianRupee } from "lucide-react";
import type { Transaction } from "@/types/transaction";

interface BudgetSummaryProps {
  transactions: Transaction[];
}

const BudgetSummary = ({ transactions }: BudgetSummaryProps) => {
  const totalIncome = transactions
    .filter(t => t.type === "income")
    .reduce((sum, transaction) => sum + transaction.amount, 0);
    
  const totalExpense = transactions
    .filter(t => t.type === "expense")
    .reduce((sum, transaction) => sum + transaction.amount, 0);
    
  const balance = totalIncome - totalExpense;
  const savingsRate = totalIncome > 0 ? Math.round((balance / totalIncome) * 100) : 0;

  return (
    <div className="space-y-4">
      <Card className="border-l-4 border-l-green-500">
        <CardContent className="pt-4">
          <div className="flex justify-between items-center">
            <span className="text-sm font-medium">Total Income</span>
            <div className="text-xl font-bold text-green-600 flex items-center gap-1">
              <IndianRupee className="h-4 w-4" />
              {totalIncome.toLocaleString("en-IN")}
            </div>
          </div>
        </CardContent>
      </Card>
      
      <Card className="border-l-4 border-l-red-500">
        <CardContent className="pt-4">
          <div className="flex justify-between items-center">
            <span className="text-sm font-medium">Total Expenses</span>
            <div className="text-xl font-bold text-red-600 flex items-center gap-1">
              <IndianRupee className="h-4 w-4" />
              {totalExpense.toLocaleString("en-IN")}
            </div>
          </div>
        </CardContent>
      </Card>
      
      <Card className="border-l-4 border-l-blue-500">
        <CardContent className="pt-4">
          <div className="flex justify-between items-center">
            <span className="text-sm font-medium">Current Balance</span>
            <div className={`text-xl font-bold flex items-center gap-1 ${
              balance >= 0 ? "text-blue-600" : "text-red-600"
            }`}>
              <IndianRupee className="h-4 w-4" />
              {balance.toLocaleString("en-IN")}
            </div>
          </div>
        </CardContent>
      </Card>
      
      <Card className="border-l-4 border-l-purple-500">
        <CardContent className="pt-4">
          <div className="flex justify-between items-center">
            <span className="text-sm font-medium">Savings Rate</span>
            <div className="text-xl font-bold text-purple-600">
              {savingsRate}%
            </div>
          </div>
          <div className="mt-2 h-2 bg-gray-200 rounded-full overflow-hidden">
            <div 
              className={`h-full ${savingsRate >= 20 ? "bg-green-500" : savingsRate >= 0 ? "bg-yellow-500" : "bg-red-500"}`}
              style={{ width: `${Math.max(0, Math.min(savingsRate, 100))}%` }}
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default BudgetSummary;
