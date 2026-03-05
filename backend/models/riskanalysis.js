'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class RiskAnalysis extends Model {
    static associate(models) {
      RiskAnalysis.belongsTo(models.OccupationalExam, { foreignKey: 'occupationalExamId' });
    }
  }
  RiskAnalysis.init({
    occupationalExamId: DataTypes.INTEGER,
    type: DataTypes.STRING,
    riskCategory: DataTypes.STRING,
    riskName: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'RiskAnalysis',
  });
  return RiskAnalysis;
};
