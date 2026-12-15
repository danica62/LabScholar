module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('Citiranosti', {
      id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
      },
      brojCitata: { type: Sequelize.INTEGER, allowNull: false, defaultValue: 0 },
      datumProvere: { type: Sequelize.DATE, allowNull: false },
      publikacijaId: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { model: 'Publikacije', key: 'id' },
        onDelete: 'CASCADE'
      },
      izvorId: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { model: 'Izvori', key: 'id' }
      },
      createdAt: { type: Sequelize.DATE, allowNull: false },
      updatedAt: { type: Sequelize.DATE, allowNull: false }
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable('Citiranosti');
  }
};
