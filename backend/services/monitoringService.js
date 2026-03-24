const Product = require('../models/Product');
const { calculateRiskForProduct } = require('./riskService');

const runRiskUpdateJob = async () => {
  const now = new Date();
  const products = await Product.find({});
  for (const product of products) {
    const risk = calculateRiskForProduct(product);
    product.riskScore = risk.riskScore;
    product.status = risk.status;
    await product.save();
  }
  console.log(`Risk update job completed at ${now.toISOString()} for ${products.length} items`);
};

module.exports = { runRiskUpdateJob };

