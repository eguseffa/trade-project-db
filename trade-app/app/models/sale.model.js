module.exports = (sequelize, DataTypes) => {
  const Sale = sequelize.define(
    "Sale",
    {
      IdSale: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        allowNull: false
      },
      FiscalReceiptNo: {
        type: DataTypes.STRING(64),
        allowNull: false,
        unique: true
      },
      IdEmployee: {
        type: DataTypes.INTEGER,
        allowNull: false
      },
      IdClient: {
        type: DataTypes.INTEGER,
        allowNull: true
      },
      CreatedAt: {
        type: DataTypes.DATE,
        allowNull: false
      },
      PaidAt: {
        type: DataTypes.DATE,
        allowNull: true
      },
      IssuedAt: {
        type: DataTypes.DATE,
        allowNull: true
      },
      PaymentMethod: {
        type: DataTypes.STRING(50),
        allowNull: false,
        validate: {
          isIn: [["CASH", "CARD", "SBP", "BONUS"]]
        }
      },
      TotalAmount: {
        type: DataTypes.DECIMAL(12, 2),
        allowNull: false,
        validate: {
          min: 0
        }
      }
    },
    {
      tableName: "sale",
      timestamps: false
    }
  );

  return Sale;
};