import React, { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

export default function CreateStrategyDialog({ open, onClose, onSubmit }) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [strategyType, setStrategyType] = useState('');

  const handleSubmit = () => {
    onSubmit({
      name,
      description,
      strategy_type: strategyType,
      parameters: {},
      backtesting_results: { total_return: 0, annual_return: 0, volatility: 0, sharpe_ratio: 0, max_drawdown: 0 },
      status: 'draft',
    });
    // Reset form
    setName('');
    setDescription('');
    setStrategyType('');
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700">
        <DialogHeader>
          <DialogTitle className="text-slate-800 dark:text-slate-100">Create New Strategy</DialogTitle>
          <DialogDescription className="text-slate-600 dark:text-slate-400">
            Build a new investment strategy to backtest and analyze.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="name" className="text-slate-700 dark:text-slate-300">Strategy Name</Label>
            <Input id="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g., Aggressive Tech Growth" className="dark:bg-slate-800 dark:border-slate-600" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="description" className="text-slate-700 dark:text-slate-300">Description</Label>
            <Textarea id="description" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="e.g., Focus on high-growth tech with DCA" className="dark:bg-slate-800 dark:border-slate-600" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="strategy-type" className="text-slate-700 dark:text-slate-300">Strategy Type</Label>
            <Select onValueChange={setStrategyType}>
              <SelectTrigger className="dark:bg-slate-800 dark:border-slate-600">
                <SelectValue placeholder="Select type" />
              </SelectTrigger>
              <SelectContent className="dark:bg-slate-800 dark:border-slate-600">
                <SelectItem value="DCA">Dollar-Cost Averaging</SelectItem>
                <SelectItem value="Value Investing">Value Investing</SelectItem>
                <SelectItem value="Growth">Growth</SelectItem>
                <SelectItem value="Dividend">Dividend</SelectItem>
                <SelectItem value="Index">Index Following</SelectItem>
                <SelectItem value="Custom">Custom</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={onClose} className="dark:border-slate-600 dark:text-slate-300 dark:hover:bg-slate-800">Cancel</Button>
          <Button onClick={handleSubmit} className="bg-gradient-to-r from-blue-600 to-emerald-500 text-white">Create Strategy</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}