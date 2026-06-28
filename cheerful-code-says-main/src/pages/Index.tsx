
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import CentralBudgetDashboard from "@/components/CentralBudgetDashboard";
import StateBudgetDashboard from "@/components/StateBudgetDashboard";
import CitizenFeedback from "@/components/CitizenFeedback";
import BudgetSearch from "@/components/BudgetSearch";
import StateComparison from "@/components/StateComparison";

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Indian Budget Analysis Portal
          </h1>
          <p className="text-lg text-gray-600">
            Comprehensive analysis of India's central and state budgets
          </p>
        </div>

        <Tabs defaultValue="central" className="w-full">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="central">Central Budget</TabsTrigger>
            <TabsTrigger value="state">State Budgets</TabsTrigger>
            <TabsTrigger value="search">Budget Search</TabsTrigger>
            <TabsTrigger value="comparison">State Comparison</TabsTrigger>
            <TabsTrigger value="feedback">Citizen Feedback</TabsTrigger>
          </TabsList>

          <TabsContent value="central" className="mt-6">
            <CentralBudgetDashboard />
          </TabsContent>

          <TabsContent value="state" className="mt-6">
            <StateBudgetDashboard />
          </TabsContent>

          <TabsContent value="search" className="mt-6">
            <BudgetSearch />
          </TabsContent>

          <TabsContent value="comparison" className="mt-6">
            <StateComparison />
          </TabsContent>

          <TabsContent value="feedback" className="mt-6">
            <CitizenFeedback />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Index;
