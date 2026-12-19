module.exports = (app) => {
  const saleItems = require("../controllers/sale-item.controller.js");
  const router = require("express").Router();

  router.post("/", saleItems.create);
  router.get("/", saleItems.findAll);
  router.get("/by-sale/:idSale", saleItems.findBySale);
  router.get("/:idSale/:lineNo", saleItems.findOne);
  router.put("/:idSale/:lineNo", saleItems.update);
  router.delete("/:idSale/:lineNo", saleItems.delete);
  router.delete("/", saleItems.deleteAll);

  app.use("/api/sale-items", router);
};