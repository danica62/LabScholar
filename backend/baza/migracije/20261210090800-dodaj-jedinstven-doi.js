module.exports = {
  async up(queryInterface) {
    await queryInterface.addConstraint('Publikacije', {
      fields: ['doi'],
      type: 'unique',
      name: 'jedinstven_doi'
    });
  },

  async down(queryInterface) {
    await queryInterface.removeConstraint('Publikacije', 'jedinstven_doi');
  }
};
