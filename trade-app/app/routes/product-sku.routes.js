module.exports = (app) => {
  const productSKUs = require("../controllers/product-sku.controller.js");
  const router = require("express").Router();

  router.post("/", productSKUs.create);
  router.get("/", productSKUs.findAll);
  router.get("/by-model/:idModel", productSKUs.findByModel);
  router.get("/:id", productSKUs.findOne);
  router.put("/:id", productSKUs.update);
  router.delete("/:id", productSKUs.delete);
  router.delete("/", productSKUs.deleteAll);

  app.use("/api/product-skus", router);
};