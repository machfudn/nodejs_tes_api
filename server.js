require("dotenv").config();
const express = require("express");
const cors = require("cors");
const app = express();

app.use(
  cors({
    origin: "*",
  }),
);

app.use(express.json());

const mahasiswaRoutes = require("./routes/mahasiswaRoutes");
app.use("/mahasiswa", mahasiswaRoutes);

app.use((error, req, res, next) => {
  console.error("ERROR:", error.message);
  res.status(error.status || 500).json({
    success: false,
    error: error.message || "Internal Server Error",
  });
});

const port = process.env.PORT || 3000;
const host = "0.0.0.0";

app.listen(port, host, () => {
  console.log(`🚀 Server berjalan pada http://${host}:${port}`);
});
