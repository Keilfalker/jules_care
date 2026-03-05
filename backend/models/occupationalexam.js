'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class OccupationalExam extends Model {
    static associate(models) {
      OccupationalExam.belongsTo(models.Employee, { foreignKey: 'employeeId', as: 'employee' });
      OccupationalExam.belongsTo(models.User, { foreignKey: 'userId', as: 'doctor' });
      OccupationalExam.hasOne(models.MedicalHistory, { foreignKey: 'occupationalExamId', as: 'medicalHistory' });
      OccupationalExam.hasMany(models.WorkHistory, { foreignKey: 'occupationalExamId', as: 'workHistories' });
      OccupationalExam.hasMany(models.RiskAnalysis, { foreignKey: 'occupationalExamId', as: 'riskAnalyses' });
      OccupationalExam.hasMany(models.Habit, { foreignKey: 'occupationalExamId', as: 'habits' });
      OccupationalExam.hasMany(models.ExamResult, { foreignKey: 'occupationalExamId', as: 'examResults' });
      OccupationalExam.hasMany(models.Diagnostic, { foreignKey: 'occupationalExamId', as: 'diagnostics' });
      OccupationalExam.hasMany(models.Interconsulta, { foreignKey: 'occupationalExamId', as: 'interconsultas' });
      OccupationalExam.hasMany(models.Treatment, { foreignKey: 'occupationalExamId', as: 'treatments' });
      OccupationalExam.hasMany(models.RestPeriod, { foreignKey: 'occupationalExamId', as: 'restPeriods' });
    }
  }
  OccupationalExam.init({
    employeeId: DataTypes.INTEGER,
    userId: DataTypes.INTEGER,
    date: DataTypes.DATE,
    examType: DataTypes.STRING,
    reason: DataTypes.TEXT,
    currentIllness: DataTypes.TEXT,
    observation: DataTypes.TEXT,
    aptitudeStatus: DataTypes.STRING,
    aptitudeObservation: DataTypes.TEXT,
    conclusions: DataTypes.TEXT,
    recommendations: DataTypes.TEXT,
    habitSleep: DataTypes.TEXT,
    habitFood: DataTypes.TEXT,
    habitSexual: DataTypes.TEXT,
    treatmentObservations: DataTypes.TEXT
  }, {
    sequelize,
    modelName: 'OccupationalExam',
  });
  return OccupationalExam;
};
