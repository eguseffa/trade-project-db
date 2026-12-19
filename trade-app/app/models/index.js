const dbConfig = require("../config/db.config.js");
const Sequelize = require("sequelize");

const sequelize = new Sequelize(dbConfig.DB, dbConfig.USER, dbConfig.PASSWORD, {
  host: dbConfig.HOST,
  port: dbConfig.port,
  dialect: dbConfig.dialect,
  pool: {
    max: dbConfig.pool.max,
    min: dbConfig.pool.min,
    acquire: dbConfig.pool.acquire,
    idle: dbConfig.pool.idle
  }
});

const db = {};
db.Sequelize = Sequelize;
db.sequelize = sequelize;

db.productGroups = require("./product-group.model.js")(sequelize, Sequelize);
db.brands = require("./brand.model.js")(sequelize, Sequelize);
db.productModels = require("./product-model.model.js")(sequelize, Sequelize);
db.productSKUs = require("./product-sku.model.js")(sequelize, Sequelize);
db.clients = require("./client.model.js")(sequelize, Sequelize);
db.employees = require("./employee.model.js")(sequelize, Sequelize);
db.sales = require("./sale.model.js")(sequelize, Sequelize);
db.saleItems = require("./sale-item.model.js")(sequelize, Sequelize);

// Рекурсивная иерархия групп товаров (E1 -> E1, CASCADE)
db.productGroups.hasMany(db.productGroups, {
  foreignKey: "IdBaseGroup",
  onDelete: "CASCADE"
});
db.productGroups.belongsTo(db.productGroups, {
  foreignKey: "IdBaseGroup",
  onDelete: "CASCADE"
});

// Бренд и группа -> модель товара (E2, E1 -> E3, RESTRICT)
db.productGroups.hasMany(db.productModels, {
  foreignKey: "IdGroup",
  onDelete: "RESTRICT"
});
db.productModels.belongsTo(db.productGroups, {
  foreignKey: "IdGroup",
  onDelete: "RESTRICT"
});

db.brands.hasMany(db.productModels, {
  foreignKey: "IdBrand",
  onDelete: "RESTRICT"
});
db.productModels.belongsTo(db.brands, {
  foreignKey: "IdBrand",
  onDelete: "RESTRICT"
});

// Модель -> SKU (E3 -> E4, RESTRICT)
db.productModels.hasMany(db.productSKUs, {
  foreignKey: "IdModel",
  onDelete: "RESTRICT"
});
db.productSKUs.belongsTo(db.productModels, {
  foreignKey: "IdModel",
  onDelete: "RESTRICT"
});

// Сотрудник и клиент -> продажа (E6, E5 -> E7, RESTRICT)
db.employees.hasMany(db.sales, {
  foreignKey: "IdEmployee",
  onDelete: "RESTRICT"
});
db.sales.belongsTo(db.employees, {
  foreignKey: "IdEmployee",
  onDelete: "RESTRICT"
});

db.clients.hasMany(db.sales, {
  foreignKey: "IdClient",
  onDelete: "RESTRICT"
});
db.sales.belongsTo(db.clients, {
  foreignKey: "IdClient",
  onDelete: "RESTRICT"
});

// Продажа и SKU -> позиции продажи (E7, E4 -> E8, RESTRICT)
db.sales.hasMany(db.saleItems, {
  foreignKey: "IdSale",
  onDelete: "RESTRICT"
});
db.saleItems.belongsTo(db.sales, {
  foreignKey: "IdSale",
  onDelete: "RESTRICT"
});

db.productSKUs.hasMany(db.saleItems, {
  foreignKey: "IdSKU",
  onDelete: "RESTRICT"
});
db.saleItems.belongsTo(db.productSKUs, {
  foreignKey: "IdSKU",
  onDelete: "RESTRICT"
});

module.exports = db;