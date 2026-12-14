module.exports = (sequelize, DataTypes) => {
  return sequelize.define(
    'Korisnik',
    {
      ime: { type: DataTypes.STRING, allowNull: false },
      email: { type: DataTypes.STRING, allowNull: false, unique: true },
      lozinka: { type: DataTypes.STRING, allowNull: false },
      uloga: { type: DataTypes.STRING, allowNull: false, defaultValue: 'istrazivac' },
      zvanje: { type: DataTypes.STRING }
    },
    { tableName: 'Korisnici' }
  );
};
