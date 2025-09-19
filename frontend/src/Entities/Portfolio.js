// src/Entities/all.js

export const Portfolio = [
  {
    name: "Tech Growth Fund",
    description: "Aggressive tech-focused portfolio",
    total_value: 42580,
    initial_investment: 38000,
    return_percentage: 12.5,
    risk_level: "Aggressive",
    holdings: [
      {
        symbol: "AAPL",
        name: "Apple Inc.",
        shares: 50,
        price: 180,
        value: 9000,
        change: 15,
        change_percent: 0.17
      },
      {
        symbol: "GOOGL",
        name: "Alphabet Inc.",
        shares: 10,
        price: 2800,
        value: 28000,
        change: -50,
        change_percent: -0.18
      }
    ],
    is_active: true
  },
  {
    name: "Balanced Fund",
    description: "Moderate risk diversified portfolio",
    total_value: 25000,
    initial_investment: 22000,
    return_percentage: 13.6,
    risk_level: "Moderate",
    holdings: [
      {
        symbol: "MSFT",
        name: "Microsoft Corp.",
        shares: 20,
        price: 300,
        value: 6000,
        change: 10,
        change_percent: 0.16
      },
      {
        symbol: "XOM",
        name: "Exxon Mobil Corp.",
        shares: 50,
        price: 80,
        value: 4000,
        change: 5,
        change_percent: 0.13
      }
    ],
    is_active: true
  }
];
