module.exports = (sequelize, DataTypes) => {
  return sequelize.define(
    'Izvor',
    {
      naziv: { type: DataTypes.STRING, allowNull: false },
      sifra: { type: DataTypes.STRING, allowNull: false },
      adresa: { type: DataTypes.STRING },
      aktivan: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: true }
    },
    { tableName: 'Izvori' }
  );
};
