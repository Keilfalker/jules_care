'use strict';
module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('OccupationalExams', {
      id: { allowNull: false, autoIncrement: true, primaryKey: true, type: Sequelize.INTEGER },
      employeeId: { type: Sequelize.INTEGER, references: { model: 'Employees', key: 'id' } },
      userId: { type: Sequelize.INTEGER, references: { model: 'Users', key: 'id' } },
      date: { type: Sequelize.DATE },
      examType: { type: Sequelize.STRING }, // Pre-empleo, Pre-vacacional, etc.
      reason: { type: Sequelize.TEXT },
      currentIllness: { type: Sequelize.TEXT },
      observation: { type: Sequelize.TEXT },
      aptitudeStatus: { type: Sequelize.STRING }, // Elegible, Elegible con restricciones, etc.
      aptitudeObservation: { type: Sequelize.TEXT },
      conclusions: { type: Sequelize.TEXT },
      recommendations: { type: Sequelize.TEXT },
      habitSleep: { type: Sequelize.TEXT },
      habitFood: { type: Sequelize.TEXT },
      habitSexual: { type: Sequelize.TEXT },
      treatmentObservations: { type: Sequelize.TEXT },
      createdAt: { allowNull: false, type: Sequelize.DATE },
      updatedAt: { allowNull: false, type: Sequelize.DATE }
    });
  },
  down: async (queryInterface, Sequelize) => {
    await queryInterface.dropTable('OccupationalExams');
  }
};
