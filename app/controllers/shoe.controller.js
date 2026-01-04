const Shoe = require("../models/shoe.model.js");

// Create and Save a new Shoe
exports.create = (req, res) => {
  if (!req.body) {
    res.status(400).send({ message: "Content can not be empty!" });
    return;
  }

  const shoe = new Shoe({
    model_name: req.body.model_name,
    size: req.body.size,
    price: req.body.price,
    stock_quantity: req.body.stock_quantity,
    brand_id: req.body.brand_id
  });

  Shoe.create(shoe, (err, data) => {
    if (err)
      res.status(500).send({ message: err.message || "Some error occurred." });
    else res.send(data);
  });
};

// Retrieve all Shoes
exports.findAll = (req, res) => {
  Shoe.getAll((err, data) => {
    if (err)
      res.status(500).send({ message: err.message || "Some error occurred." });
    else res.send(data);
  });
};

// Find a single Shoe by Id
exports.findOne = (req, res) => {
  Shoe.findById(req.params.id, (err, data) => {
    if (err) {
      if (err.kind === "not_found") {
        res.status(404).send({ message: `Not found Shoe with id ${req.params.id}.` });
      } else {
        res.status(500).send({ message: "Error retrieving Shoe with id " + req.params.id });
      }
    } else res.send(data);
  });
};

// Update a Shoe by Id
exports.update = (req, res) => {
  if (!req.body) {
    res.status(400).send({ message: "Content can not be empty!" });
    return;
  }

  Shoe.updateById(req.params.id, new Shoe(req.body), (err, data) => {
    if (err) {
      if (err.kind === "not_found") {
        res.status(404).send({ message: `Not found Shoe with id ${req.params.id}.` });
      } else {
        res.status(500).send({ message: "Error updating Shoe with id " + req.params.id });
      }
    } else res.send(data);
  });
};

// Delete a Shoe by Id
exports.delete = (req, res) => {
  Shoe.remove(req.params.id, (err, data) => {
    if (err) {
      if (err.kind === "not_found") {
        res.status(404).send({ message: `Not found Shoe with id ${req.params.id}.` });
      } else {
        res.status(500).send({ message: "Could not delete Shoe with id " + req.params.id });
      }
    } else res.send({ message: "Shoe was deleted successfully!" });
  });
};