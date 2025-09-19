
import React, { useState, useEffect } from "react";
import { Portfolio } from "@/Entities/Portfolio";
import { Query } from "@/Entities/Query";
import { Strategy } from "@/Entities/Strategy";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  Target, 
  MessageSquare,
  ArrowUpRight,
  ArrowDownRight,
  BarChart3,
  PieChart,
  Activity,
  Sparkles
} from "lucide-react";
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, ResponsiveContainer, PieChart as RechartsPieChart, Cell, Pie, Tooltip } from "recharts";

import MarketOverview from "../Components/dashboard/MarketOverview";
import PortfolioChart from "../Components/dashboard/PortfolioChart";
import RecentQueries from "../Components/dashboard/RecentQueries";
import QuickActions from "../Components/dashboard/QuickActions";

const mockPortfolioData = [
  { date: 'Jan', value: 35000 },
  { date: 'Feb', value: 37500 },
  { date: 'Mar', value: 39200 },
  { date: 'Apr', value: 41800 },
  { date: 'May', value: 40200 },
  { date: 'Jun', value: 42580 },
];

const mockHoldings = [
  { name: 'AAPL', value: 30, color: '#3B82F6' },
  { name: 'GOOGL', value: 25, color: '#10B981' },
  { name: 'MSFT', value: 20, color: '#F59E0B' },
  { name: 'TSLA', value: 15, color: '#EF4444' },
  { name: 'Others', value: 10, color: '#8B5CF6' },
];

// Custom tooltip for pie chart
const PieTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    return (
      <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg shadow-lg p-3">
        <div className="flex items-center gap-2 mb-1">
          <div 
            className="w-3 h-3 rounded-full" 
            style={{ backgroundColor: data.color }}
          />
          <span className="font-semibold text-slate-800 dark:text-slate-100">{data.name}</span>
        </div>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          Allocation: <span className="font-medium">{data.value}%</span>
        </p>
      </div>
    );
  }
  return null;
};

// Custom tooltip for line chart
const LineTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg shadow-lg p-3">
        <p className="text-sm font-medium text-slate-800 dark:text-slate-100 mb-1">{label}</p>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          Portfolio Value: <span className="font-medium">${payload[0].value.toLocaleString()}</span>
        </p>
      </div>
    );
  }
  return null;
};

export default function Dashboard() {
  const [portfolios, setPortfolios] = useState([]);
  const [queries, setQueries] = useState([]);
  const [strategies, setStrategies] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [portfolioData, queryData, strategyData] = await Promise.all([
        Portfolio.list('-updated_date', 5),
        Query.list('-created_date', 3),
        Strategy.list('-updated_date', 3)
      ]);
      
      setPortfolios(portfolioData);
      setQueries(queryData);
      setStrategies(strategyData);
    } catch (error) {
      console.error("Error loading dashboard data:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="p-6 lg:p-8 space-y-8 min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 mb-8">
          <div>
            <h1 className="text-3xl lg:text-4xl font-bold text-slate-900 dark:text-slate-50 mb-2">
              Welcome back, Matan
            </h1>
            <p className="text-slate-600 dark:text-slate-400">
              Your portfolio is up 12.5% this month. Here's your investment overview.
            </p>
          </div>
          <div className="flex gap-3">
            <Link to={createPageUrl("Query")}>
              <Button className="bg-gradient-to-r from-blue-600 to-emerald-500 hover:from-blue-700 hover:to-emerald-600 shadow-lg text-white">
                <Sparkles className="w-4 h-4 mr-2" />
                Ask AI
              </Button>
            </Link>
            <Link to={createPageUrl("Portfolio")}>
              <Button variant="outline" className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800">
                <BarChart3 className="w-4 h-4 mr-2" />
                View Portfolio
              </Button>
            </Link>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-white dark:bg-slate-900 border-slate-200/80 dark:border-slate-800 shadow-sm hover:shadow-lg transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-slate-600 dark:text-slate-400">Total Value</CardTitle>
              <DollarSign className="w-4 h-4 text-emerald-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-slate-800 dark:text-slate-100">$42,580</div>
              <div className="flex items-center gap-1 text-sm">
                <ArrowUpRight className="w-3 h-3 text-emerald-500" />
                <span className="text-emerald-600 font-medium">+12.5%</span>
                <span className="text-slate-500 dark:text-slate-400">from last month</span>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-slate-900 border-slate-200/80 dark:border-slate-800 shadow-sm hover:shadow-lg transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-slate-600 dark:text-slate-400">Monthly Return</CardTitle>
              <TrendingUp className="w-4 h-4 text-blue-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-slate-800 dark:text-slate-100">+8.2%</div>
              <div className="flex items-center gap-1 text-sm">
                <ArrowUpRight className="w-3 h-3 text-emerald-500" />
                <span className="text-emerald-600 font-medium">Outperforming</span>
                <span className="text-slate-500 dark:text-slate-400">S&P 500</span>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-slate-900 border-slate-200/80 dark:border-slate-800 shadow-sm hover:shadow-lg transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-slate-600 dark:text-slate-400">Active Strategies</CardTitle>
              <Target className="w-4 h-4 text-purple-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-slate-800 dark:text-slate-100">3</div>
              <div className="flex items-center gap-1 text-sm">
                <Badge variant="secondary" className="bg-emerald-100 text-emerald-800 dark:bg-emerald-500/10 dark:text-emerald-400 text-xs">
                  2 winning
                </Badge>
                <span className="text-slate-500 dark:text-slate-400">strategies</span>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-slate-900 border-slate-200/80 dark:border-slate-800 shadow-sm hover:shadow-lg transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-slate-600 dark:text-slate-400">Risk Score</CardTitle>
              <Activity className="w-4 h-4 text-orange-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-slate-800 dark:text-slate-100">6.5</div>
              <div className="flex items-center gap-1 text-sm">
                <Badge variant="secondary" className="bg-orange-100 text-orange-800 dark:bg-orange-500/10 dark:text-orange-400 text-xs">
                  Moderate
                </Badge>
                <span className="text-slate-500 dark:text-slate-400">risk level</span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Portfolio Performance Chart */}
          <div className="lg:col-span-2">
            <PortfolioChart data={mockPortfolioData} />
          </div>

          {/* Holdings Distribution */}
          <div>
            <Card className="bg-white dark:bg-slate-900 border-slate-200/80 dark:border-slate-800 shadow-sm h-full">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-slate-800 dark:text-slate-100">
                  <PieChart className="w-5 h-5" />
                  Portfolio Allocation
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <RechartsPieChart>
                      <Pie
                        data={mockHoldings}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={90}
                        dataKey="value"
                        stroke="none"
                        style={{ outline: 'none' }}
                      >
                        {mockHoldings.map((entry, index) => (
                          <Cell 
                            key={`cell-${index}`} 
                            fill={entry.color}
                            style={{ outline: 'none' }}
                          />
                        ))}
                      </Pie>
                      <Tooltip content={<PieTooltip />} />
                    </RechartsPieChart>
                  </ResponsiveContainer>
                </div>
                <div className="grid grid-cols-2 gap-3 mt-4">
                  {mockHoldings.map((holding, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <div 
                        className="w-3 h-3 rounded-full" 
                        style={{ backgroundColor: holding.color }}
                      />
                      <span className="text-sm font-medium text-slate-600 dark:text-slate-300">{holding.name}</span>
                      <span className="text-sm text-slate-500 dark:text-slate-400 ml-auto">{holding.value}%</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
          <RecentQueries queries={queries} isLoading={isLoading} />
          <QuickActions />
        </div>

        {/* Market Overview */}
        <MarketOverview />
      </div>
    </div>
  );
}
