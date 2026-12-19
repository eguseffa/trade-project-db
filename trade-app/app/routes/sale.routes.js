module.exports = (app) => {
  const sales = require("../controllers/sale.controller.js");
  const router = require("express").Router();

  router.post("/", sales.create);
  router.get("/", sales.findAll);
  router.get("/by-employee/:idEmployee", sales.findByEmployee);
  router.get("/:id", sales.findOne);
  router.put("/:id", sales.update);
  router.delete("/:id", sales.delete);
  router.delete("/", sales.deleteAll);

  app.use("/api/sales", router);
};