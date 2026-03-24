// Simple rule-based risk scoring logic
// Inputs: days remaining until expiry, quantity, and a simulated sales velocity

const simulateSalesVelocity = (product) => {
  // For demo purposes, use a simple heuristic based on SKU hash
  const base = product.SKU
    .split('')
    .reduce((acc, c) => acc + c.charCodeAt(0), 0);
  // Between 1 and 20 units per day
  return (base % 20) + 1;
};

const computeRisk = (daysRemaining, quantity, salesVelocity) => {
  const projectedSold = salesVelocity * daysRemaining;
  const unsold = quantity - projectedSold;

  let level = 'Low';
  let score = 0.2;

  if (daysRemaining < 3 || unsold > quantity * 0.5) {
    level = 'High';
    score = 0.9;
  } else if (daysRemaining < 7 || unsold > quantity * 0.2) {
    level = 'Medium';
    score = 0.6;
  }

  return { level, score };
};

const calculateRiskForProduct = (product) => {
  const now = new Date();
  const expiryDate = new Date(product.expiryDate);
  const msPerDay = 1000 * 60 * 60 * 24;
  const daysRemaining = Math.ceil((expiryDate - now) / msPerDay);

  const quantity = product.quantity || 0;
  const salesVelocity = simulateSalesVelocity(product);
  const { level, score } = computeRisk(daysRemaining, quantity, salesVelocity);

  let status = 'OK';
  if (daysRemaining < 0) {
    status = 'Expired';
  } else if (daysRemaining <= 7 || level === 'High') {
    status = 'Near Expiry';
  }

  return {
    daysRemaining,
    salesVelocity,
    riskScore: { level, score },
    status
  };
};

module.exports = { calculateRiskForProduct };

