
const express = require("express");
const mongoose = require("mongoose");

const app = express();
require("dotenv").config();

mongoose
  mongoose
  .connect(process.env.MONGO_URI, {
    dbName: "cs602db"
  })
  .then(() => {
    console.log("MONGO ATLAS CONNECTION OPEN!!!");
  })
  .catch((err) => {
    console.log("MONGO CONNECTION ERROR:", err.message);
  });

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const routes = require("./routes/index");
app.use("/api", routes);

app.use((req, res) => {
  res.status(404);
  res.send("404");
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Server is listening on port ${PORT}`);
});
