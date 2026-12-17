module.exports = (sequelize, DataTypes) => {
  return sequelize.define(
    'Publikacija',
    {
      naslov: { type: DataTypes.STRING, allowNull: false },
      autori: { type: DataTypes.TEXT, allowNull: false },
      godina: { type: DataTypes.INTEGER, allowNull: false },
      casopis: { type: DataTypes.STRING },
      doi: { type: DataTypes.STRING, unique: true },
      brojCitata: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0 },
      poslednjaProvera: { type: DataTypes.DATE },
      tipId: { type: DataTypes.INTEGER, allowNull: false },
      istrazivacId: { type: DataTypes.INTEGER, allowNull: false }
    },
    { tableName: 'Publikacije' }
  );
};
