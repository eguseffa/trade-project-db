module.exports = (db) => {
  const {
    productGroups,
    brands,
    productModels,
    productSKUs,
    clients,
    employees,
    sales,
    saleItems,
  } = db;

  productGroups.belongsTo(productGroups, {
    as: "BaseGroup",
    foreignKey: "IdBaseGroup",
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  });
  productGroups.hasMany(productGroups, {
    as: "SubGroups",
    foreignKey: "IdBaseGroup",
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  });

  productModels.belongsTo(productGroups, {
    foreignKey: "IdGroup",
    onDelete: "RESTRICT",
    onUpdate: "CASCADE",
  });
  productGroups.hasMany(productModels, {
    foreignKey: "IdGroup",
    onDelete: "RESTRICT",
    onUpdate: "CASCADE",
  });

  productModels.belongsTo(brands, {
    foreignKey: "IdBrand",
    onDelete: "RESTRICT",
    onUpdate: "CASCADE",
  });
  brands.hasMany(productModels, {
    foreignKey: "IdBrand",
    onDelete: "RESTRICT",
    onUpdate: "CASCADE",
  });

  productSKUs.belongsTo(productModels, {
    foreignKey: "IdModel",
    onDelete: "RESTRICT",
    onUpdate: "CASCADE",
  });
  productModels.hasMany(productSKUs, {
    foreignKey: "IdModel",
    onDelete: "RESTRICT",
    onUpdate: "CASCADE",
  });

  sales.belongsTo(employees, {
    foreignKey: "IdEmployee",
    onDelete: "RESTRICT",
    onUpdate: "CASCADE",
  });
  employees.hasMany(sales, {
    foreignKey: "IdEmployee",
    onDelete: "RESTRICT",
    onUpdate: "CASCADE",
  });

  sales.belongsTo(clients, {
    foreignKey: "IdClient",
    onDelete: "RESTRICT",
    onUpdate: "CASCADE",
  });
  clients.hasMany(sales, {
    foreignKey: "IdClient",
    onDelete: "RESTRICT",
    onUpdate: "CASCADE",
  });

  saleItems.belongsTo(sales, {
    foreignKey: "IdSale",
    onDelete: "RESTRICT",
    onUpdate: "CASCADE",
  });
  sales.hasMany(saleItems, {
    foreignKey: "IdSale",
    onDelete: "RESTRICT",
    onUpdate: "CASCADE",
  });

  saleItems.belongsTo(productSKUs, {
    foreignKey: "IdSKU",
    onDelete: "RESTRICT",
    onUpdate: "CASCADE",
  });
  productSKUs.hasMany(saleItems, {
    foreignKey: "IdSKU",
    onDelete: "RESTRICT",
    onUpdate: "CASCADE",
  });
};