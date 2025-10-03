const express = require("express");
const mongoose = require("mongoose");
const Product = require("./model/product.model.js");
const productRoute = require('./routes/product.route.js');

const app = express();

//MIDDLEWARE
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

//ROUTES
app.use('/api/products', productRoute);


app.listen(3000, () => {
  console.log("Server is listening on port 3000...");
});

app.get("/", (req, res) => {
  res.send("Hello World!");
});

mongoose
  .connect(
    "mongodb+srv://darshan:darshan2005@backend.2ta8uph.mongodb.net/Node-API?retryWrites=true&w=majority&appName=backend"
  )
  .then(() => {
    console.log("Connected to MongoDB");
  })
  .catch((err) => {
    console.log("Connection failed", err);
  });