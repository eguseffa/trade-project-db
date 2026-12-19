const db = require("../models");
const ProductModel = db.productModels;
const Op = db.Sequelize.Op;

// Создать модель товара
exports.create = (req, res) => {
  const { IdModel, ModelName, ModelArticle, IdGroup, IdBrand, TargetGroup, Description } = req.body;

  if (
    IdModel === undefined ||
    !ModelName ||
    !ModelArticle ||
    IdGroup === undefined ||
    IdBrand === undefined ||
    !TargetGroup
  ) {
    res.status(400).send({
      message: "IdModel, ModelName, ModelArticle, IdGroup, IdBrand and TargetGroup are required!"
    });
    return;
  }

  const productModel = {
    IdModel: Number(IdModel),
    ModelName,
    ModelArticle,
    IdGroup: Number(IdGroup),
    IdBrand: Number(IdBrand),
    TargetGroup,
    Description: Description || null
  };

  ProductModel.create(productModel)
    .then((data) => res.status(201).send(data))
    .catch((err) => res.status(500).send({ message: err.message || "Error creating ProductModel." }));
};

// Все модели
exports.findAll = (req, res) => {
  const name = req.query.ModelName;
  const condition = name ? { ModelName: { [Op.iLike]: `%${name}%` } } : undefined;

  ProductModel.findAll({ where: condition })
    .then((data) => res.send(data))
    .catch((err) => res.status(500).send({ message: err.message || "Error retrieving ProductModels." }));
};

// Одна модель по IdModel
exports.findOne = (req, res) => {
  const id = Number(req.params.id);

  ProductModel.findByPk(id)
    .then((data) => {
      if (!data) {
        res.status(404).send({ message: `ProductModel with id=${id} not found.` });
        return;
      }
      res.send(data);
    })
    .catch(() => res.status(500).send({ message: `Error retrieving ProductModel with id=${id}.` }));
};

// Обновить модель
exports.update = (req, res) => {
  const id = Number(req.params.id);

  ProductModel.update(req.body, { where: { IdModel: id } })
    .then(([num]) => {
      if (num === 1) res.send({ message: "ProductModel was updated successfully." });
      else res.status(404).send({ message: `Cannot update ProductModel with id=${id}.` });
    })
    .catch((err) => res.status(500).send({ message: `Error updating ProductModel with id=${id}: ${err.message}` }));
};

// Удалить модель
exports.delete = (req, res) => {
  const id = Number(req.params.id);

  ProductModel.destroy({ where: { IdModel: id } })
    .then((num) => {
      if (num === 1) res.send({ message: "ProductModel was deleted successfully." });
      else res.status(404).send({ message: `ProductModel with id=${id} not found.` });
    })
    .catch((err) => res.status(500).send({ message: `Could not delete ProductModel with id=${id}: ${err.message}` }));
};

// Удалить все модели
exports.deleteAll = (req, res) => {
  ProductModel.destroy({ where: {}, truncate: false })
    .then((nums) => res.send({ message: `${nums} ProductModels were deleted successfully.` }))
    .catch((err) => res.status(500).send({ message: err.message || "Error removing all ProductModels." }));
};