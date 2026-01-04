const sql = require("../../db.js");

// Constructor
const Shoe = function(shoe) {
  this.model_name = shoe.model_name;
  this.size = shoe.size;
  this.price = shoe.price;
  this.stock_quantity = shoe.stock_quantity;
  this.brand_id = shoe.brand_id;
};

// 1. Create a new Shoe
Shoe.create = (newShoe, result) => {
  sql.query("INSERT INTO shoes SET ?", newShoe, (err, res) => {
    if (err) {
      console.log("error: ", err);
      result(err, null);
      return;
    }
    console.log("created shoe: ", { id: res.insertId, ...newShoe });
    result(null, { id: res.insertId, ...newShoe });
  });
};

// 2. Get all Shoes
Shoe.getAll = result => {
  // We join with brands so we can see the Brand Name instead of just an ID number
  const query = `
    SELECT shoes.*, brands.name as brand_name 
    FROM shoes 
    LEFT JOIN brands ON shoes.brand_id = brands.id`;

  sql.query(query, (err, res) => {
    if (err) {
      console.log("error: ", err);
      result(null, err);
      return;
    }
    result(null, res);
  });
};

// 3. Get one Shoe by ID
Shoe.findById = (id, result) => {
  sql.query("SELECT * FROM shoes WHERE id = ?", [id], (err, res) => {
    if (err) {
      console.log("error: ", err);
      result(err, null);
      return;
    }
    if (res.length) {
      result(null, res[0]);
      return;
    }
    result({ kind: "not_found" }, null);
  });
};

// 4. Update a Shoe
Shoe.updateById = (id, shoe, result) => {
  sql.query(
    "UPDATE shoes SET model_name = ?, size = ?, price = ?, stock_quantity = ?, brand_id = ? WHERE id = ?",
    [shoe.model_name, shoe.size, shoe.price, shoe.stock_quantity, shoe.brand_id, id],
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
      result(null, { id: id, ...shoe });
    }
  );
};

// 5. Delete a Shoe
Shoe.remove = (id, result) => {
  sql.query("DELETE FROM shoes WHERE id = ?", id, (err, res) => {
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

module.exports = Shoe;