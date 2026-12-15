module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('Publikacije', {
      id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
      },
      naslov: { type: Sequelize.STRING, allowNull: false },
      autori: { type: Sequelize.STRING, allowNull: false },
      godina: { type: Sequelize.INTEGER, allowNull: false },
      casopis: { type: Sequelize.STRING },
      doi: { type: Sequelize.STRING },
      tipId: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { model: 'TipoviPublikacija', key: 'id' }
      },
      istrazivacId: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { model: 'Korisnici', key: 'id' }
      },
      createdAt: { type: Sequelize.DATE, allowNull: false },
      updatedAt: { type: Sequelize.DATE, allowNull: false }
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable('Publikacije');
  }
};
