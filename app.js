const express = require("express");
const cors = require("cors");
require("dotenv").config();

const db = require("./config/db");
const saleRoutes = require("./routes/saleRoutes");
const withdrawalRoutes = require("./routes/withdrawalRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/sales", saleRoutes);
app.use("/withdrawals", withdrawalRoutes);

app.get("/", (req, res) => {
  res.send("🚀 Faym Payout System API is running...");
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
