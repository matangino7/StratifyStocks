import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, TrendingDown, ArrowUpRight, ArrowDownRight } from "lucide-react";

const marketData = [
  { symbol: 'SPY', name: 'S&P 500', price: 445.20, change: 2.8, changePercent: 0.63 },
  { symbol: 'QQQ', name: 'NASDAQ 100', price: 382.15, change: -1.2, changePercent: -0.31 },
  { symbol: 'DIA', name: 'Dow Jones', price: 348.90, change: 1.5, changePercent: 0.43 },
  { symbol: 'IWM', name: 'Russell 2000', price: 198.45, change: 0.8, changePercent: 0.40 },
];

export default function MarketOverview() {
  return (
    <Card className="bg-white dark:bg-slate-900 border-slate-200/80 dark:border-slate-800 shadow-sm mt-8">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-slate-800 dark:text-slate-100">
          <TrendingUp className="w-5 h-5" />
          Market Overview
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {marketData.map((market) => (
            <div 
              key={market.symbol} 
              className="p-4 rounded-lg bg-slate-50 dark:bg-slate-800/50 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors border border-slate-200 dark:border-slate-800"
            >
              <div className="flex items-center justify-between mb-2">
                <div>
                  <h4 className="font-semibold text-slate-800 dark:text-slate-100">{market.symbol}</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{market.name}</p>
                </div>
                {market.change >= 0 ? (
                  <ArrowUpRight className="w-4 h-4 text-emerald-500" />
                ) : (
                  <ArrowDownRight className="w-4 h-4 text-red-500" />
                )}
              </div>
              <div className="flex items-end justify-between">
                <div className="text-lg font-bold text-slate-800 dark:text-slate-100">
                  ${market.price}
                </div>
                <Badge 
                  variant="secondary"
                  className={`text-xs ${
                    market.change >= 0 
                      ? 'bg-emerald-100 text-emerald-700 border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-500/20' 
                      : 'bg-red-100 text-red-700 border-red-200 dark:bg-red-500/10 dark:text-red-400 dark:border-red-500/20'
                  }`}
                >
                  {market.change >= 0 ? '+' : ''}{market.changePercent.toFixed(2)}%
                </Badge>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
