module.exports = (sequelize, DataTypes) => {
  const ProductModel = sequelize.define(
    "ProductModel",
    {
      IdModel: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        allowNull: false
      },
      ModelName: {
        type: DataTypes.STRING(100),
        allowNull: false,
        unique: true
      },
      ModelArticle: {
        type: DataTypes.STRING(64),
        allowNull: false,
        unique: true
      },
      IdGroup: {
        type: DataTypes.INTEGER,
        allowNull: false
      },
      IdBrand: {
        type: DataTypes.INTEGER,
        allowNull: false
      },
      TargetGroup: {
        type: DataTypes.STRING(50),
        allowNull: false
      },
      Description: {
        type: DataTypes.STRING(1000),
        allowNull: true
      }
    },
    {
      tableName: "productmodel",
      timestamps: false
    }
  );

  return ProductModel;
};