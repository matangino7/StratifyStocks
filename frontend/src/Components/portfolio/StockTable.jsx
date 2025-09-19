import React from 'react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ArrowUpRight, ArrowDownRight } from "lucide-react";
import { Card } from "@/components/ui/card";

export default function StockTable({ stocks }) {
  return (
    <Card className="bg-white dark:bg-slate-900 border-slate-200/80 dark:border-slate-800 shadow-sm">
      <Table>
        <TableHeader>
          <TableRow className="border-b border-slate-200 dark:border-slate-800 hover:bg-transparent">
            <TableHead className="text-slate-600 dark:text-slate-400">Symbol</TableHead>
            <TableHead className="text-slate-600 dark:text-slate-400">Price</TableHead>
            <TableHead className="text-slate-600 dark:text-slate-400">Day's Change</TableHead>
            <TableHead className="text-slate-600 dark:text-slate-400">Shares</TableHead>
            <TableHead className="text-slate-600 dark:text-slate-400 text-right">Market Value</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {stocks.map((stock) => (
            <TableRow key={stock.symbol} className="border-b border-slate-200/60 dark:border-slate-800/60 hover:bg-slate-50/50 dark:hover:bg-slate-800/50">
              <TableCell>
                <div className="font-semibold text-slate-800 dark:text-slate-100">{stock.symbol}</div>
                <div className="text-xs text-slate-500 dark:text-slate-400">{stock.name}</div>
              </TableCell>
              <TableCell className="font-medium text-slate-800 dark:text-slate-200">${stock.price.toFixed(2)}</TableCell>
              <TableCell>
                <div className={`flex items-center gap-1 text-sm font-medium ${stock.change >= 0 ? 'text-emerald-600 dark:text-emerald-500' : 'text-red-600 dark:text-red-500'}`}>
                  {stock.change >= 0 ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                  {stock.changePercent.toFixed(2)}%
                </div>
              </TableCell>
              <TableCell className="text-slate-800 dark:text-slate-200">{stock.shares}</TableCell>
              <TableCell className="text-right font-semibold text-slate-800 dark:text-slate-100">${stock.value.toLocaleString()}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Card>
  );
}