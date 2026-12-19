module.exports = (app) => {
  const productModels = require("../controllers/product-model.controller.js");
  const router = require("express").Router();

  router.post("/", productModels.create);
  router.get("/", productModels.findAll);
  router.get("/:id", productModels.findOne);
  router.put("/:id", productModels.update);
  router.delete("/:id", productModels.delete);
  router.delete("/", productModels.deleteAll);

  app.use("/api/product-models", router);
};