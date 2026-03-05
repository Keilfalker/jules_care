'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Interconsulta extends Model {
    static associate(models) {
      Interconsulta.belongsTo(models.OccupationalExam, { foreignKey: 'occupationalExamId' });
    }
  }
  Interconsulta.init({
    occupationalExamId: DataTypes.INTEGER,
    specialty: DataTypes.STRING,
    doctorName: DataTypes.STRING,
    details: DataTypes.TEXT
  }, {
    sequelize,
    modelName: 'Interconsulta',
  });
  return Interconsulta;
};
