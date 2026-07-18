const withdrawalService = require("../services/withdrawalService");

// Create a withdrawal request
const createWithdrawal = async (req, res) => {
  try {
    const result = await withdrawalService.createWithdrawal(req.body);

    res.status(201).json({
      success: true,
      message: result.message,
      data: {
        withdrawalId: result.withdrawalId,
      },
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// Mark withdrawal as failed
const failWithdrawal = async (req, res) => {
  try {
    const withdrawalId = req.params.id;

    const result = await withdrawalService.failWithdrawal(withdrawalId);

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

module.exports = {
  createWithdrawal,
  failWithdrawal,
};
