-- Пример проверок для sale и saleitem (подправьте имена полей/значений под ваши модели)
ALTER TABLE sale
  ADD CONSTRAINT chk_sale_payment_method
    CHECK ("PaymentMethod" IN ('cash', 'card', 'online', 'mixed')),
  ADD CONSTRAINT chk_sale_total_amount
    CHECK ("TotalAmount" >= 0),
  ADD CONSTRAINT chk_sale_dates_order
    CHECK (
      ("PaidAt" IS NULL OR "PaidAt" >= "CreatedAt")
      AND ("IssuedAt" IS NULL OR ("PaidAt" IS NOT NULL AND "IssuedAt" >= "PaidAt"))
    );

ALTER TABLE saleitem
  ADD CONSTRAINT chk_saleitem_qty_positive CHECK ("Qty" > 0),
  ADD CONSTRAINT chk_saleitem_price_nonneg CHECK ("SalePrice" >= 0),
  ADD CONSTRAINT chk_saleitem_amount_nonneg CHECK ("LineAmount" >= 0);

ALTER TABLE productsku
  ADD CONSTRAINT chk_sku_price_nonneg CHECK ("CurrentPrice" >= 0),
  ADD CONSTRAINT chk_sku_stock_nonneg CHECK ("StockQty" >= 0);

ALTER TABLE client
  ADD CONSTRAINT chk_client_discount_range CHECK ("DiscountPct" >= 0 AND "DiscountPct" <= 100);