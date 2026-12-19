module.exports = (app) => {
  const productSKUs = require("../controllers/product-sku.controller.js");
  const router = require("express").Router();

  /**
   * @openapi
   * /api/product-skus:
   *   post:
   *     summary: Создать SKU
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema: { $ref: '#/components/schemas/ProductSKU' }
   *     responses:
   *       201: { description: Создано }
   */
  router.post("/", productSKUs.create);

  /**
   * @openapi
   * /api/product-skus:
   *   get:
   *     summary: Все SKU
   *     responses:
   *       200: { description: Список SKU }
   */
  router.get("/", productSKUs.findAll);

  /**
   * @openapi
   * /api/product-skus/by-model/{idModel}:
   *   get:
   *     summary: SKU по id модели (ЛР12)
   *     parameters:
   *       - in: path
   *         name: idModel
   *         required: true
   *         schema: { type: integer }
   *     responses:
   *       200: { description: Список SKU }
   */
  router.get("/by-model/:idModel", productSKUs.findByModel);

  /**
   * @openapi
   * /api/product-skus/{id}:
   *   get:
   *     summary: SKU по IdSKU
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema: { type: integer }
   *     responses:
   *       200: { description: Найдено }
   */
  router.get("/:id", productSKUs.findOne);

  /**
   * @openapi
   * /api/product-skus/{id}:
   *   put:
   *     summary: Обновить SKU
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema: { type: integer }
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema: { $ref: '#/components/schemas/ProductSKU' }
   *     responses:
   *       200: { description: Обновлено }
   */
  router.put("/:id", productSKUs.update);

  /**
   * @openapi
   * /api/product-skus/{id}:
   *   delete:
   *     summary: Удалить SKU
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema: { type: integer }
   *     responses:
   *       200: { description: Удалено }
   */
  router.delete("/:id", productSKUs.delete);

  /**
   * @openapi
   * /api/product-skus:
   *   delete:
   *     summary: Удалить все SKU
   *     responses:
   *       200: { description: Удалено }
   */
  router.delete("/", productSKUs.deleteAll);

  app.use("/api/product-skus", router);
};