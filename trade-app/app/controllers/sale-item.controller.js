const { QueryTypes } = require("sequelize");
const db = require("../models");
const SaleItem = db.saleItems;

exports.create = (req, res) => {
  const { IdSale, LineNo, IdSKU, Qty, SalePrice, LineAmount } = req.body;
  if (
    IdSale === undefined ||
    LineNo === undefined ||
    IdSKU === undefined ||
    Qty === undefined ||
    SalePrice === undefined ||
    LineAmount === undefined
  ) {
    res.status(400).send({
      message: "IdSale, LineNo, IdSKU, Qty, SalePrice and LineAmount are required!"
    });
    return;
  }

  SaleItem.create({
    IdSale: Number(IdSale),
    LineNo: Number(LineNo),
    IdSKU: Number(IdSKU),
    Qty: Number(Qty),
    SalePrice,
    LineAmount
  })
    .then((data) => res.status(201).send(data))
    .catch((err) => res.status(500).send({ message: err.message || "Error creating SaleItem." }));
};

exports.findAll = (req, res) => {
  const condition = req.query.IdSale ? { IdSale: Number(req.query.IdSale) } : undefined;

  SaleItem.findAll({ where: condition })
    .then((data) => res.send(data))
    .catch((err) => res.status(500).send({ message: err.message || "Error retrieving SaleItems." }));
};

exports.findOne = (req, res) => {
  const idSale = Number(req.params.idSale);
  const lineNo = Number(req.params.lineNo);

  SaleItem.findOne({ where: { IdSale: idSale, LineNo: lineNo } })
    .then((data) => {
      if (!data) {
        return res.status(404).send({ message: `SaleItem (${idSale}, ${lineNo}) not found.` });
      }
      res.send(data);
    })
    .catch(() => res.status(500).send({ message: `Error retrieving SaleItem (${idSale}, ${lineNo}).` }));
};

exports.update = (req, res) => {
  const idSale = Number(req.params.idSale);
  const lineNo = Number(req.params.lineNo);

  SaleItem.update(req.body, { where: { IdSale: idSale, LineNo: lineNo } })
    .then(([num]) => {
      if (num === 1) res.send({ message: "SaleItem was updated successfully." });
      else res.status(404).send({ message: `Cannot update SaleItem (${idSale}, ${lineNo}).` });
    })
    .catch((err) =>
      res.status(500).send({ message: `Error updating SaleItem (${idSale}, ${lineNo}): ${err.message}` })
    );
};

exports.delete = (req, res) => {
  const idSale = Number(req.params.idSale);
  const lineNo = Number(req.params.lineNo);

  SaleItem.destroy({ where: { IdSale: idSale, LineNo: lineNo } })
    .then((num) => {
      if (num === 1) res.send({ message: "SaleItem was deleted successfully." });
      else res.status(404).send({ message: `SaleItem (${idSale}, ${lineNo}) not found.` });
    })
    .catch((err) =>
      res.status(500).send({ message: `Could not delete SaleItem (${idSale}, ${lineNo}): ${err.message}` })
    );
};

exports.deleteAll = (req, res) => {
  SaleItem.destroy({ where: {}, truncate: false })
    .then((nums) => res.send({ message: `${nums} SaleItems were deleted successfully.` }))
    .catch((err) => res.status(500).send({ message: err.message || "Error removing all SaleItems." }));
};

exports.findBySale = (req, res) => {
  const idSale = Number(req.params.idSale);
  if (Number.isNaN(idSale)) {
    return res.status(400).send({ message: "Invalid idSale parameter." });
  }

  db.sequelize
    .query(
      `SELECT *
       FROM saleitem
       WHERE id_sale = :idSale
       ORDER BY line_no`,
      {
        model: SaleItem,
        mapToModel: true,
        replacements: { idSale },
        type: QueryTypes.SELECT,
      }
    )
    .then((rows) => res.send(rows))
    .catch((err) =>
      res.status(500).send({ message: err.message || "Error getting SaleItems by sale." })
    );
};