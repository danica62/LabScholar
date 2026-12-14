module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('Korisnici', {
      id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
      },
      ime: { type: Sequelize.STRING, allowNull: false },
      email: { type: Sequelize.STRING, allowNull: false, unique: true },
      lozinka: { type: Sequelize.STRING, allowNull: false },
      uloga: { type: Sequelize.STRING, allowNull: false, defaultValue: 'istrazivac' },
      zvanje: { type: Sequelize.STRING },
      createdAt: { type: Sequelize.DATE, allowNull: false },
      updatedAt: { type: Sequelize.DATE, allowNull: false }
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable('Korisnici');
  }
};
