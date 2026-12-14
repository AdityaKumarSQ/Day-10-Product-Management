const express = require("express");
const app = express();
const apiRouter = require("./routes/index.route");
const morgan = require("morgan");

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan("dev"));

app.use("/api/v1", apiRouter);

app.get("/", (req, res) => {
  res.send("Server is running");
});

// 404 Handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route ${req.method} ${req.originalUrl} not found`,
  });
});

module.exports = app;
