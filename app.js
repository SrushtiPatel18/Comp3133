const express = require("express");
const mongoose = require("mongoose");

const app = express();

app.use(express.json());

const restaurantRoutes = require("./routes/restaurants");

app.use("/restaurants", restaurantRoutes);

mongoose.connect("mongodb+srv://srushtimaheshkumarpatel_db_user:mongo123@cluster0.fho3njb.mongodb.net/restaurantDB")
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.error(err));

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
