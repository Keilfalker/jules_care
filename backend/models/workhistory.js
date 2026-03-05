'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class WorkHistory extends Model {
    static associate(models) {
      WorkHistory.belongsTo(models.OccupationalExam, { foreignKey: 'occupationalExamId' });
    }
  }
  WorkHistory.init({
    occupationalExamId: DataTypes.INTEGER,
    company: DataTypes.STRING,
    from: DataTypes.DATE,
    to: DataTypes.DATE,
    schedule: DataTypes.STRING,
    industry: DataTypes.STRING,
    position: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'WorkHistory',
  });
  return WorkHistory;
};
