module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.addColumn('Publikacije', 'brojCitata', {
      type: Sequelize.INTEGER,
      allowNull: false,
      defaultValue: 0
    });
    await queryInterface.addColumn('Publikacije', 'poslednjaProvera', {
      type: Sequelize.DATE
    });
  },

  async down(queryInterface) {
    await queryInterface.removeColumn('Publikacije', 'poslednjaProvera');
    await queryInterface.removeColumn('Publikacije', 'brojCitata');
  }
};
