module.exports = (app) => {
  const productModels = require("../controllers/product-model.controller.js");
  const router = require("express").Router();

  /**
   * @openapi
   * /api/product-models:
   *   post:
   *     summary: Создать модель товара
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema: { $ref: '#/components/schemas/ProductModel' }
   *     responses:
   *       201: { description: Создано }
   */
  router.post("/", productModels.create);

  /**
   * @openapi
   * /api/product-models:
   *   get:
   *     summary: Все модели товаров
   *     parameters:
   *       - in: query
   *         name: ModelName
   *         schema: { type: string }
   *     responses:
   *       200: { description: Список моделей }
   */
  router.get("/", productModels.findAll);

  /**
   * @openapi
   * /api/product-models/by-brand/{idBrand}:
   *   get:
   *     summary: Модели по id бренда (ЛР12)
   *     parameters:
   *       - in: path
   *         name: idBrand
   *         required: true
   *         schema: { type: integer }
   *     responses:
   *       200: { description: Список моделей }
   */
  router.get("/by-brand/:idBrand", productModels.findByBrand);

  /**
   * @openapi
   * /api/product-models/{id}/productgroupname:
   *   get:
   *     summary: Название группы по id модели (ЛР12)
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema: { type: integer }
   *     responses:
   *       200: { description: Название группы }
   */
  router.get("/:id/productgroupname", productModels.getProductGroupName);

  /**
   * @openapi
   * /api/product-models/{id}/productgroup:
   *   get:
   *     summary: Запись группы по id модели (ЛР12)
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema: { type: integer }
   *     responses:
   *       200: { description: Объект ProductGroup }
   */
  router.get("/:id/productgroup", productModels.getProductGroup);

  /**
   * @openapi
   * /api/product-models/{id}:
   *   get:
   *     summary: Модель по IdModel
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema: { type: integer }
   *     responses:
   *       200: { description: Найдено }
   */
  router.get("/:id", productModels.findOne);

  /**
   * @openapi
   * /api/product-models/{id}:
   *   put:
   *     summary: Обновить модель
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema: { type: integer }
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema: { $ref: '#/components/schemas/ProductModel' }
   *     responses:
   *       200: { description: Обновлено }
   */
  router.put("/:id", productModels.update);

  /**
   * @openapi
   * /api/product-models/{id}:
   *   delete:
   *     summary: Удалить модель
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema: { type: integer }
   *     responses:
   *       200: { description: Удалено }
   */
  router.delete("/:id", productModels.delete);

  /**
   * @openapi
   * /api/product-models:
   *   delete:
   *     summary: Удалить все модели
   *     responses:
   *       200: { description: Удалено }
   */
  router.delete("/", productModels.deleteAll);

  app.use("/api/product-models", router);
};