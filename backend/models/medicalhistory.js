'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class MedicalHistory extends Model {
    static associate(models) {
      MedicalHistory.belongsTo(models.OccupationalExam, { foreignKey: 'occupationalExamId' });
    }
  }
  MedicalHistory.init({
    occupationalExamId: DataTypes.INTEGER,
    allergiesMed: DataTypes.STRING,
    allergiesFood: DataTypes.STRING,
    surgeries: DataTypes.TEXT,
    trauma: DataTypes.TEXT,
    hospitalizations: DataTypes.TEXT,
    chronicDiseases: DataTypes.TEXT,
    familyBackground: DataTypes.TEXT,
    neckPain: DataTypes.BOOLEAN,
    lumbarPain: DataTypes.BOOLEAN,
    comfortableChair: DataTypes.BOOLEAN,
    workAccidents: DataTypes.BOOLEAN,
    trafficAccidents: DataTypes.BOOLEAN,
    observation: DataTypes.TEXT
  }, {
    sequelize,
    modelName: 'MedicalHistory',
    tableName: 'MedicalHistory'
  });
  return MedicalHistory;
};
