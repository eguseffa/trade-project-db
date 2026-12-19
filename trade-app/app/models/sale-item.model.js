module.exports = (sequelize, DataTypes) => {
  const SaleItem = sequelize.define(
    "SaleItem",
    {
      IdSale: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        allowNull: false
      },
      LineNo: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        allowNull: false
      },
      IdSKU: {
        type: DataTypes.INTEGER,
        allowNull: false
      },
      Qty: {
        type: DataTypes.INTEGER,
        allowNull: false,
        validate: {
          min: 1
        }
      },
      SalePrice: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
        validate: {
          min: 0
        }
      },
      LineAmount: {
        type: DataTypes.DECIMAL(12, 2),
        allowNull: false,
        validate: {
          min: 0
        }
      }
    },
    {
      tableName: "saleitem",
      timestamps: false
    }
  );

  return SaleItem;
};