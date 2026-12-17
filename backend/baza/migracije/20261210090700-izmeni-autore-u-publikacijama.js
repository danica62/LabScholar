module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.changeColumn('Publikacije', 'autori', {
      type: Sequelize.TEXT,
      allowNull: false
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.changeColumn('Publikacije', 'autori', {
      type: Sequelize.STRING,
      allowNull: false
    });
  }
};
