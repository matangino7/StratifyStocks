import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MessageSquare, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";

export default function RecentQueries({ queries, isLoading }) {
  const mockQueries = [
    {
      id: 1,
      question: "What's the best strategy for dollar-cost averaging into tech stocks?",
      query_type: "strategy",
      created_date: new Date(Date.now() - 2 * 60 * 60 * 1000)
    },
    {
      id: 2,
      question: "Compare Tesla vs Apple stock performance over the last 2 years",
      query_type: "backtesting",
      created_date: new Date(Date.now() - 5 * 60 * 60 * 1000)
    },
    {
      id: 3,
      question: "What's the risk level of my current portfolio allocation?",
      query_type: "risk_assessment",
      created_date: new Date(Date.now() - 24 * 60 * 60 * 1000)
    }
  ];

  const displayQueries = queries.length > 0 ? queries : mockQueries;

  const getQueryTypeColor = (type) => {
    const colors = {
      strategy: "bg-blue-100 text-blue-700 border-blue-200 dark:bg-blue-500/10 dark:text-blue-400 dark:border-blue-500/20",
      backtesting: "bg-emerald-100 text-emerald-700 border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-500/20",
      portfolio_analysis: "bg-purple-100 text-purple-700 border-purple-200 dark:bg-purple-500/10 dark:text-purple-400 dark:border-purple-500/20",
      risk_assessment: "bg-orange-100 text-orange-700 border-orange-200 dark:bg-orange-500/10 dark:text-orange-400 dark:border-orange-500/20",
      market_data: "bg-slate-100 text-slate-700 border-slate-200 dark:bg-slate-500/10 dark:text-slate-400 dark:border-slate-500/20"
    };
    return colors[type] || colors.market_data;
  };

  const formatTimeAgo = (date) => {
    const now = new Date();
    const diff = now - new Date(date);
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(hours / 24);
    
    if (days > 0) return `${days}d ago`;
    if (hours > 0) return `${hours}h ago`;
    return 'Just now';
  };

  return (
    <Card className="bg-white dark:bg-slate-900 border-slate-200/80 dark:border-slate-800 shadow-sm">
      <CardHeader>
        <CardTitle className="flex items-center justify-between text-slate-800 dark:text-slate-100">
          <div className="flex items-center gap-2">
            <MessageSquare className="w-5 h-5" />
            Recent AI Queries
          </div>
          <Link 
            to={createPageUrl("Query")} 
            className="text-sm text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 flex items-center gap-1"
          >
            View all <ArrowRight className="w-3 h-3" />
          </Link>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {isLoading ? (
            Array(3).fill(0).map((_, i) => (
              <div key={i} className="animate-pulse">
                <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-3/4 mb-2"></div>
                <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-1/2"></div>
              </div>
            ))
          ) : (
            displayQueries.slice(0, 3).map((query) => (
              <div key={query.id} className="p-3 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors border border-slate-200 dark:border-slate-800">
                <p className="text-sm font-medium text-slate-800 dark:text-slate-100 mb-2 line-clamp-2">
                  {query.question}
                </p>
                <div className="flex items-center justify-between">
                  <Badge 
                    variant="secondary"
                    className={`text-xs ${getQueryTypeColor(query.query_type)}`}
                  >
                    {query.query_type.replace('_', ' ')}
                  </Badge>
                  <span className="text-xs text-slate-500 dark:text-slate-400">
                    {formatTimeAgo(query.created_date)}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>
        
        <Link to={createPageUrl("Query")} className="block mt-4">
          <div className="text-center py-3 px-4 rounded-lg border-2 border-dashed border-slate-200 dark:border-slate-700 hover:border-blue-300 dark:hover:border-blue-600 hover:bg-blue-50/30 dark:hover:bg-blue-500/10 transition-all">
            <p className="text-sm font-medium text-slate-600 dark:text-slate-300">Ask AI Assistant</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">Get investment insights and analysis</p>
          </div>
        </Link>
      </CardContent>
    </Card>
  );
}