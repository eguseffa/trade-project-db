module.exports = (sequelize, DataTypes) => {
  const ProductGroup = sequelize.define(
    "ProductGroup",
    {
      IdGroup: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        allowNull: false,
      },
      GroupName: {
        type: DataTypes.STRING(100),
        allowNull: false,
      },
      IdBaseGroup: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      Description: {
        type: DataTypes.STRING(1000),
        allowNull: true,
      },
    },
    {
      tableName: "productgroup",
      timestamps: false,
      indexes: [
        {
          unique: true,
          fields: ["id_base_group", "group_name"],
        },
      ],
    }
  );

  return ProductGroup;
};