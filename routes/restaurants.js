const express = require("express");
const router = express.Router();
const Restaurant = require("../models/restaurant");

router.get("/", async (req, res) => {
  try {
    let sortOrder = 1;

    if (req.query.sortBy === "DESC") {
      sortOrder = -1;
    }

    if (req.query.sortBy) {
      const restaurants = await Restaurant.find(
        {},
        {
          _id: 1,
          cuisine: 1,
          name: 1,
          city: 1,
          restaurant_id: 1
        }
      ).sort({ restaurant_id: sortOrder });

      return res.json(restaurants);
    }

    const restaurants = await Restaurant.find({});
    res.json(restaurants);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get("/cuisine/:type", async (req, res) => {
  try {
    const cuisineType = req.params.type;

    const restaurants = await Restaurant.find({ cuisine: cuisineType });

    res.json(restaurants);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get("/Delicatessen", async (req, res) => {
  try {
    const restaurants = await Restaurant.find(
      {
        cuisine: "Delicatessen",
        city: { $ne: "Brooklyn" }
      },
      {
        _id: 0,
        cuisine: 1,
        name: 1,
        city: 1
      }
    ).sort({ name: 1 });

    res.json(restaurants);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
