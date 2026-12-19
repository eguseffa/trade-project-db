module.exports = (sequelize, DataTypes) => {
  const Brand = sequelize.define(
    "Brand",
    {
      IdBrand: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        allowNull: false
      },
      BrandName: {
        type: DataTypes.STRING(100),
        allowNull: false,
        unique: true
      },
      Country: {
        type: DataTypes.STRING(50),
        allowNull: true
      }
    },
    {
      tableName: "brand",
      timestamps: false
    }
  );

  return Brand;
};