import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, Activity, Play, Pause, FileText } from "lucide-react";

export default function StrategyCard({ strategy, onClick }) {
  const statusColors = {
    active: "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400 border-emerald-200 dark:border-emerald-500/20",
    draft: "bg-slate-100 text-slate-700 dark:bg-slate-700/20 dark:text-slate-400 border-slate-200 dark:border-slate-700/50",
    completed: "bg-blue-100 text-blue-700 dark:bg-blue-500/10 dark:text-blue-400 border-blue-200 dark:border-blue-500/20",
  };

  const statusIcons = {
    active: <Play className="w-3 h-3 mr-1.5" />,
    draft: <FileText className="w-3 h-3 mr-1.5" />,
    completed: <Pause className="w-3 h-3 mr-1.5" />,
  };

  return (
    <Card 
      className="bg-white dark:bg-slate-900 border-slate-200/80 dark:border-slate-800 shadow-sm hover:shadow-lg hover:border-blue-400 dark:hover:border-blue-600 transition-all duration-300 cursor-pointer"
      onClick={onClick}
    >
      <CardHeader>
        <div className="flex justify-between items-start">
          <CardTitle className="text-lg font-bold text-slate-800 dark:text-slate-100">{strategy.name}</CardTitle>
          <Badge variant="secondary" className={`text-xs flex items-center ${statusColors[strategy.status]}`}>
            {statusIcons[strategy.status]}
            {strategy.status}
          </Badge>
        </div>
        <p className="text-sm text-slate-500 dark:text-slate-400 pt-1 line-clamp-2">{strategy.description}</p>
      </CardHeader>
      <CardContent>
        <div className="flex justify-between items-center text-sm">
          <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-500">
            <TrendingUp className="w-4 h-4" />
            <span className="font-medium">Return: {strategy.backtesting_results.annual_return.toFixed(1)}%</span>
          </div>
          <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
            <Activity className="w-4 h-4" />
            <span className="font-medium">Sharpe: {strategy.backtesting_results.sharpe_ratio.toFixed(2)}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}