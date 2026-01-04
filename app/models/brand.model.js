const sql = require("../../db.js");

// Constructor
const Brand = function(brand) {
  this.name = brand.name;
  this.description = brand.description;
};

// 1. Create a new Brand
Brand.create = (newBrand, result) => {
  sql.query("INSERT INTO brands SET ?", newBrand, (err, res) => {
    if (err) {
      console.log("error: ", err);
      result(err, null);
      return;
    }
    console.log("created brand: ", { id: res.insertId, ...newBrand });
    result(null, { id: res.insertId, ...newBrand });
  });
};

// 2. Get all Brands
Brand.getAll = result => {
  sql.query("SELECT * FROM brands", (err, res) => {
    if (err) {
      console.log("error: ", err);
      result(null, err);
      return;
    }
    result(null, res);
  });
};

// 3. Get one Brand by ID
Brand.findById = (id, result) => {
  sql.query("SELECT * FROM brands WHERE id = ?", [id], (err, res) => {
    if (err) {
      console.log("error: ", err);
      result(err, null);
      return;
    }
    if (res.length) {
      result(null, res[0]);
      return;
    }
    // Not found
    result({ kind: "not_found" }, null);
  });
};

// 4. Update a Brand
Brand.updateById = (id, brand, result) => {
  sql.query(
    "UPDATE brands SET name = ?, description = ? WHERE id = ?",
    [brand.name, brand.description, id],
    (err, res) => {
      if (err) {
        console.log("error: ", err);
        result(null, err);
        return;
      }
      if (res.affectedRows == 0) {
        result({ kind: "not_found" }, null);
        return;
      }
      result(null, { id: id, ...brand });
    }
  );
};

// 5. Delete a Brand
Brand.remove = (id, result) => {
  sql.query("DELETE FROM brands WHERE id = ?", id, (err, res) => {
    if (err) {
      console.log("error: ", err);
      result(null, err);
      return;
    }
    if (res.affectedRows == 0) {
      result({ kind: "not_found" }, null);
      return;
    }
    result(null, res);
  });
};

module.exports = Brand;