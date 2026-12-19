module.exports = (sequelize, DataTypes) => {
  const ProductSKU = sequelize.define(
    "ProductSKU",
    {
      IdSKU: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        allowNull: false
      },
      IdModel: {
        type: DataTypes.INTEGER,
        allowNull: false
      },
      SkuArticle: {
        type: DataTypes.STRING(64),
        allowNull: false,
        unique: true
      },
      Barcode: {
        type: DataTypes.STRING(64),
        allowNull: false,
        unique: true
      },
      SizeValue: {
        type: DataTypes.STRING(40),
        allowNull: false
      },
      Color: {
        type: DataTypes.STRING(50),
        allowNull: false
      },
      CurrentPrice: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
        validate: {
          min: 0
        }
      },
      StockQty: {
        type: DataTypes.INTEGER,
        allowNull: false,
        validate: {
          min: 0
        }
      }
    },
    {
      tableName: "productsku",
      timestamps: false
    }
  );

  return ProductSKU;
};