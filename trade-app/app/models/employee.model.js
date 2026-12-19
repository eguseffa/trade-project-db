module.exports = (sequelize, DataTypes) => {
  const Employee = sequelize.define(
    "Employee",
    {
      IdEmployee: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        allowNull: false
      },
      FullName: {
        type: DataTypes.STRING(100),
        allowNull: false
      },
      PersonnelNo: {
        type: DataTypes.STRING(40),
        allowNull: false,
        unique: true
      },
      TaxId: {
        type: DataTypes.STRING(40),
        allowNull: false,
        unique: true
      },
      Position: {
        type: DataTypes.STRING(50),
        allowNull: false
      },
      HiredAt: {
        type: DataTypes.DATE,
        allowNull: false
      }
    },
    {
      tableName: "employee",
      timestamps: false
    }
  );

  return Employee;
};