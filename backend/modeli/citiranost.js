module.exports = (sequelize, DataTypes) => {
  return sequelize.define(
    'Citiranost',
    {
      brojCitata: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0 },
      datumProvere: { type: DataTypes.DATE, allowNull: false },
      publikacijaId: { type: DataTypes.INTEGER, allowNull: false },
      izvorId: { type: DataTypes.INTEGER, allowNull: false }
    },
    { tableName: 'Citiranosti' }
  );
};
