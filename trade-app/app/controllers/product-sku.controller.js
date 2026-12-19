const { QueryTypes } = require("sequelize");
const db = require("../models");
const ProductSKU = db.productSKUs;

exports.create = (req, res) => {
  if (req.body.IdSKU === undefined || req.body.IdModel === undefined) {
    res.status(400).send({ message: "IdSKU and IdModel are required!" });
    return;
  }

  ProductSKU.create({ ...req.body, IdSKU: Number(req.body.IdSKU), IdModel: Number(req.body.IdModel) })
    .then((data) => res.status(201).send(data))
    .catch((err) => res.status(500).send({ message: err.message || "Error creating ProductSKU." }));
};

exports.findAll = (req, res) => {
  ProductSKU.findAll()
    .then((data) => res.send(data))
    .catch((err) => res.status(500).send({ message: err.message || "Error retrieving ProductSKUs." }));
};

exports.findOne = (req, res) => {
  const id = Number(req.params.id);

  ProductSKU.findByPk(id)
    .then((data) => {
      if (!data) return res.status(404).send({ message: `ProductSKU with id=${id} not found.` });
      res.send(data);
    })
    .catch(() => res.status(500).send({ message: `Error retrieving ProductSKU with id=${id}.` }));
};

exports.update = (req, res) => {
  const id = Number(req.params.id);

  ProductSKU.update(req.body, { where: { IdSKU: id } })
    .then(([num]) => {
      if (num === 1) res.send({ message: "ProductSKU was updated successfully." });
      else res.status(404).send({ message: `Cannot update ProductSKU with id=${id}.` });
    })
    .catch((err) => res.status(500).send({ message: `Error updating ProductSKU with id=${id}: ${err.message}` }));
};

exports.delete = (req, res) => {
  const id = Number(req.params.id);

  ProductSKU.destroy({ where: { IdSKU: id } })
    .then((num) => {
      if (num === 1) res.send({ message: "ProductSKU was deleted successfully." });
      else res.status(404).send({ message: `ProductSKU with id=${id} not found.` });
    })
    .catch((err) => res.status(500).send({ message: `Could not delete ProductSKU with id=${id}: ${err.message}` }));
};

exports.deleteAll = (req, res) => {
  ProductSKU.destroy({ where: {}, truncate: false })
    .then((nums) => res.send({ message: `${nums} ProductSKUs were deleted successfully.` }))
    .catch((err) => res.status(500).send({ message: err.message || "Error removing all ProductSKUs." }));
};

exports.findByModel = (req, res) => {
  const idModel = Number(req.params.idModel);
  if (Number.isNaN(idModel)) {
    return res.status(400).send({ message: "Invalid idModel parameter." });
  }

  db.sequelize
    .query(
      `SELECT *
      FROM productsku
      WHERE id_model = :idModel
      ORDER BY id_s_k_u`,
      {
        model: ProductSKU,
        mapToModel: true,
        replacements: { idModel },
        type: QueryTypes.SELECT,
      }
    )
    .then((rows) => res.send(rows))
    .catch((err) =>
      res.status(500).send({ message: err.message || "Error getting ProductSKUs by model." })
    );
};