const db = require("../models");
const Brand = db.brands;
const Op = db.Sequelize.Op;

// Создать бренд
exports.create = (req, res) => {
  if (req.body.IdBrand === undefined || !req.body.BrandName) {
    res.status(400).send({ message: "IdBrand and BrandName are required!" });
    return;
  }

  const brand = {
    IdBrand: Number(req.body.IdBrand),
    BrandName: req.body.BrandName,
    Country: req.body.Country || null,
    Description: req.body.Description || null
  };

  Brand.create(brand)
    .then((data) => res.status(201).send(data))
    .catch((err) => res.status(500).send({ message: err.message || "Error creating Brand." }));
};

// Все бренды
exports.findAll = (req, res) => {
  const brandName = req.query.BrandName;
  const condition = brandName ? { BrandName: { [Op.iLike]: `%${brandName}%` } } : undefined;

  Brand.findAll({ where: condition })
    .then((data) => res.send(data))
    .catch((err) => res.status(500).send({ message: err.message || "Error retrieving Brands." }));
};

// Один бренд по IdBrand
exports.findOne = (req, res) => {
  const id = Number(req.params.id);

  Brand.findByPk(id)
    .then((data) => {
      if (!data) {
        res.status(404).send({ message: `Brand with id=${id} not found.` });
        return;
      }
      res.send(data);
    })
    .catch(() => res.status(500).send({ message: `Error retrieving Brand with id=${id}.` }));
};

// Обновить бренд
exports.update = (req, res) => {
  const id = Number(req.params.id);

  Brand.update(req.body, { where: { IdBrand: id } })
    .then(([num]) => {
      if (num === 1) res.send({ message: "Brand was updated successfully." });
      else res.status(404).send({ message: `Cannot update Brand with id=${id}.` });
    })
    .catch((err) => res.status(500).send({ message: `Error updating Brand with id=${id}: ${err.message}` }));
};

// Удалить бренд
exports.delete = (req, res) => {
  const id = Number(req.params.id);

  Brand.destroy({ where: { IdBrand: id } })
    .then((num) => {
      if (num === 1) res.send({ message: "Brand was deleted successfully." });
      else res.status(404).send({ message: `Brand with id=${id} not found.` });
    })
    .catch((err) => res.status(500).send({ message: `Could not delete Brand with id=${id}: ${err.message}` }));
};

// Удалить все бренды
exports.deleteAll = (req, res) => {
  Brand.destroy({ where: {}, truncate: false })
    .then((nums) => res.send({ message: `${nums} Brands were deleted successfully.` }))
    .catch((err) => res.status(500).send({ message: err.message || "Error removing all Brands." }));
};