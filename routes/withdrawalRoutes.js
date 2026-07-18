const express = require("express");
const router = express.Router();

const withdrawalController = require("../controllers/withdrawalController");

// Create Withdrawal
router.post("/", withdrawalController.createWithdrawal);

// Failed Withdrawal Recovery
router.post("/:id/fail", withdrawalController.failWithdrawal);

module.exports = router;
