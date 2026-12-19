module.exports = (app) => {
  const productGroups = require("../controllers/product-group.controller.js");
  const router = require("express").Router();

  router.post("/", productGroups.create);
  router.get("/", productGroups.findAll);
  router.get("/:id", productGroups.findOne);
  router.put("/:id", productGroups.update);
  router.delete("/:id", productGroups.delete);
  router.delete("/", productGroups.deleteAll);

  app.use("/api/product-groups", router);
};