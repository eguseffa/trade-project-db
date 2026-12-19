const db = require("../models");
const ProductGroup = db.productGroups;
const Op = db.Sequelize.Op;

// Создать новую группу товаров
exports.create = (req, res) => {
  if (req.body.IdGroup === undefined || !req.body.GroupName) {
    res.status(400).send({
      message: "IdGroup and GroupName are required!"
    });
    return;
  }

  const group = {
    IdGroup: Number(req.body.IdGroup),
    GroupName: req.body.GroupName,
    IdBaseGroup: req.body.IdBaseGroup !== undefined ? req.body.IdBaseGroup : null,
    Description: req.body.Description || null
  };

  ProductGroup.create(group)
    .then((data) => res.status(201).send(data))
    .catch((err) => {
      res.status(500).send({
        message: err.message || "Error creating ProductGroup."
      });
    });
};

// Получить все группы товаров (с опциональным поиском по GroupName)
exports.findAll = (req, res) => {
  const groupName = req.query.GroupName;
  const condition = groupName
    ? { GroupName: { [Op.iLike]: `%${groupName}%` } }
    : undefined;

  ProductGroup.findAll({ where: condition })
    .then((data) => res.send(data))
    .catch((err) => {
      res.status(500).send({
        message: err.message || "Error retrieving ProductGroups."
      });
    });
};

// Получить одну группу по IdGroup
exports.findOne = (req, res) => {
  const id = Number(req.params.id);

  ProductGroup.findByPk(id)
    .then((data) => {
      if (!data) {
        res.status(404).send({ message: `ProductGroup with id=${id} not found.` });
        return;
      }
      res.send(data);
    })
    .catch((err) => {
      res.status(500).send({
        message: `Error retrieving ProductGroup with id=${id}.`
      });
    });
};

// Обновить группу по IdGroup
exports.update = (req, res) => {
  const id = Number(req.params.id);

  ProductGroup.update(req.body, { where: { IdGroup: id } })
    .then(([num]) => {
      if (num === 1) {
        res.send({ message: "ProductGroup was updated successfully." });
      } else {
        res.status(404).send({
          message: `Cannot update ProductGroup with id=${id}. Maybe not found or body is empty.`
        });
      }
    })
    .catch((err) => {
      res.status(500).send({
        message: `Error updating ProductGroup with id=${id}: ${err.message}`
      });
    });
};

// Удалить группу по IdGroup (вложенные группы удалятся CASCADE, при наличии моделей БД вернёт ошибку RESTRICT)
exports.delete = (req, res) => {
  const id = Number(req.params.id);

  ProductGroup.destroy({ where: { IdGroup: id } })
    .then((num) => {
      if (num === 1) {
        res.send({ message: "ProductGroup was deleted successfully." });
      } else {
        res.status(404).send({ message: `ProductGroup with id=${id} not found.` });
      }
    })
    .catch((err) => {
      res.status(500).send({
        message: `Could not delete ProductGroup with id=${id}: ${err.message}`
      });
    });
};

// Удалить все группы
exports.deleteAll = (req, res) => {
  ProductGroup.destroy({ where: {}, truncate: false })
    .then((nums) => {
      res.send({ message: `${nums} ProductGroups were deleted successfully.` });
    })
    .catch((err) => {
      res.status(500).send({
        message: err.message || "Error removing all ProductGroups."
      });
    });
};