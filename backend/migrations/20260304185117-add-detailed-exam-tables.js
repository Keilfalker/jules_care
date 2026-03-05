'use strict';
module.exports = {
  up: async (queryInterface, Sequelize) => {
    // Functional/Physical/Lab Exams
    await queryInterface.createTable('ExamResults', {
      id: { allowNull: false, autoIncrement: true, primaryKey: true, type: Sequelize.INTEGER },
      occupationalExamId: { type: Sequelize.INTEGER, references: { model: 'OccupationalExams', key: 'id' } },
      category: { type: Sequelize.STRING }, // Funcional, Fisico, Laboratorio
      systemOrExam: { type: Sequelize.STRING },
      result: { type: Sequelize.TEXT },
      createdAt: { allowNull: false, type: Sequelize.DATE },
      updatedAt: { allowNull: false, type: Sequelize.DATE }
    });

    // Diagnostics
    await queryInterface.createTable('Diagnostics', {
      id: { allowNull: false, autoIncrement: true, primaryKey: true, type: Sequelize.INTEGER },
      occupationalExamId: { type: Sequelize.INTEGER, references: { model: 'OccupationalExams', key: 'id' } },
      name: { type: Sequelize.STRING },
      organicSystem: { type: Sequelize.STRING },
      createdAt: { allowNull: false, type: Sequelize.DATE },
      updatedAt: { allowNull: false, type: Sequelize.DATE }
    });

    // Interconsultas
    await queryInterface.createTable('Interconsultas', {
      id: { allowNull: false, autoIncrement: true, primaryKey: true, type: Sequelize.INTEGER },
      occupationalExamId: { type: Sequelize.INTEGER, references: { model: 'OccupationalExams', key: 'id' } },
      specialty: { type: Sequelize.STRING },
      doctorName: { type: Sequelize.STRING },
      details: { type: Sequelize.TEXT },
      createdAt: { allowNull: false, type: Sequelize.DATE },
      updatedAt: { allowNull: false, type: Sequelize.DATE }
    });

    // Treatments (Indications)
    await queryInterface.createTable('Treatments', {
      id: { allowNull: false, autoIncrement: true, primaryKey: true, type: Sequelize.INTEGER },
      occupationalExamId: { type: Sequelize.INTEGER, references: { model: 'OccupationalExams', key: 'id' } },
      medication: { type: Sequelize.STRING },
      presentation: { type: Sequelize.STRING },
      concentration: { type: Sequelize.STRING },
      frequency: { type: Sequelize.STRING },
      duration: { type: Sequelize.STRING },
      createdAt: { allowNull: false, type: Sequelize.DATE },
      updatedAt: { allowNull: false, type: Sequelize.DATE }
    });

    // Rest Periods
    await queryInterface.createTable('RestPeriods', {
      id: { allowNull: false, autoIncrement: true, primaryKey: true, type: Sequelize.INTEGER },
      occupationalExamId: { type: Sequelize.INTEGER, references: { model: 'OccupationalExams', key: 'id' } },
      from: { type: Sequelize.DATE },
      to: { type: Sequelize.DATE },
      issuer: { type: Sequelize.STRING },
      reason: { type: Sequelize.STRING },
      observation: { type: Sequelize.TEXT },
      createdAt: { allowNull: false, type: Sequelize.DATE },
      updatedAt: { allowNull: false, type: Sequelize.DATE }
    });
  },
  down: async (queryInterface, Sequelize) => {
    await queryInterface.dropTable('ExamResults');
    await queryInterface.dropTable('Diagnostics');
    await queryInterface.dropTable('Interconsultas');
    await queryInterface.dropTable('Treatments');
    await queryInterface.dropTable('RestPeriods');
  }
};
