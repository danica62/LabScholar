module.exports = (sequelize, DataTypes) => {
  return sequelize.define(
    'TipPublikacije',
    {
      naziv: { type: DataTypes.STRING, allowNull: false }
    },
    { tableName: 'TipoviPublikacija' }
  );
};
