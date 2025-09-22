require("dotenv").config();

const express = require("express");
const app = express();
const PORT = 3000;

const connectDB = require("./config/db");
connectDB();

app.use("/", require("./routes"));

app.listen(PORT, () => {
  console.log(`Test server running on port ${PORT}`);
});
