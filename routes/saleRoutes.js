const express = require("express");
const router = express.Router();

const saleController = require("../controllers/saleController");

// Create Sale
router.post("/", saleController.createSale);

// Get All Sales
router.get("/", saleController.getAllSales);

// Process Advance Payout
router.post("/advance", saleController.processAdvancePayout);

// Approve Sale
router.post("/:id/approve", saleController.approveSale);

// Reject Sale
router.post("/:id/reject", saleController.rejectSale);

module.exports = router;
