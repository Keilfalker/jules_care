'use strict';
module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.addColumn('Employees', 'bloodGroup', { type: Sequelize.STRING });
    await queryInterface.addColumn('Employees', 'historyNumber', { type: Sequelize.STRING });
    await queryInterface.addColumn('Employees', 'countryOfBirth', { type: Sequelize.STRING });
    await queryInterface.addColumn('Employees', 'cityOfBirth', { type: Sequelize.STRING });
    await queryInterface.addColumn('Employees', 'educationLevel', { type: Sequelize.STRING });
    await queryInterface.addColumn('Employees', 'profession', { type: Sequelize.STRING });
    await queryInterface.addColumn('Employees', 'contractType', { type: Sequelize.STRING });
    await queryInterface.addColumn('Employees', 'company', { type: Sequelize.STRING });
    await queryInterface.addColumn('Employees', 'dependency', { type: Sequelize.STRING });
    await queryInterface.addColumn('Employees', 'jobTitle', { type: Sequelize.STRING });
    await queryInterface.addColumn('Employees', 'startDate', { type: Sequelize.DATE });
    await queryInterface.addColumn('Employees', 'maritalStatus', { type: Sequelize.STRING });
    await queryInterface.addColumn('Employees', 'numberOfChildren', { type: Sequelize.INTEGER });
    await queryInterface.addColumn('Employees', 'spouseName', { type: Sequelize.STRING });
    await queryInterface.addColumn('Employees', 'homeAddress', { type: Sequelize.TEXT });
    await queryInterface.addColumn('Employees', 'officeAddress', { type: Sequelize.TEXT });
    await queryInterface.addColumn('Employees', 'email', { type: Sequelize.STRING });
    await queryInterface.addColumn('Employees', 'phoneHome', { type: Sequelize.STRING });
    await queryInterface.addColumn('Employees', 'phoneMobile', { type: Sequelize.STRING });
    await queryInterface.addColumn('Employees', 'phoneOffice', { type: Sequelize.STRING });
    await queryInterface.addColumn('Employees', 'phoneFax', { type: Sequelize.STRING });
  },
  down: async (queryInterface, Sequelize) => {
    // Basic drop columns
  }
};
