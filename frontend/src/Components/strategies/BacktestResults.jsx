import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from "recharts";
import { TrendingUp, ArrowDown, Zap, BarChart3 } from "lucide-react";

const mockBacktestData = [
  { date: '2020', value: 10000 },
  { date: '2021', value: 13500 },
  { date: '2022', value: 12800 },
  { date: '2023', value: 16200 },
  { date: '2024', value: 18950 },
];

export default function BacktestResults({ strategy }) {
  if (!strategy) return null;

  const results = strategy.backtesting_results;

  return (
    <Card className="bg-white dark:bg-slate-900 border-slate-200/80 dark:border-slate-800 shadow-sm">
      <CardHeader>
        <CardTitle className="text-slate-800 dark:text-slate-100">Backtest Results: {strategy.name}</CardTitle>
        <p className="text-sm text-slate-500 dark:text-slate-400">Historical performance from {strategy.parameters.start_date} to {strategy.parameters.end_date}</p>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <div className="p-4 rounded-lg bg-slate-100 dark:bg-slate-800/80">
            <p className="text-sm text-slate-500 dark:text-slate-400 flex items-center gap-1"><TrendingUp className="w-3 h-3"/>Total Return</p>
            <p className="text-2xl font-bold text-emerald-600 dark:text-emerald-500">{results.total_return.toFixed(1)}%</p>
          </div>
          <div className="p-4 rounded-lg bg-slate-100 dark:bg-slate-800/80">
            <p className="text-sm text-slate-500 dark:text-slate-400 flex items-center gap-1"><BarChart3 className="w-3 h-3"/>Annual Return</p>
            <p className="text-2xl font-bold text-slate-800 dark:text-slate-100">{results.annual_return.toFixed(1)}%</p>
          </div>
          <div className="p-4 rounded-lg bg-slate-100 dark:bg-slate-800/80">
            <p className="text-sm text-slate-500 dark:text-slate-400 flex items-center gap-1"><Zap className="w-3 h-3"/>Sharpe Ratio</p>
            <p className="text-2xl font-bold text-slate-800 dark:text-slate-100">{results.sharpe_ratio.toFixed(2)}</p>
          </div>
          <div className="p-4 rounded-lg bg-slate-100 dark:bg-slate-800/80">
            <p className="text-sm text-slate-500 dark:text-slate-400 flex items-center gap-1"><ArrowDown className="w-3 h-3"/>Max Drawdown</p>
            <p className="text-2xl font-bold text-red-600 dark:text-red-500">{results.max_drawdown.toFixed(1)}%</p>
          </div>
        </div>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={mockBacktestData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="date" stroke="hsl(var(--muted-foreground))" fontSize={12} />
              <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} domain={['dataMin - 1000', 'dataMax + 1000']} />
              <Area 
                type="monotone" 
                dataKey="value" 
                stroke="#3B82F6" 
                strokeWidth={2}
                fill="url(#backtestAreaGradient)"
              />
              <defs>
                <linearGradient id="backtestAreaGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
                </linearGradient>
              </defs>
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}