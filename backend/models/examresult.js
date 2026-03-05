'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class ExamResult extends Model {
    static associate(models) {
      ExamResult.belongsTo(models.OccupationalExam, { foreignKey: 'occupationalExamId' });
    }
  }
  ExamResult.init({
    occupationalExamId: DataTypes.INTEGER,
    category: DataTypes.STRING,
    systemOrExam: DataTypes.STRING,
    result: DataTypes.TEXT
  }, {
    sequelize,
    modelName: 'ExamResult',
  });
  return ExamResult;
};
