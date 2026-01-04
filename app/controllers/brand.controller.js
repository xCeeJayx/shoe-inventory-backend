const Brand = require("../models/brand.model.js");

// Create and Save a new Brand
exports.create = (req, res) => {
  // Validate request
  if (!req.body) {
    res.status(400).send({ message: "Content can not be empty!" });
    return;
  }

  // Create a Brand
  const brand = new Brand({
    name: req.body.name,
    description: req.body.description
  });

  // Save Brand in the database
  Brand.create(brand, (err, data) => {
    if (err)
      res.status(500).send({ message: err.message || "Some error occurred." });
    else res.send(data);
  });
};

// Retrieve all Brands
exports.findAll = (req, res) => {
  Brand.getAll((err, data) => {
    if (err)
      res.status(500).send({ message: err.message || "Some error occurred." });
    else res.send(data);
  });
};

// Find a single Brand by Id
exports.findOne = (req, res) => {
  Brand.findById(req.params.id, (err, data) => {
    if (err) {
      if (err.kind === "not_found") {
        res.status(404).send({ message: `Not found Brand with id ${req.params.id}.` });
      } else {
        res.status(500).send({ message: "Error retrieving Brand with id " + req.params.id });
      }
    } else res.send(data);
  });
};

// Update a Brand by Id
exports.update = (req, res) => {
  if (!req.body) {
    res.status(400).send({ message: "Content can not be empty!" });
    return;
  }

  Brand.updateById(req.params.id, new Brand(req.body), (err, data) => {
    if (err) {
      if (err.kind === "not_found") {
        res.status(404).send({ message: `Not found Brand with id ${req.params.id}.` });
      } else {
        res.status(500).send({ message: "Error updating Brand with id " + req.params.id });
      }
    } else res.send(data);
  });
};

// Delete a Brand by Id
exports.delete = (req, res) => {
  Brand.remove(req.params.id, (err, data) => {
    if (err) {
      if (err.kind === "not_found") {
        res.status(404).send({ message: `Not found Brand with id ${req.params.id}.` });
      } else {
        res.status(500).send({ message: "Could not delete Brand with id " + req.params.id });
      }
    } else res.send({ message: "Brand was deleted successfully!" });
  });
};