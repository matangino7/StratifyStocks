// src/Entities/all.js

// Portfolio entity
export const Portfolio = [
  {
    name: "Tech Growth Portfolio",
    description: "Focused on high growth tech stocks",
    total_value: 50000,
    initial_investment: 10000,
    return_percentage: 400,
    risk_level: "Aggressive",
    holdings: [
      { symbol: "AAPL", name: "Apple", shares: 50, price: 150, value: 7500, change: 5, change_percent: 0.03 },
      { symbol: "TSLA", name: "Tesla", shares: 20, price: 700, value: 14000, change: 20, change_percent: 0.05 },
    ],
    is_active: true,
  }
];

// Query entity
export const Query = [
  {
    question: "What if I invested $1000 in AAPL every positive earnings report since 2010?",
    response: "Based on historical data, your portfolio would have grown to approximately $45,000...",
    query_type: "backtesting",
    visualization_data: {
      chart_type: "line",
      data: [
        { date: "2010-01-01", value: 1000 },
        { date: "2011-01-01", value: 1500 },
        { date: "2012-01-01", value: 2300 }
      ],
      metrics: {
        total_return: 45,
        annualized_return: 12.5
      }
    },
    tags: ["AAPL", "backtesting", "earnings"],
    is_favorite: false
  }
];

// Strategy entity
export const Strategy = [
  {
    name: "Monthly DCA Apple",
    description: "Invest $500 every month in Apple stock",
    strategy_type: "DCA",
    parameters: {
      stocks: ["AAPL"],
      allocation: { AAPL: 100 },
      frequency: "monthly",
      amount: 500,
      start_date: "2022-01-01",
      end_date: "2025-12-31"
    },
    backtesting_results: {
      total_return: 35,
      annual_return: 10,
      volatility: 0.2,
      sharpe_ratio: 1.1,
      max_drawdown: 0.15
    },
    status: "active"
  }
];
