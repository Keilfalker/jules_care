'use strict';
module.exports = {
  up: async (queryInterface, Sequelize) => {
    // Medical History
    await queryInterface.createTable('MedicalHistory', {
      id: { allowNull: false, autoIncrement: true, primaryKey: true, type: Sequelize.INTEGER },
      occupationalExamId: { type: Sequelize.INTEGER, references: { model: 'OccupationalExams', key: 'id' } },
      allergiesMed: { type: Sequelize.STRING },
      allergiesFood: { type: Sequelize.STRING },
      surgeries: { type: Sequelize.TEXT },
      trauma: { type: Sequelize.TEXT },
      hospitalizations: { type: Sequelize.TEXT },
      chronicDiseases: { type: Sequelize.TEXT },
      familyBackground: { type: Sequelize.TEXT },
      neckPain: { type: Sequelize.BOOLEAN },
      lumbarPain: { type: Sequelize.BOOLEAN },
      comfortableChair: { type: Sequelize.BOOLEAN },
      workAccidents: { type: Sequelize.BOOLEAN },
      trafficAccidents: { type: Sequelize.BOOLEAN },
      observation: { type: Sequelize.TEXT },
      createdAt: { allowNull: false, type: Sequelize.DATE },
      updatedAt: { allowNull: false, type: Sequelize.DATE }
    });

    // Work History
    await queryInterface.createTable('WorkHistories', {
      id: { allowNull: false, autoIncrement: true, primaryKey: true, type: Sequelize.INTEGER },
      occupationalExamId: { type: Sequelize.INTEGER, references: { model: 'OccupationalExams', key: 'id' } },
      company: { type: Sequelize.STRING },
      from: { type: Sequelize.DATE },
      to: { type: Sequelize.DATE },
      schedule: { type: Sequelize.STRING },
      industry: { type: Sequelize.STRING },
      position: { type: Sequelize.STRING },
      createdAt: { allowNull: false, type: Sequelize.DATE },
      updatedAt: { allowNull: false, type: Sequelize.DATE }
    });

    // Risk Analysis
    await queryInterface.createTable('RiskAnalyses', {
      id: { allowNull: false, autoIncrement: true, primaryKey: true, type: Sequelize.INTEGER },
      occupationalExamId: { type: Sequelize.INTEGER, references: { model: 'OccupationalExams', key: 'id' } },
      type: { type: Sequelize.STRING }, // Anterior, Actual
      riskCategory: { type: Sequelize.STRING }, // Fisico, Mecanico, Quimico, etc.
      riskName: { type: Sequelize.STRING },
      createdAt: { allowNull: false, type: Sequelize.DATE },
      updatedAt: { allowNull: false, type: Sequelize.DATE }
    });

    // Habits
    await queryInterface.createTable('Habits', {
      id: { allowNull: false, autoIncrement: true, primaryKey: true, type: Sequelize.INTEGER },
      occupationalExamId: { type: Sequelize.INTEGER, references: { model: 'OccupationalExams', key: 'id' } },
      type: { type: Sequelize.STRING }, // Alcohol, Tabaco, etc.
      status: { type: Sequelize.BOOLEAN },
      quantity: { type: Sequelize.STRING },
      time: { type: Sequelize.STRING },
      createdAt: { allowNull: false, type: Sequelize.DATE },
      updatedAt: { allowNull: false, type: Sequelize.DATE }
    });
  },
  down: async (queryInterface, Sequelize) => {
    await queryInterface.dropTable('MedicalHistory');
    await queryInterface.dropTable('WorkHistories');
    await queryInterface.dropTable('RiskAnalyses');
    await queryInterface.dropTable('Habits');
  }
};
