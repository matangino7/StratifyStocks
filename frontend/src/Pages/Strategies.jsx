
import React, { useState, useEffect } from "react";
import { Strategy } from "@/Entities/Strategy";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Target, 
  TrendingUp,
  Plus,
  Play,
  Pause,
  BarChart3,
  Activity,
  Calendar
} from "lucide-react";

import StrategyCard from "../Components/strategies/StrategyCard";
import CreateStrategyDialog from "../Components/strategies/CreativeStrategyDialog";
import BacktestResults from "../Components/strategies/BacktestResults";

export default function StrategiesPage() {
  const [strategies, setStrategies] = useState([]);
  const [selectedStrategy, setSelectedStrategy] = useState(null);
  const [activeTab, setActiveTab] = useState("all");
  const [isLoading, setIsLoading] = useState(true);
  const [showCreateDialog, setShowCreateDialog] = useState(false);

  useEffect(() => {
    loadStrategies();
  }, []);

  const loadStrategies = async () => {
    try {
      const data = await Strategy.list('-updated_date');
      setStrategies(data);
    } catch (error) {
      console.error("Error loading strategies:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCreateStrategy = async (strategyData) => {
    try {
      await Strategy.create(strategyData);
      await loadStrategies();
      setShowCreateDialog(false);
    } catch (error) {
      console.error("Error creating strategy:", error);
    }
  };

  const filteredStrategies = activeTab === "all" 
    ? strategies 
    : strategies.filter(strategy => strategy.status === activeTab);

  return (
    <div className="p-6 lg:p-8 space-y-8 min-h-screen">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 mb-8">
          <div>
            <h1 className="text-3xl lg:text-4xl font-bold text-slate-900 dark:text-slate-50 mb-2">
              Investment Strategies
            </h1>
            <p className="text-slate-600 dark:text-slate-400">
              Create, backtest, and manage your investment strategies with AI insights
            </p>
          </div>
          <Button 
            onClick={() => setShowCreateDialog(true)}
            className="bg-gradient-to-r from-blue-600 to-emerald-500 hover:from-blue-700 hover:to-emerald-600 shadow-lg text-white"
          >
            <Plus className="w-4 h-4 mr-2" />
            Create Strategy
          </Button>
        </div>

        {/* Strategy Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-white dark:bg-slate-900 border-slate-200/80 dark:border-slate-800 shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-slate-600 dark:text-slate-400">Total Strategies</CardTitle>
              <Target className="w-4 h-4 text-blue-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-slate-800 dark:text-slate-100">{strategies.length}</div>
              <div className="text-sm text-slate-500 dark:text-slate-400">
                {strategies.filter(s => s.status === 'active').length} active
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-slate-900 border-slate-200/80 dark:border-slate-800 shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-slate-600 dark:text-slate-400">Best Performer</CardTitle>
              <TrendingUp className="w-4 h-4 text-emerald-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-emerald-600 dark:text-emerald-500">+24.5%</div>
              <div className="text-sm text-slate-500 dark:text-slate-400">Annual return</div>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-slate-900 border-slate-200/80 dark:border-slate-800 shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-slate-600 dark:text-slate-400">Avg. Sharpe Ratio</CardTitle>
              <Activity className="w-4 h-4 text-purple-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-slate-800 dark:text-slate-100">1.85</div>
              <div className="text-sm text-slate-500 dark:text-slate-400">Risk-adjusted return</div>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-slate-900 border-slate-200/80 dark:border-slate-800 shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-slate-600 dark:text-slate-400">Total Backtest Period</CardTitle>
              <Calendar className="w-4 h-4 text-orange-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-slate-800 dark:text-slate-100">5.2</div>
              <div className="text-sm text-slate-500 dark:text-slate-400">Years analyzed</div>
            </CardContent>
          </Card>
        </div>

        {/* Strategy Management */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
            <TabsTrigger value="all" className="data-[state=active]:bg-slate-100 data-[state=active]:dark:bg-slate-800">All Strategies</TabsTrigger>
            <TabsTrigger value="active" className="data-[state=active]:bg-slate-100 data-[state=active]:dark:bg-slate-800">Active</TabsTrigger>
            <TabsTrigger value="draft" className="data-[state=active]:bg-slate-100 data-[state=active]:dark:bg-slate-800">Draft</TabsTrigger>
            <TabsTrigger value="completed" className="data-[state=active]:bg-slate-100 data-[state=active]:dark:bg-slate-800">Completed</TabsTrigger>
          </TabsList>

          <TabsContent value={activeTab} className="mt-6">
            {filteredStrategies.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredStrategies.map((strategy) => (
                  <StrategyCard 
                    key={strategy.id}
                    strategy={strategy}
                    onClick={() => setSelectedStrategy(strategy)}
                  />
                ))}
              </div>
            ) : (
              <Card className="bg-white dark:bg-slate-900 border-slate-200/80 dark:border-slate-800 shadow-sm">
                <CardContent className="text-center py-12">
                  <Target className="w-16 h-16 text-slate-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-100 mb-2">
                    {activeTab === 'all' ? 'No Strategies Yet' : `No ${activeTab} strategies`}
                  </h3>
                  <p className="text-slate-600 dark:text-slate-400 mb-6">
                    {activeTab === 'all' 
                      ? 'Create your first investment strategy to start backtesting'
                      : `You don't have any ${activeTab} strategies yet`
                    }
                  </p>
                  <Button 
                    onClick={() => setShowCreateDialog(true)}
                    className="bg-gradient-to-r from-blue-600 to-emerald-500 hover:from-blue-700 hover:to-emerald-600 text-white"
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Create Strategy
                  </Button>
                </CardContent>
              </Card>
            )}
          </TabsContent>
        </Tabs>

        {/* Strategy Details */}
        {selectedStrategy && (
          <div className="mt-8">
            <BacktestResults strategy={selectedStrategy} />
          </div>
        )}

        {/* Create Strategy Dialog */}
        <CreateStrategyDialog 
          open={showCreateDialog}
          onClose={() => setShowCreateDialog(false)}
          onSubmit={handleCreateStrategy}
        />
      </div>
    </div>
  );
}
