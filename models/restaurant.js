const mongoose = require("mongoose");

const RestaurantSchema = new mongoose.Schema(
  {
    restaurant_id: String,
    name: String,
    city: String,
    cuisine: String
  },
  { collection: "restaurants" }  
);

module.exports = mongoose.model("Restaurant", RestaurantSchema);
