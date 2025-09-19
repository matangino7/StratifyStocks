
import React, { useState, useRef, useEffect } from "react";
import { Query } from "@/Entities/Query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { 
  Send, 
  Sparkles, 
  TrendingUp, 
  BarChart3, 
  Target,
  MessageSquare,
  Loader2,
  BookOpen,
  Star,
  Copy,
  Share
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, AreaChart, Area } from "recharts";

import ChatMessage from "../Components/query/ChatMessage";
import QuerySuggestions from "../Components/query/QuerySuggestions";

export default function QueryPage() {
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: "assistant",
      content: "👋 Hi! I'm your AI investment analyst. Ask me anything about stock strategies, portfolio analysis, or market insights. For example:\n\n• \"What would happen if I invested $500 monthly in Apple and Google for 5 years?\"\n• \"Compare the risk of tech stocks vs utilities in my portfolio\"\n• \"Show me the best performing dividend stocks since 2020\"",
      timestamp: new Date()
    }
  ]);
  const [currentMessage, setCurrentMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async () => {
    if (!currentMessage.trim() || isLoading) return;

    const userMessage = {
      id: Date.now(),
      type: "user",
      content: currentMessage,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setCurrentMessage("");
    setIsLoading(true);

    try {
      // Generate AI response with investment context
    //   const response = await InvokeLLM({
    //     prompt: `You are an expert investment analyst AI assistant for StratifyStocks platform. The user asked: "${currentMessage}"
        
    //     Please provide a comprehensive, actionable response that:
    //     1. Directly addresses their investment question
    //     2. Includes specific data, percentages, or projections when possible
    //     3. Explains the reasoning behind recommendations
    //     4. Mentions relevant risks or considerations
    //     5. Uses a professional but friendly tone
    //     6. Suggests follow-up questions or related analyses
        
    //     If the question involves portfolio analysis, backtesting, or strategy comparison, provide specific metrics and insights.
    //     Keep responses detailed but digestible, around 200-400 words.`,
    //     add_context_from_internet: true
    //   });

      // Determine query type based on content
      let queryType = "market_data";
      if (currentMessage.toLowerCase().includes("portfolio") || currentMessage.toLowerCase().includes("allocation")) {
        queryType = "portfolio_analysis";
      } else if (currentMessage.toLowerCase().includes("backtest") || currentMessage.toLowerCase().includes("historical")) {
        queryType = "backtesting";
      } else if (currentMessage.toLowerCase().includes("strategy")) {
        queryType = "strategy";
      } else if (currentMessage.toLowerCase().includes("risk")) {
        queryType = "risk_assessment";
      }

      // Save to database
      await Query.create({
        question: currentMessage,
        response: response,
        query_type: queryType,
        tags: extractTags(currentMessage)
      });

      const assistantMessage = {
        id: Date.now() + 1,
        type: "assistant",
        content: response,
        timestamp: new Date(),
        queryType,
        showChart: queryType === "portfolio_analysis" || queryType === "backtesting"
      };

      setMessages(prev => [...prev, assistantMessage]);
      
    } catch (error) {
      console.error("Error getting AI response:", error);
      const errorMessage = {
        id: Date.now() + 1,
        type: "assistant",
        content: "I apologize, but I'm having trouble processing your request right now. Please try again or rephrase your question.",
        timestamp: new Date(),
        isError: true
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const extractTags = (message) => {
    const tags = [];
    const lowerMessage = message.toLowerCase();
    
    if (lowerMessage.includes("apple") || lowerMessage.includes("aapl")) tags.push("AAPL");
    if (lowerMessage.includes("google") || lowerMessage.includes("googl")) tags.push("GOOGL");
    if (lowerMessage.includes("tesla") || lowerMessage.includes("tsla")) tags.push("TSLA");
    if (lowerMessage.includes("microsoft") || lowerMessage.includes("msft")) tags.push("MSFT");
    if (lowerMessage.includes("portfolio")) tags.push("portfolio");
    if (lowerMessage.includes("risk")) tags.push("risk");
    if (lowerMessage.includes("dividend")) tags.push("dividend");
    if (lowerMessage.includes("growth")) tags.push("growth");
    
    return tags.slice(0, 5); // Limit to 5 tags
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleSuggestionClick = (suggestion) => {
    setCurrentMessage(suggestion);
    inputRef.current?.focus();
  };

  return (
    <div className="h-screen flex flex-col bg-background">
      <div className="flex-1 max-w-4xl mx-auto w-full flex flex-col p-4 lg:p-6">
        
        {/* Header */}
        <div className="text-center mb-6">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Sparkles className="w-6 h-6 text-blue-500" />
            <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100">AI Investment Assistant</h1>
          </div>
          <p className="text-slate-600 dark:text-slate-400">
            Ask questions about investment strategies, portfolio analysis, and market insights
          </p>
        </div>

        {/* Chat Container */}
        <Card className="flex-1 bg-white dark:bg-slate-900 border-slate-200/80 dark:border-slate-800 shadow-sm flex flex-col">
          <CardContent className="flex-1 p-0 flex flex-col">
            
            {/* Messages */}
            <ScrollArea className="flex-1 p-4 lg:p-6">
              <AnimatePresence>
                {messages.map((message) => (
                  <ChatMessage 
                    key={message.id} 
                    message={message}
                    showChart={message.showChart}
                  />
                ))}
              </AnimatePresence>
              
              {isLoading && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex justify-start mb-4"
                >
                  <div className="bg-slate-100 dark:bg-slate-800 rounded-2xl rounded-bl-sm p-4 max-w-xs lg:max-w-md">
                    <div className="flex items-center gap-2">
                      <Loader2 className="w-4 h-4 animate-spin text-blue-500" />
                      <span className="text-slate-600 dark:text-slate-300">Analyzing your query...</span>
                    </div>
                  </div>
                </motion.div>
              )}
              
              <div ref={messagesEndRef} />
            </ScrollArea>

            {/* Suggestions */}
            {messages.length <= 1 && (
              <div className="border-t border-slate-200 dark:border-slate-800 p-4 lg:p-6">
                <QuerySuggestions onSuggestionClick={handleSuggestionClick} />
              </div>
            )}

            {/* Input */}
            <div className="border-t border-slate-200 dark:border-slate-800 p-4 lg:p-6">
              <div className="flex gap-3">
                <div className="flex-1 relative">
                  <Input
                    ref={inputRef}
                    value={currentMessage}
                    onChange={(e) => setCurrentMessage(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Ask about investment strategies, portfolio analysis, or market trends..."
                    className="pr-12 py-3 text-base bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700 focus:border-blue-500 focus:ring-blue-500/20"
                    disabled={isLoading}
                  />
                  <div className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 dark:text-slate-500">
                    Press Enter
                  </div>
                </div>
                <Button 
                  onClick={handleSendMessage}
                  disabled={!currentMessage.trim() || isLoading}
                  className="bg-gradient-to-r from-blue-600 to-emerald-500 hover:from-blue-700 hover:to-emerald-600 shadow-lg px-6 text-white"
                >
                  {isLoading ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Send className="w-4 h-4" />
                  )}
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
