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

export default function AddPortfolioDialog({ open, onClose, onSubmit }) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [riskLevel, setRiskLevel] = useState('');
  const [initialInvestment, setInitialInvestment] = useState('');

  const handleSubmit = () => {
    onSubmit({
      name,
      description,
      risk_level: riskLevel,
      initial_investment: parseFloat(initialInvestment),
      total_value: parseFloat(initialInvestment),
      return_percentage: 0,
      holdings: [],
    });
    // Reset form
    setName('');
    setDescription('');
    setRiskLevel('');
    setInitialInvestment('');
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700">
        <DialogHeader>
          <DialogTitle className="text-slate-800 dark:text-slate-100">Create New Portfolio</DialogTitle>
          <DialogDescription className="text-slate-600 dark:text-slate-400">
            Add a new portfolio to track your investments.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="name" className="text-slate-700 dark:text-slate-300">Portfolio Name</Label>
            <Input id="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g., Long-Term Growth" className="dark:bg-slate-800 dark:border-slate-600" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="description" className="text-slate-700 dark:text-slate-300">Description</Label>
            <Textarea id="description" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="e.g., A mix of tech and index funds" className="dark:bg-slate-800 dark:border-slate-600" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="initial-investment" className="text-slate-700 dark:text-slate-300">Initial Investment</Label>
              <Input id="initial-investment" type="number" value={initialInvestment} onChange={(e) => setInitialInvestment(e.target.value)} placeholder="$10,000" className="dark:bg-slate-800 dark:border-slate-600" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="risk-level" className="text-slate-700 dark:text-slate-300">Risk Level</Label>
              <Select onValueChange={setRiskLevel}>
                <SelectTrigger className="dark:bg-slate-800 dark:border-slate-600">
                  <SelectValue placeholder="Select risk" />
                </SelectTrigger>
                <SelectContent className="dark:bg-slate-800 dark:border-slate-600">
                  <SelectItem value="Conservative">Conservative</SelectItem>
                  <SelectItem value="Moderate">Moderate</SelectItem>
                  <SelectItem value="Aggressive">Aggressive</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={onClose} className="dark:border-slate-600 dark:text-slate-300 dark:hover:bg-slate-800">Cancel</Button>
          <Button onClick={handleSubmit} className="bg-gradient-to-r from-blue-600 to-emerald-500 text-white">Create Portfolio</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}