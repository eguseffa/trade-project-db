module.exports = (app) => {
  const brands = require("../controllers/brand.controller.js");
  const router = require("express").Router();

  /**
   * @openapi
   * /api/brands:
   *   post:
   *     summary: Создать бренд
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema: { $ref: '#/components/schemas/Brand' }
   *     responses:
   *       201: { description: Создано }
   */
  router.post("/", brands.create);

  /**
   * @openapi
   * /api/brands:
   *   get:
   *     summary: Все бренды
   *     parameters:
   *       - in: query
   *         name: BrandName
   *         schema: { type: string }
   *     responses:
   *       200: { description: Список брендов }
   */
  router.get("/", brands.findAll);

  /**
   * @openapi
   * /api/brands/{id}:
   *   get:
   *     summary: Бренд по IdBrand
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema: { type: integer }
   *     responses:
   *       200: { description: Найдено }
   */
  router.get("/:id", brands.findOne);

  /**
   * @openapi
   * /api/brands/{id}:
   *   put:
   *     summary: Обновить бренд
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema: { type: integer }
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema: { $ref: '#/components/schemas/Brand' }
   *     responses:
   *       200: { description: Обновлено }
   */
  router.put("/:id", brands.update);

  /**
   * @openapi
   * /api/brands/{id}:
   *   delete:
   *     summary: Удалить бренд
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema: { type: integer }
   *     responses:
   *       200: { description: Удалено }
   */
  router.delete("/:id", brands.delete);

  /**
   * @openapi
   * /api/brands:
   *   delete:
   *     summary: Удалить все бренды
   *     responses:
   *       200: { description: Удалено }
   */
  router.delete("/", brands.deleteAll);

  app.use("/api/brands", router);
};