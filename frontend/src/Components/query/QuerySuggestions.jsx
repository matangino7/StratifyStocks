import React from 'react';
import { Button } from "@/components/ui/button";
import { TrendingUp, Target, BarChart3, DollarSign } from "lucide-react";

const suggestions = [
  {
    text: "What would happen if I invested $500 monthly in Apple and Google for 5 years?",
    icon: DollarSign,
    category: "Dollar Cost Averaging"
  },
  {
    text: "Compare the risk of tech stocks vs utilities in my portfolio",
    icon: BarChart3,
    category: "Risk Analysis"
  },
  {
    text: "Show me the best performing dividend stocks since 2020",
    icon: TrendingUp,
    category: "Stock Research"
  },
  {
    text: "Create a strategy for investing in ESG funds with $1000 monthly",
    icon: Target,
    category: "Strategy Building"
  }
];

export default function QuerySuggestions({ onSuggestionClick }) {
  return (
    <div>
      <h4 className="text-sm font-semibold text-slate-600 dark:text-slate-400 mb-3">Suggested Questions</h4>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
        {suggestions.map((suggestion, index) => (
          <Button
            key={index}
            variant="outline"
            className="h-auto p-4 text-left justify-start border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/50 hover:border-blue-300 dark:hover:border-blue-700 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all w-full"
            onClick={() => onSuggestionClick(suggestion.text)}
          >
            <div className="flex items-start gap-3 w-full">
              <div className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-700 flex items-center justify-center flex-shrink-0">
                <suggestion.icon className="w-4 h-4 text-slate-600 dark:text-slate-300" />
              </div>
              <div className="flex-1 min-w-0 overflow-hidden">
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-1 truncate">{suggestion.category}</p>
                <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed break-words hyphens-auto">{suggestion.text}</p>
              </div>
            </div>
          </Button>
        ))}
      </div>
    </div>
  );
}
