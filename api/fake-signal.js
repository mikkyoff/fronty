export default function handler(req, res) {
  const symbols = ["EURUSD_otc", "EURGBP_otc", "EURHUF_otc"];
  const actions = ["BUY", "SELL"];
  
  const randomSymbol = symbols[Math.floor(Math.random() * symbols.length)];
  const randomAction = actions[Math.floor(Math.random() * actions.length)];
  const randomPrice = (Math.random() * (1.1500 - 1.0500) + 1.0500).toFixed(5);

  res.status(200).json({
    status: "success",
    signal: {
      id: Math.random().toString(36).substring(7),
      timestamp: new Date().toISOString(),
      symbol: randomSymbol,
      action: randomAction,
      price: parseFloat(randomPrice),
      timeframe: "15s"
    }
  });
}
