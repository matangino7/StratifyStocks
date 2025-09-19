// src/Entities/queries.js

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
  },
  {
    question: "Analyze my current portfolio's risk exposure.",
    response: "Your portfolio has a moderate risk with heavy exposure to tech stocks...",
    query_type: "risk_assessment",
    visualization_data: {
      chart_type: "pie",
      data: [
        { sector: "Tech", value: 60 },
        { sector: "Energy", value: 20 },
        { sector: "Healthcare", value: 20 }
      ],
      metrics: {
        volatility: 0.18,
        beta: 1.2
      }
    },
    tags: ["portfolio", "risk"],
    is_favorite: true
  }
];
