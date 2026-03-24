const Product = require('../models/Product');
const { calculateRiskForProduct } = require('../services/riskService');

const addItemController = async (req, res) => {
  try {
    const {
      productName,
      SKU,
      batchNumber,
      manufacturingDate,
      expiryDate,
      quantity,
      arrivalDate
    } = req.body;

    if (
      !productName ||
      !SKU ||
      !batchNumber ||
      !manufacturingDate ||
      !expiryDate ||
      !quantity ||
      !arrivalDate
    ) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    const storeId = req.user.storeId;

    const baseProduct = {
      productName,
      SKU,
      batchNumber,
      manufacturingDate: new Date(manufacturingDate),
      expiryDate: new Date(expiryDate),
      quantity,
      arrivalDate: new Date(arrivalDate),
      storeId
    };

    const risk = calculateRiskForProduct(baseProduct);
    const product = await Product.create({
      ...baseProduct,
      riskScore: risk.riskScore,
      status: risk.status
    });

    res.status(201).json(product);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

const getItemsController = async (req, res) => {
  try {
    const storeId = req.user.storeId;
    const products = await Product.find({ storeId }).sort({ expiryDate: 1 });
    res.json(products);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

const getNearExpiryController = async (req, res) => {
  try {
    const storeId = req.user.storeId;
    const thresholdDays = parseInt(req.query.thresholdDays || '7', 10);
    const now = new Date();
    const thresholdDate = new Date(now.getTime() + thresholdDays * 24 * 60 * 60 * 1000);

    const products = await Product.find({
      storeId,
      expiryDate: { $gte: now, $lte: thresholdDate }
    }).sort({ expiryDate: 1 });

    const alerts = products.map((p) => {
      const daysRemaining = Math.ceil((p.expiryDate - now) / (1000 * 60 * 60 * 24));
      return {
        id: p._id,
        productName: p.productName,
        SKU: p.SKU,
        batchNumber: p.batchNumber,
        expiryDate: p.expiryDate,
        daysRemaining,
        riskLevel: p.riskScore?.level || 'Low',
        message: `${p.productName} Batch ${p.batchNumber} will expire in ${daysRemaining} day(s). Recommended action: Discount or Transfer.`
      };
    });

    res.json({ alerts });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

const deleteItemController = async (req, res) => {
  try {
    const storeId = req.user.storeId;
    const { id } = req.params;
    const deleted = await Product.findOneAndDelete({ _id: id, storeId });
    if (!deleted) {
      return res.status(404).json({ message: 'Item not found' });
    }
    res.json({ message: 'Item deleted' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  addItemController,
  getItemsController,
  getNearExpiryController,
  deleteItemController
};

