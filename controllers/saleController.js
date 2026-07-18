const saleService = require("../services/saleService");

// Create a new sale
const createSale = async (req, res) => {
  try {
    const result = await saleService.createSale(req.body);

    res.status(201).json({
      success: true,
      message: "Sale created successfully",
      data: result,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// Approve a sale
const approveSale = async (req, res) => {
  try {
    const saleId = req.params.id;

    const result = await saleService.approveSale(saleId);

    res.status(200).json({
      success: true,
      message: result.message,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// Reject a sale
const rejectSale = async (req, res) => {
  try {
    const saleId = req.params.id;

    const result = await saleService.rejectSale(saleId);

    res.status(200).json({
      success: true,
      message: result.message,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// Get all sales
const getAllSales = async (req, res) => {
  try {
    const sales = await saleService.getAllSales();

    res.status(200).json({
      success: true,
      data: sales,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Process advance payout
const processAdvancePayout = async (req, res) => {
  try {
    const result = await saleService.processAdvancePayout();

    res.status(200).json({
      success: true,
      message: "Advance payout processed successfully",
      data: result,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  createSale,
  approveSale,
  rejectSale,
  getAllSales,
  processAdvancePayout,
};
