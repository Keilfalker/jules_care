'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class MedicalRecord extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      MedicalRecord.belongsTo(models.Employee, { foreignKey: 'employeeId', as: 'employee' });
      MedicalRecord.hasMany(models.Attachment, { foreignKey: 'medicalRecordId', as: 'attachments' });
    }
  }
  MedicalRecord.init({
    employeeId: DataTypes.INTEGER,
    userId: DataTypes.INTEGER,
    visitDate: DataTypes.DATE,
    medicalHistory: DataTypes.TEXT,
    treatment: DataTypes.TEXT,
    specialistReferral: DataTypes.TEXT
  }, {
    sequelize,
    modelName: 'MedicalRecord',
  });
  return MedicalRecord;
};