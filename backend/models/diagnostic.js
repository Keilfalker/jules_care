'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Diagnostic extends Model {
    static associate(models) {
      Diagnostic.belongsTo(models.OccupationalExam, { foreignKey: 'occupationalExamId' });
    }
  }
  Diagnostic.init({
    occupationalExamId: DataTypes.INTEGER,
    name: DataTypes.STRING,
    organicSystem: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'Diagnostic',
  });
  return Diagnostic;
};
