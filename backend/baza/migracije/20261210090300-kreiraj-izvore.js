module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('Izvori', {
      id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
      },
      naziv: { type: Sequelize.STRING, allowNull: false },
      sifra: { type: Sequelize.STRING, allowNull: false },
      adresa: { type: Sequelize.STRING },
      aktivan: { type: Sequelize.BOOLEAN, allowNull: false, defaultValue: true },
      createdAt: { type: Sequelize.DATE, allowNull: false },
      updatedAt: { type: Sequelize.DATE, allowNull: false }
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable('Izvori');
  }
};
