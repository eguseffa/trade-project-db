module.exports = (app) => {
  const employees = require("../controllers/employee.controller.js");
  const router = require("express").Router();

  /**
   * @openapi
   * /api/employees:
   *   post:
   *     summary: Создать сотрудника
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema: { $ref: '#/components/schemas/Employee' }
   *     responses:
   *       201: { description: Создано }
   */
  router.post("/", employees.create);

  /**
   * @openapi
   * /api/employees:
   *   get:
   *     summary: Все сотрудники
   *     responses:
   *       200: { description: Список сотрудников }
   */
  router.get("/", employees.findAll);

  /**
   * @openapi
   * /api/employees/{id}:
   *   get:
   *     summary: Сотрудник по IdEmployee
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema: { type: integer }
   *     responses:
   *       200: { description: Найдено }
   */
  router.get("/:id", employees.findOne);

  /**
   * @openapi
   * /api/employees/{id}:
   *   put:
   *     summary: Обновить сотрудника
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema: { type: integer }
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema: { $ref: '#/components/schemas/Employee' }
   *     responses:
   *       200: { description: Обновлено }
   */
  router.put("/:id", employees.update);

  /**
   * @openapi
   * /api/employees/{id}:
   *   delete:
   *     summary: Удалить сотрудника
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema: { type: integer }
   *     responses:
   *       200: { description: Удалено }
   */
  router.delete("/:id", employees.delete);

  /**
   * @openapi
   * /api/employees:
   *   delete:
   *     summary: Удалить всех сотрудников
   *     responses:
   *       200: { description: Удалено }
   */
  router.delete("/", employees.deleteAll);

  app.use("/api/employees", router);
};