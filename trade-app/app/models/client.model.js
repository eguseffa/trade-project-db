module.exports = (sequelize, DataTypes) => {
  const Client = sequelize.define(
    "Client",
    {
      IdClient: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        allowNull: false
      },
      FullName: {
        type: DataTypes.STRING(100),
        allowNull: false
      },
      Phone: {
        type: DataTypes.STRING(40),
        allowNull: false,
        unique: true
      },
      LoyaltyCardNo: {
        type: DataTypes.STRING(40),
        allowNull: true,
        unique: true
      },
      DiscountPct: {
        type: DataTypes.DECIMAL(5, 2),
        allowNull: false,
        validate: {
          min: 0,
          max: 100
        }
      },
      RegisteredAt: {
        type: DataTypes.DATE,
        allowNull: false
      }
    },
    {
      tableName: "client",
      timestamps: false
    }
  );

  return Client;
};