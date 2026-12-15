module.exports = (sequelize, DataTypes) => {
  return sequelize.define(
    'Publikacija',
    {
      naslov: { type: DataTypes.STRING, allowNull: false },
      autori: { type: DataTypes.STRING, allowNull: false },
      godina: { type: DataTypes.INTEGER, allowNull: false },
      casopis: { type: DataTypes.STRING },
      doi: { type: DataTypes.STRING },
      tipId: { type: DataTypes.INTEGER, allowNull: false },
      istrazivacId: { type: DataTypes.INTEGER, allowNull: false }
    },
    { tableName: 'Publikacije' }
  );
};
