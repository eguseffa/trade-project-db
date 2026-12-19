module.exports = (app) => {
  const clients = require("../controllers/client.controller.js");
  const router = require("express").Router();

  /**
   * @openapi
   * /api/clients:
   *   post:
   *     summary: Создать клиента
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema: { $ref: '#/components/schemas/Client' }
   *     responses:
   *       201: { description: Создано }
   */
  router.post("/", clients.create);

  /**
   * @openapi
   * /api/clients:
   *   get:
   *     summary: Все клиенты
   *     responses:
   *       200: { description: Список клиентов }
   */
  router.get("/", clients.findAll);

  /**
   * @openapi
   * /api/clients/min-discount/{pct}:
   *   get:
   *     summary: Клиенты с минимальной скидкой (ЛР12)
   *     parameters:
   *       - in: path
   *         name: pct
   *         required: true
   *         schema: { type: number }
   *     responses:
   *       200: { description: Список клиентов }
   */
  router.get("/min-discount/:pct", clients.findByMinDiscount);

  /**
   * @openapi
   * /api/clients/{id}:
   *   get:
   *     summary: Клиент по IdClient
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema: { type: integer }
   *     responses:
   *       200: { description: Найдено }
   */
  router.get("/:id", clients.findOne);

  /**
   * @openapi
   * /api/clients/{id}:
   *   put:
   *     summary: Обновить клиента
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema: { type: integer }
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema: { $ref: '#/components/schemas/Client' }
   *     responses:
   *       200: { description: Обновлено }
   */
  router.put("/:id", clients.update);

  /**
   * @openapi
   * /api/clients/{id}:
   *   delete:
   *     summary: Удалить клиента
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema: { type: integer }
   *     responses:
   *       200: { description: Удалено }
   */
  router.delete("/:id", clients.delete);

  /**
   * @openapi
   * /api/clients:
   *   delete:
   *     summary: Удалить всех клиентов
   *     responses:
   *       200: { description: Удалено }
   */
  router.delete("/", clients.deleteAll);

  app.use("/api/clients", router);
};