/**
 * @openapi
 * components:
 *   schemas:
 *     ProductGroup:
 *       type: object
 *       properties:
 *         IdGroup: { type: integer, example: 1 }
 *         GroupName: { type: string, example: Одежда }
 *         IdBaseGroup: { type: integer, nullable: true, example: null }
 *         Description: { type: string, nullable: true, example: Тестовая группа }
 *     Brand:
 *       type: object
 *       properties:
 *         IdBrand: { type: integer, example: 1 }
 *         BrandName: { type: string, example: TestBrand }
 *         Country: { type: string, nullable: true, example: RU }
 *         Description: { type: string, nullable: true, example: Тестовый бренд }
 *     ProductModel:
 *       type: object
 *       properties:
 *         IdModel: { type: integer, example: 1 }
 *         ModelName: { type: string, example: Футболка базовая }
 *         ModelArticle: { type: string, example: MOD-001 }
 *         IdGroup: { type: integer, example: 1 }
 *         IdBrand: { type: integer, example: 1 }
 *         TargetGroup: { type: string, example: UNISEX }
 *         Description: { type: string, nullable: true, example: Тестовая модель }
 *     ProductSKU:
 *       type: object
 *       properties:
 *         IdSKU: { type: integer, example: 1 }
 *         IdModel: { type: integer, example: 1 }
 *         SkuArticle: { type: string, example: SKU-001 }
 *         Barcode: { type: string, example: "4600000000011" }
 *         SizeValue: { type: string, example: M }
 *         Color: { type: string, example: Black }
 *         CurrentPrice: { type: number, example: 1500.00 }
 *         StockQty: { type: integer, example: 20 }
 *     Employee:
 *       type: object
 *       properties:
 *         IdEmployee: { type: integer, example: 1 }
 *         FullName: { type: string, example: Иванов Иван Иванович }
 *         PersonnelNo: { type: string, example: EMP-001 }
 *         TaxId: { type: string, example: "123456789012" }
 *         Position: { type: string, example: Seller }
 *         HiredAt: { type: string, format: date-time, example: "2025-01-15T09:00:00.000Z" }
 *     Client:
 *       type: object
 *       properties:
 *         IdClient: { type: integer, example: 1 }
 *         FullName: { type: string, example: Петров Пётр Петрович }
 *         Phone: { type: string, example: "+79990000001" }
 *         LoyaltyCardNo: { type: string, example: CARD-001 }
 *         DiscountPct: { type: number, example: 10.00 }
 *         RegisteredAt: { type: string, format: date-time, example: "2025-02-01T12:00:00.000Z" }
 *     Sale:
 *       type: object
 *       properties:
 *         IdSale: { type: integer, example: 1 }
 *         FiscalReceiptNo: { type: string, example: RCP-001 }
 *         IdEmployee: { type: integer, example: 1 }
 *         IdClient: { type: integer, nullable: true, example: 1 }
 *         CreatedAt: { type: string, format: date-time, example: "2026-03-01T14:30:00.000Z" }
 *         PaidAt: { type: string, format: date-time, nullable: true, example: "2026-03-01T14:31:00.000Z" }
 *         IssuedAt: { type: string, format: date-time, nullable: true, example: "2026-03-01T14:32:00.000Z" }
 *         PaymentMethod: { type: string, example: CARD }
 *         TotalAmount: { type: number, example: 1500.00 }
 *     SaleItem:
 *       type: object
 *       properties:
 *         IdSale: { type: integer, example: 1 }
 *         LineNo: { type: integer, example: 1 }
 *         IdSKU: { type: integer, example: 1 }
 *         Qty: { type: integer, example: 1 }
 *         SalePrice: { type: number, example: 1500.00 }
 *         LineAmount: { type: number, example: 1500.00 }
 */
module.exports = (app) => {
  const productGroups = require("../controllers/product-group.controller.js");
  const router = require("express").Router();

  /**
   * @openapi
   * /api/product-groups:
   *   post:
   *     summary: Создать группу товаров
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema: { $ref: '#/components/schemas/ProductGroup' }
   *     responses:
   *       201: { description: Создано }
   */
  router.post("/", productGroups.create);

  /**
   * @openapi
   * /api/product-groups:
   *   get:
   *     summary: Все группы товаров
   *     parameters:
   *       - in: query
   *         name: GroupName
   *         schema: { type: string }
   *     responses:
   *       200: { description: Список групп }
   */
  router.get("/", productGroups.findAll);

  /**
   * @openapi
   * /api/product-groups/{id}:
   *   get:
   *     summary: Группа по IdGroup
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema: { type: integer }
   *     responses:
   *       200: { description: Найдено }
   */
  router.get("/:id", productGroups.findOne);

  /**
   * @openapi
   * /api/product-groups/{id}:
   *   put:
   *     summary: Обновить группу
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema: { type: integer }
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema: { $ref: '#/components/schemas/ProductGroup' }
   *     responses:
   *       200: { description: Обновлено }
   */
  router.put("/:id", productGroups.update);

  /**
   * @openapi
   * /api/product-groups/{id}:
   *   delete:
   *     summary: Удалить группу
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema: { type: integer }
   *     responses:
   *       200: { description: Удалено }
   */
  router.delete("/:id", productGroups.delete);

  /**
   * @openapi
   * /api/product-groups:
   *   delete:
   *     summary: Удалить все группы
   *     responses:
   *       200: { description: Удалено }
   */
  router.delete("/", productGroups.deleteAll);

  app.use("/api/product-groups", router);
};