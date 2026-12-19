const { QueryTypes } = require("sequelize");
const db = require("../models");
const Sale = db.sales;

exports.create = (req, res) => {
  const { IdSale, FiscalReceiptNo, IdEmployee, CreatedAt, PaymentMethod, TotalAmount } = req.body;
  if (
    IdSale === undefined ||
    !FiscalReceiptNo ||
    IdEmployee === undefined ||
    !CreatedAt ||
    !PaymentMethod ||
    TotalAmount === undefined
  ) {
    res.status(400).send({
      message: "IdSale, FiscalReceiptNo, IdEmployee, CreatedAt, PaymentMethod and TotalAmount are required!"
    });
    return;
  }

  Sale.create({
    ...req.body,
    IdSale: Number(IdSale),
    IdEmployee: Number(IdEmployee),
    IdClient: req.body.IdClient !== undefined && req.body.IdClient !== null ? Number(req.body.IdClient) : null
  })
    .then((data) => res.status(201).send(data))
    .catch((err) => res.status(500).send({ message: err.message || "Error creating Sale." }));
};

exports.findAll = (req, res) => {
  Sale.findAll()
    .then((data) => res.send(data))
    .catch((err) => res.status(500).send({ message: err.message || "Error retrieving Sales." }));
};

exports.findOne = (req, res) => {
  const id = Number(req.params.id);

  Sale.findByPk(id)
    .then((data) => {
      if (!data) return res.status(404).send({ message: `Sale with id=${id} not found.` });
      res.send(data);
    })
    .catch(() => res.status(500).send({ message: `Error retrieving Sale with id=${id}.` }));
};

exports.update = (req, res) => {
  const id = Number(req.params.id);

  Sale.update(req.body, { where: { IdSale: id } })
    .then(([num]) => {
      if (num === 1) res.send({ message: "Sale was updated successfully." });
      else res.status(404).send({ message: `Cannot update Sale with id=${id}.` });
    })
    .catch((err) => res.status(500).send({ message: `Error updating Sale with id=${id}: ${err.message}` }));
};

exports.delete = (req, res) => {
  const id = Number(req.params.id);

  Sale.destroy({ where: { IdSale: id } })
    .then((num) => {
      if (num === 1) res.send({ message: "Sale was deleted successfully." });
      else res.status(404).send({ message: `Sale with id=${id} not found.` });
    })
    .catch((err) => res.status(500).send({ message: `Could not delete Sale with id=${id}: ${err.message}` }));
};

exports.deleteAll = (req, res) => {
  Sale.destroy({ where: {}, truncate: false })
    .then((nums) => res.send({ message: `${nums} Sales were deleted successfully.` }))
    .catch((err) => res.status(500).send({ message: err.message || "Error removing all Sales." }));
};

exports.findByEmployee = (req, res) => {
  const idEmployee = Number(req.params.idEmployee);
  if (Number.isNaN(idEmployee)) {
    return res.status(400).send({ message: "Invalid idEmployee parameter." });
  }

  db.sequelize
    .query(
      `SELECT *
       FROM sale
       WHERE id_employee = :idEmployee
       ORDER BY id_sale`,
      {
        model: Sale,
        mapToModel: true,
        replacements: { idEmployee },
        type: QueryTypes.SELECT,
      }
    )
    .then((rows) => res.send(rows))
    .catch((err) =>
      res.status(500).send({ message: err.message || "Error getting Sales by employee." })
    );
};