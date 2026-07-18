const db = require("../config/db");

// Create a new sale
const createSale = async (saleData) => {
  const { user_id, brand, earning, status } = saleData;

  if (!user_id || !brand || !earning) {
    throw new Error("Missing required fields");
  }

  // Check whether the user exists
  const [users] = await db.query("SELECT id FROM users WHERE id = ?", [
    user_id,
  ]);

  if (users.length === 0) {
    throw new Error("User not found");
  }

  // Insert sale
  const [result] = await db.query(
    `INSERT INTO sales (user_id, brand, earning, status)
     VALUES (?, ?, ?, ?)`,
    [user_id, brand, earning, status || "pending"],
  );

  return {
    saleId: result.insertId,
  };
};

// Approve a sale
const approveSale = async (saleId) => {
  const connection = await db.getConnection();

  try {
    await connection.beginTransaction();

    // Find the sale
    const [sales] = await connection.query("SELECT * FROM sales WHERE id = ?", [
      saleId,
    ]);

    if (sales.length === 0) {
      throw new Error("Sale not found");
    }

    const sale = sales[0];

    if (sale.status !== "pending") {
      throw new Error("Sale already processed");
    }

    // Update sale status
    await connection.query("UPDATE sales SET status='approved' WHERE id=?", [
      saleId,
    ]);

    // Remaining payout
    const remainingPayout = sale.earning - sale.advance_amount;

    // Update user balance
    await connection.query(
      `UPDATE users
       SET withdrawable_balance = withdrawable_balance + ?
       WHERE id=?`,
      [remainingPayout, sale.user_id],
    );

    await connection.commit();

    return {
      message: "Sale approved successfully",
    };
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }
};

// Reject a sale
const rejectSale = async (saleId) => {
  const connection = await db.getConnection();

  try {
    await connection.beginTransaction();

    // Find the sale
    const [sales] = await connection.query("SELECT * FROM sales WHERE id = ?", [
      saleId,
    ]);

    if (sales.length === 0) {
      throw new Error("Sale not found");
    }

    const sale = sales[0];

    if (sale.status !== "pending") {
      throw new Error("Sale already processed");
    }

    // Update sale status
    await connection.query(
      "UPDATE sales SET status = 'rejected' WHERE id = ?",
      [saleId],
    );

    // Deduct advance amount (if any)
    await connection.query(
      `UPDATE users
       SET withdrawable_balance = withdrawable_balance - ?
       WHERE id = ?`,
      [sale.advance_amount, sale.user_id],
    );

    await connection.commit();

    return {
      message: "Sale rejected successfully",
    };
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }
};

// Get all sales
const getAllSales = async () => {
  const [sales] = await db.query(`
    SELECT
      s.id,
      u.username,
      s.brand,
      s.earning,
      s.status,
      s.advance_paid,
      s.advance_amount,
      s.created_at
    FROM sales s
    JOIN users u ON s.user_id = u.id
    ORDER BY s.id ASC
  `);

  return sales;
};

// Process advance payout
const processAdvancePayout = async () => {
  const connection = await db.getConnection();

  try {
    await connection.beginTransaction();

    // Find eligible sales
    const [sales] = await connection.query(`
      SELECT *
      FROM sales
      WHERE status = 'pending'
        AND advance_paid = false
    `);

    let processed = 0;

    for (const sale of sales) {
      const advance = sale.earning * 0.1;

      // Update user's balance
      await connection.query(
        `UPDATE users
         SET withdrawable_balance = withdrawable_balance + ?
         WHERE id = ?`,
        [advance, sale.user_id],
      );

      // Mark advance as paid
      await connection.query(
        `UPDATE sales
         SET advance_paid = true,
             advance_amount = ?
         WHERE id = ?`,
        [advance, sale.id],
      );

      processed++;
    }

    await connection.commit();

    return {
      processedSales: processed,
    };
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }
};

module.exports = {
  createSale,
  approveSale,
  rejectSale,
  getAllSales,
  processAdvancePayout,
};
