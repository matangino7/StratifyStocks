
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingUp } from "lucide-react";

export default function PortfolioCard({ portfolio, isSelected, onClick }) {
  const riskColors = {
    Conservative: "bg-blue-100 text-blue-800 dark:bg-blue-500/10 dark:text-blue-400",
    Moderate: "bg-yellow-100 text-yellow-800 dark:bg-yellow-500/10 dark:text-yellow-400",
    Aggressive: "bg-red-100 text-red-800 dark:bg-red-500/10 dark:text-red-400",
  };

  return (
    <Card 
      className={`cursor-pointer transition-all duration-200 shadow-sm ${
        isSelected 
          ? 'bg-white dark:bg-slate-800 border-blue-500 dark:border-blue-500 ring-2 ring-blue-500/50' 
          : 'bg-white dark:bg-slate-900 border-slate-200/80 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
      }`}
      onClick={onClick}
    >
      <CardHeader>
        <div className="flex justify-between items-start">
          <CardTitle className="text-lg font-bold text-slate-800 dark:text-slate-100">{portfolio.name}</CardTitle>
          <Badge className={`text-xs ${riskColors[portfolio.risk_level]}`}>{portfolio.risk_level}</Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold text-slate-800 dark:text-slate-100">
          ${portfolio.total_value.toLocaleString()}
        </div>
        <div className="flex items-center gap-1 text-sm mt-1">
          <TrendingUp className="w-4 h-4 text-emerald-500" />
          <span className="text-emerald-600 dark:text-emerald-500 font-medium">
            +{portfolio.return_percentage.toFixed(2)}%
          </span>
          <span className="text-slate-500 dark:text-slate-400">all time</span>
        </div>
      </CardContent>
    </Card>
  );
}
