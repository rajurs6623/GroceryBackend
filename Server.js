const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const router = require("./route");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

// Base API Route
app.use("/api/v1/products", router);

// FIX: MONGO_DB must be read from .env
const MONGO_DB = process.env.MONGO_DB;

mongoose
  .connect(MONGO_DB)
  .then(() => console.log("✅ MongoDB Connected Successfully"))
  .catch((err) => console.log("❌ MongoDB Connection Failed:", err));

app.listen(3009, () => {
  console.log("🚀 Server running on http://localhost:3009");
});
