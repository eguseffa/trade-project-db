module.exports = (app) => {
  const sales = require("../controllers/sale.controller.js");
  const router = require("express").Router();

  /**
   * @openapi
   * /api/sales:
   *   post:
   *     summary: Создать продажу
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema: { $ref: '#/components/schemas/Sale' }
   *     responses:
   *       201: { description: Создано }
   */
  router.post("/", sales.create);

  /**
   * @openapi
   * /api/sales:
   *   get:
   *     summary: Все продажи
   *     responses:
   *       200: { description: Список продаж }
   */
  router.get("/", sales.findAll);

  /**
   * @openapi
   * /api/sales/by-employee/{idEmployee}:
   *   get:
   *     summary: Продажи по id сотрудника (ЛР12)
   *     parameters:
   *       - in: path
   *         name: idEmployee
   *         required: true
   *         schema: { type: integer }
   *     responses:
   *       200: { description: Список продаж }
   */
  router.get("/by-employee/:idEmployee", sales.findByEmployee);

  /**
   * @openapi
   * /api/sales/{id}:
   *   get:
   *     summary: Продажа по IdSale
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema: { type: integer }
   *     responses:
   *       200: { description: Найдено }
   */
  router.get("/:id", sales.findOne);

  /**
   * @openapi
   * /api/sales/{id}:
   *   put:
   *     summary: Обновить продажу
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema: { type: integer }
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema: { $ref: '#/components/schemas/Sale' }
   *     responses:
   *       200: { description: Обновлено }
   */
  router.put("/:id", sales.update);

  /**
   * @openapi
   * /api/sales/{id}:
   *   delete:
   *     summary: Удалить продажу
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema: { type: integer }
   *     responses:
   *       200: { description: Удалено }
   */
  router.delete("/:id", sales.delete);

  /**
   * @openapi
   * /api/sales:
   *   delete:
   *     summary: Удалить все продажи
   *     responses:
   *       200: { description: Удалено }
   */
  router.delete("/", sales.deleteAll);

  app.use("/api/sales", router);
};