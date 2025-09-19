require("dotenv").config();
const PORT = process.env.APP_PORT || 5000;
const express = require("express");
const app = express();
const bodyParser = require("body-parser");
const cors = require("cors");
const response = require("./utils/response");
const dataRoutes = require("./routes/revitalisasiRoute");
const middlewareLog = require("./middleware/log");

// MIDDLEWARE
// Middleware supaya bisa baca body JSON & form // Middleware body-parser
app.use(express.json());
app.use(middlewareLog);
// app.use('/assets',express.static("public/img"));
// app.use(express.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(
  cors({
    origin: "http://localhost:3000", //domain yang di ijinkan untuk mengakses API kita
    credentials: true,
  })
);

// ROUTERS
app.use(dataRoutes);

app.get("/", (req, res) => {
  response(200, "API ready to go", "SUCCESS", res);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
