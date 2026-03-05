'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Employee extends Model {
    static associate(models) {
      Employee.hasMany(models.Appointment, { foreignKey: 'employeeId', as: 'appointments' });
      Employee.hasMany(models.MedicalRecord, { foreignKey: 'employeeId', as: 'medicalRecords' });
      Employee.hasMany(models.OccupationalExam, { foreignKey: 'employeeId', as: 'occupationalExams' });
    }
  }
  Employee.init({
    firstName: DataTypes.STRING,
    lastName: DataTypes.STRING,
    identificationNumber: DataTypes.STRING,
    birthDate: DataTypes.DATE,
    gender: DataTypes.STRING,
    department: DataTypes.STRING,
    bloodGroup: DataTypes.STRING,
    historyNumber: DataTypes.STRING,
    countryOfBirth: DataTypes.STRING,
    cityOfBirth: DataTypes.STRING,
    educationLevel: DataTypes.STRING,
    profession: DataTypes.STRING,
    contractType: DataTypes.STRING,
    company: DataTypes.STRING,
    dependency: DataTypes.STRING,
    jobTitle: DataTypes.STRING,
    startDate: DataTypes.DATE,
    maritalStatus: DataTypes.STRING,
    numberOfChildren: DataTypes.INTEGER,
    spouseName: DataTypes.STRING,
    homeAddress: DataTypes.TEXT,
    officeAddress: DataTypes.TEXT,
    email: DataTypes.STRING,
    phoneHome: DataTypes.STRING,
    phoneMobile: DataTypes.STRING,
    phoneOffice: DataTypes.STRING,
    phoneFax: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'Employee',
  });
  return Employee;
};
