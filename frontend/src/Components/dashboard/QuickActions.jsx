import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Plus, Target, BarChart3, MessageSquare, Zap } from "lucide-react";

const quickActions = [
  {
    title: "Ask AI Assistant",
    description: "Get investment insights and analysis",
    icon: MessageSquare,
    url: createPageUrl("Query"),
    color: "from-blue-500 to-cyan-500"
  },
  {
    title: "Create Strategy",
    description: "Build and backtest investment strategies",
    icon: Target,
    url: createPageUrl("Strategies"),
    color: "from-emerald-500 to-teal-500"
  },
  {
    title: "Add Portfolio",
    description: "Track a new investment portfolio",
    icon: Plus,
    url: createPageUrl("Portfolio"),
    color: "from-purple-500 to-pink-500"
  }
];

export default function QuickActions() {
  return (
    <Card className="bg-white dark:bg-slate-900 border-slate-200/80 dark:border-slate-800 shadow-sm">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-slate-800 dark:text-slate-100">
          <Zap className="w-5 h-5" />
          Quick Actions
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {quickActions.map((action) => (
            <Link key={action.title} to={action.url}>
              <div className="group p-4 rounded-lg border border-slate-200 dark:border-slate-800 hover:shadow-md hover:border-slate-300 dark:hover:border-slate-700 transition-all duration-200 cursor-pointer">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-lg bg-gradient-to-r ${action.color} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                    <action.icon className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-slate-800 dark:text-slate-100 group-hover:text-slate-900 dark:group-hover:text-slate-50">
                      {action.title}
                    </h4>
                    <p className="text-sm text-slate-600 dark:text-slate-400">{action.description}</p>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
