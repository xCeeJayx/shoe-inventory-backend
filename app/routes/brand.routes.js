module.exports = app => {
  const brands = require("../controllers/brand.controller.js");

  var router = require("express").Router();

  // Create a new Brand
  router.post("/", brands.create);

  // Retrieve all Brands
  router.get("/", brands.findAll);

  // Retrieve a single Brand with id
  router.get("/:id", brands.findOne);

  // Update a Brand with id
  router.put("/:id", brands.update);

  // Delete a Brand with id
  router.delete("/:id", brands.delete);

  // The base URL for all these routes will be localhost:3000/api/brands
  app.use('/api/brands', router);
};