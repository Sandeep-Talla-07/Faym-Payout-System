const db = require("../config/db");

const createWithdrawal = async (withdrawalData) => {
  const { user_id, amount } = withdrawalData;

  // Validate input
  if (!user_id || !amount) {
    throw new Error("User ID and amount are required");
  }

  // Check if user exists
  const [users] = await db.query("SELECT * FROM users WHERE id = ?", [user_id]);

  if (users.length === 0) {
    throw new Error("User not found");
  }

  const user = users[0];

  // Check withdrawable balance
  if (user.withdrawable_balance < amount) {
    throw new Error("Insufficient withdrawable balance");
  }

  // Check last withdrawal (24-hour rule)
  const [withdrawals] = await db.query(
    `SELECT *
     FROM withdrawals
     WHERE user_id = ?
     ORDER BY requested_at DESC
     LIMIT 1`,
    [user_id],
  );

  if (withdrawals.length > 0) {
    const lastWithdrawal = new Date(withdrawals[0].requested_at);
    const now = new Date();

    const diffHours = (now - lastWithdrawal) / (1000 * 60 * 60);

    if (diffHours < 24) {
      throw new Error("You can withdraw only once every 24 hours");
    }
  }

  // Create withdrawal request
  const [result] = await db.query(
    `INSERT INTO withdrawals (user_id, amount, status)
     VALUES (?, ?, 'pending')`,
    [user_id, amount],
  );

  // Deduct user's balance
  await db.query(
    `UPDATE users
     SET withdrawable_balance = withdrawable_balance - ?
     WHERE id = ?`,
    [amount, user_id],
  );

  return {
    withdrawalId: result.insertId,
    message: "Withdrawal request created successfully",
  };
};

// Mark withdrawal as failed and refund the amount
const failWithdrawal = async (withdrawalId) => {
  // Find the withdrawal
  const [withdrawals] = await db.query(
    "SELECT * FROM withdrawals WHERE id = ?",
    [withdrawalId],
  );

  if (withdrawals.length === 0) {
    throw new Error("Withdrawal not found");
  }

  const withdrawal = withdrawals[0];

  // Allow only pending withdrawals to fail
  if (withdrawal.status !== "pending") {
    throw new Error("Withdrawal already processed");
  }

  // Update withdrawal status
  await db.query(
    `UPDATE withdrawals
     SET status = 'failed',
         processed_at = CURRENT_TIMESTAMP
     WHERE id = ?`,
    [withdrawalId],
  );

  // Refund amount to user's balance
  await db.query(
    `UPDATE users
     SET withdrawable_balance = withdrawable_balance + ?
     WHERE id = ?`,
    [withdrawal.amount, withdrawal.user_id],
  );

  return {
    message: "Withdrawal marked as failed and amount refunded",
  };
};

module.exports = {
  createWithdrawal,
  failWithdrawal,
};
