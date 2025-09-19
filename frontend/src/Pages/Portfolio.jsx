
import React, { useState, useEffect, useCallback, useRef } from "react";
import { Portfolio } from "@/Entities/Portfolio";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  TrendingUp, 
  TrendingDown,
  Plus,
  Eye,
  Edit,
  ArrowUpRight,
  ArrowDownRight,
  BarChart3,
  PieChart,
  DollarSign,
  Percent
} from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from "recharts";

import PortfolioCard from "../Components/portfolio/PortfolioCard";
import StockTable from "../Components/portfolio/StockTable";
import AddPortfolioDialog from "../Components/portfolio/AddPortfolioDialog";

const mockStockData = [
  { symbol: 'AAPL', name: 'Apple Inc.', shares: 50, price: 175.50, value: 8775, change: 2.3, changePercent: 1.33 },
  { symbol: 'GOOGL', name: 'Alphabet Inc.', shares: 25, price: 135.20, value: 3380, change: -1.8, changePercent: -1.31 },
  { symbol: 'MSFT', name: 'Microsoft Corp.', shares: 30, price: 380.00, value: 11400, change: 4.2, changePercent: 1.12 },
  { symbol: 'TSLA', name: 'Tesla Inc.', shares: 15, price: 245.60, value: 3684, change: -8.4, changePercent: -3.31 },
  { symbol: 'AMZN', name: 'Amazon.com Inc.', shares: 20, price: 155.80, value: 3116, change: 1.9, changePercent: 1.23 },
];

const mockPerformanceData = [
  { date: '1M ago', value: 28500 },
  { date: '3W ago', value: 29200 },
  { date: '2W ago', value: 30100 },
  { date: '1W ago', value: 29800 },
  { date: 'Today', value: 30355 },
];

export default function PortfolioPage() {
  const [portfolios, setPortfolios] = useState([]);
  const [selectedPortfolio, setSelectedPortfolio] = useState(null);
  const [activeTab, setActiveTab] = useState("overview");
  const [isLoading, setIsLoading] = useState(true);
  const [showAddDialog, setShowAddDialog] = useState(false);

  // Create a ref to hold the current value of selectedPortfolio.
  // This helps avoid re-creating the loadPortfolios function unnecessarily
  // when selectedPortfolio changes, which would cause an infinite loop
  // if selectedPortfolio were a dependency of loadPortfolios's useCallback.
  const selectedPortfolioRef = useRef(selectedPortfolio);

  // Keep the ref's current value updated whenever selectedPortfolio state changes.
  useEffect(() => {
    selectedPortfolioRef.current = selectedPortfolio;
  }, [selectedPortfolio]);

  const loadPortfolios = useCallback(async () => {
    try {
      const data = await Portfolio.list('-updated_date');
      setPortfolios(data);
      // Only set selectedPortfolio if there are portfolios and none is currently selected.
      // We use selectedPortfolioRef.current to access the latest value of selectedPortfolio
      // without making loadPortfolios dependent on it.
      if (data.length > 0 && !selectedPortfolioRef.current) {
        setSelectedPortfolio(data[0]);
      }
    } catch (error) {
      console.error("Error loading portfolios:", error);
    } finally {
      setIsLoading(false);
    }
  }, [setPortfolios, setSelectedPortfolio, setIsLoading]); // State setters are stable, so they can be dependencies.

  useEffect(() => {
    loadPortfolios();
  }, [loadPortfolios]); // Now loadPortfolios is a stable function reference due to useCallback.

  const handleCreatePortfolio = async (portfolioData) => {
    try {
      await Portfolio.create(portfolioData);
      await loadPortfolios(); // Re-load portfolios after creation
      setShowAddDialog(false);
    } catch (error) {
      console.error("Error creating portfolio:", error);
    }
  };

  const totalValue = mockStockData.reduce((sum, stock) => sum + stock.value, 0);
  const totalChange = mockStockData.reduce((sum, stock) => sum + stock.change, 0);
  // Calculate totalChangePercent avoiding division by zero if (totalValue - totalChange) is 0
  const totalChangeDenominator = totalValue - totalChange;
  const totalChangePercent = totalChangeDenominator !== 0 
    ? (totalChange / totalChangeDenominator) * 100 
    : 0; // Or handle as an error/special case

  return (
    <div className="p-6 lg:p-8 space-y-8 min-h-screen">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 mb-8">
          <div>
            <h1 className="text-3xl lg:text-4xl font-bold text-slate-900 dark:text-slate-50 mb-2">
              Portfolio Management
            </h1>
            <p className="text-slate-600 dark:text-slate-400">
              Track and analyze your investment portfolios with real-time insights
            </p>
          </div>
          <Button 
            onClick={() => setShowAddDialog(true)}
            className="bg-gradient-to-r from-blue-600 to-emerald-500 hover:from-blue-700 hover:to-emerald-600 shadow-lg text-white"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add Portfolio
          </Button>
        </div>

        {/* Portfolio Selection */}
        {portfolios.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {portfolios.map((portfolio) => (
              <PortfolioCard 
                key={portfolio.id}
                portfolio={portfolio}
                isSelected={selectedPortfolio?.id === portfolio.id}
                onClick={() => setSelectedPortfolio(portfolio)}
              />
            ))}
          </div>
        )}

        {/* Main Portfolio View */}
        {selectedPortfolio || portfolios.length === 0 ? (
          <div className="space-y-8">
            {/* Portfolio Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="bg-white dark:bg-slate-900 border-slate-200/80 dark:border-slate-800 shadow-sm">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-slate-600 dark:text-slate-400">Total Value</CardTitle>
                  <DollarSign className="w-4 h-4 text-emerald-500" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-slate-800 dark:text-slate-100">
                    ${totalValue.toLocaleString()}
                  </div>
                  <div className="flex items-center gap-1 text-sm">
                    {totalChangePercent >= 0 ? (
                      <ArrowUpRight className="w-3 h-3 text-emerald-500" />
                    ) : (
                      <ArrowDownRight className="w-3 h-3 text-red-500" />
                    )}
                    <span className={`font-medium ${totalChangePercent >= 0 ? 'text-emerald-600' : 'text-red-600'}`}>
                      {totalChangePercent >= 0 ? '+' : ''}{totalChangePercent.toFixed(2)}%
                    </span>
                    <span className="text-slate-500 dark:text-slate-400">today</span>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white dark:bg-slate-900 border-slate-200/80 dark:border-slate-800 shadow-sm">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-slate-600 dark:text-slate-400">Day's Change</CardTitle>
                  {totalChange >= 0 ? (
                    <TrendingUp className="w-4 h-4 text-emerald-500" />
                  ) : (
                    <TrendingDown className="w-4 h-4 text-red-500" />
                  )}
                </CardHeader>
                <CardContent>
                  <div className={`text-2xl font-bold ${totalChange >= 0 ? 'text-emerald-600' : 'text-red-600'}`}>
                    {totalChange >= 0 ? '+' : ''}${totalChange.toFixed(2)}
                  </div>
                  <div className="text-sm text-slate-500 dark:text-slate-400">
                    {mockStockData.filter(s => s.change > 0).length} up, {mockStockData.filter(s => s.change < 0).length} down
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white dark:bg-slate-900 border-slate-200/80 dark:border-slate-800 shadow-sm">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-slate-600 dark:text-slate-400">Holdings</CardTitle>
                  <BarChart3 className="w-4 h-4 text-blue-500" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-slate-800 dark:text-slate-100">{mockStockData.length}</div>
                  <div className="text-sm text-slate-500 dark:text-slate-400">Active positions</div>
                </CardContent>
              </Card>

              <Card className="bg-white dark:bg-slate-900 border-slate-200/80 dark:border-slate-800 shadow-sm">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-slate-600 dark:text-slate-400">Diversification</CardTitle>
                  <PieChart className="w-4 h-4 text-purple-500" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-slate-800 dark:text-slate-100">High</div>
                  <div className="text-sm text-slate-500 dark:text-slate-400">Well balanced</div>
                </CardContent>
              </Card>
            </div>

            {/* Portfolio Content */}
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                <TabsTrigger value="overview" className="data-[state=active]:bg-slate-100 data-[state=active]:dark:bg-slate-800">Overview</TabsTrigger>
                <TabsTrigger value="holdings" className="data-[state=active]:bg-slate-100 data-[state=active]:dark:bg-slate-800">Holdings</TabsTrigger>
                <TabsTrigger value="performance" className="data-[state=active]:bg-slate-100 data-[state=active]:dark:bg-slate-800">Performance</TabsTrigger>
                <TabsTrigger value="analysis" className="data-[state=active]:bg-slate-100 data-[state=active]:dark:bg-slate-800">Analysis</TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="mt-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <Card className="bg-white dark:bg-slate-900 border-slate-200/80 dark:border-slate-800 shadow-sm">
                    <CardHeader>
                      <CardTitle className="text-slate-800 dark:text-slate-100">Performance Chart</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                          <LineChart data={mockPerformanceData}>
                            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                            <XAxis dataKey="date" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                            <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                            <Line 
                              type="monotone" 
                              dataKey="value" 
                              stroke="url(#gradient)" 
                              strokeWidth={3}
                              dot={{ fill: '#3B82F6', strokeWidth: 2 }}
                            />
                            <defs>
                              <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                                <stop offset="0%" style={{ stopColor: '#3B82F6' }} />
                                <stop offset="100%" style={{ stopColor: '#10B981' }} />
                              </linearGradient>
                            </defs>
                          </LineChart>
                        </ResponsiveContainer>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-white dark:bg-slate-900 border-slate-200/80 dark:border-slate-800 shadow-sm">
                    <CardHeader>
                      <CardTitle className="text-slate-800 dark:text-slate-100">Top Performers</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {mockStockData
                          .sort((a, b) => b.changePercent - a.changePercent)
                          .slice(0, 3)
                          .map((stock) => (
                            <div key={stock.symbol} className="flex items-center justify-between p-3 rounded-lg bg-slate-100 dark:bg-slate-800/80">
                              <div>
                                <div className="font-semibold text-slate-800 dark:text-slate-100">{stock.symbol}</div>
                                <div className="text-sm text-slate-500 dark:text-slate-400">{stock.name}</div>
                              </div>
                              <div className="text-right">
                                <div className="font-semibold text-slate-800 dark:text-slate-100">${stock.price}</div>
                                <div className={`text-sm font-medium ${stock.changePercent >= 0 ? 'text-emerald-600' : 'text-red-600'}`}>
                                  {stock.changePercent >= 0 ? '+' : ''}{stock.changePercent.toFixed(2)}%
                                </div>
                              </div>
                            </div>
                          ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="holdings" className="mt-6">
                <StockTable stocks={mockStockData} />
              </TabsContent>

              <TabsContent value="performance" className="mt-6">
                <Card className="bg-white dark:bg-slate-900 border-slate-200/80 dark:border-slate-800 shadow-sm">
                  <CardHeader>
                    <CardTitle className="text-slate-800 dark:text-slate-100">Detailed Performance Analysis</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-slate-600 dark:text-slate-400 text-center py-12">
                      Performance analysis coming soon...
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="analysis" className="mt-6">
                <Card className="bg-white dark:bg-slate-900 border-slate-200/80 dark:border-slate-800 shadow-sm">
                  <CardHeader>
                    <CardTitle className="text-slate-800 dark:text-slate-100">Portfolio Analysis</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-slate-600 dark:text-slate-400 text-center py-12">
                      Advanced portfolio analysis coming soon...
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        ) : (
          <Card className="bg-white dark:bg-slate-900 border-slate-200/80 dark:border-slate-800 shadow-sm">
            <CardContent className="text-center py-12">
              <BarChart3 className="w-16 h-16 text-slate-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-100 mb-2">No Portfolios Yet</h3>
              <p className="text-slate-600 dark:text-slate-400 mb-6">Create your first portfolio to start tracking your investments</p>
              <Button 
                onClick={() => setShowAddDialog(true)}
                className="bg-gradient-to-r from-blue-600 to-emerald-500 hover:from-blue-700 hover:to-emerald-600 text-white"
              >
                <Plus className="w-4 h-4 mr-2" />
                Create Portfolio
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Add Portfolio Dialog */}
        <AddPortfolioDialog 
          open={showAddDialog}
          onClose={() => setShowAddDialog(false)}
          onSubmit={handleCreatePortfolio}
        />
      </div>
    </div>
  );
}
