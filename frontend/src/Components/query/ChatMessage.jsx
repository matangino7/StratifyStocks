import React from 'react';
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { User, Sparkles, Copy, Share, Star } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from "recharts";

const mockChartData = [
  { date: '2020', value: 10000 },
  { date: '2021', value: 12500 },
  { date: '2022', value: 11800 },
  { date: '2023', value: 15200 },
  { date: '2024', value: 18600 }
];

export default function ChatMessage({ message, showChart = false }) {
  const isUser = message.type === 'user';
  const isError = message.isError;

  const formatTime = (timestamp) => {
    return new Date(timestamp).toLocaleTimeString([], { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`flex ${isUser ? 'justify-end' : 'justify-start'} mb-6`}
    >
      <div className={`max-w-3xl ${isUser ? 'ml-12' : 'mr-12'}`}>
        <div className="flex items-start gap-3">
          {!isUser && (
            <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-500 to-emerald-500 flex items-center justify-center flex-shrink-0 mt-1">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
          )}
          
          <div className="flex-1">
            <div className={`rounded-2xl p-4 ${
              isUser 
                ? 'bg-blue-600 text-white rounded-br-sm' 
                : isError
                ? 'bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800/50 text-red-800 dark:text-red-300 rounded-bl-sm'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 rounded-bl-sm'
            }`}>
              <div className="prose prose-sm dark:prose-invert max-w-none prose-p:my-2 prose-headings:my-3 break-words">
                {message.content}
              </div>
              
              {message.queryType && !isUser && (
                <div className="mt-3 flex items-center gap-2">
                  <Badge 
                    variant="secondary" 
                    className="text-xs bg-white/60 dark:bg-black/20 text-slate-600 dark:text-slate-300 border-0"
                  >
                    {message.queryType.replace(/_/g, ' ')}
                  </Badge>
                </div>
              )}
            </div>

            {/* Chart visualization */}
            {showChart && !isUser && !isError && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                transition={{ delay: 0.3 }}
                className="mt-4 p-4 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
              >
                <h4 className="text-sm font-semibold text-slate-800 dark:text-slate-200 mb-3">Strategy Visualization</h4>
                <div className="h-48">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={mockChartData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                      <XAxis dataKey="date" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                      <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                      <Line 
                        type="monotone" 
                        dataKey="value" 
                        stroke="#3B82F6" 
                        strokeWidth={2}
                        dot={{ fill: '#3B82F6', strokeWidth: 2, r: 4 }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </motion.div>
            )}

            {/* Message actions */}
            {!isUser && !isError && (
              <div className="flex items-center gap-1 mt-2">
                <Button variant="ghost" size="sm" className="h-8 px-2 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-700 dark:hover:text-slate-300">
                  <Copy className="w-3 h-3 mr-1.5" />
                  Copy
                </Button>
                <Button variant="ghost" size="sm" className="h-8 px-2 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-700 dark:hover:text-slate-300">
                  <Share className="w-3 h-3 mr-1.5" />
                  Share
                </Button>
                <Button variant="ghost" size="sm" className="h-8 px-2 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-700 dark:hover:text-slate-300">
                  <Star className="w-3 h-3 mr-1.5" />
                  Save
                </Button>
              </div>
            )}

            {/* Timestamp */}
            <div className={`text-xs text-slate-400 dark:text-slate-500 mt-2 ${isUser ? 'text-right' : 'text-left'}`}>
              {formatTime(message.timestamp)}
            </div>
          </div>

          {isUser && (
            <div className="w-8 h-8 rounded-full bg-slate-600 dark:bg-slate-500 flex items-center justify-center flex-shrink-0 mt-1">
              <User className="w-4 h-4 text-white" />
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}