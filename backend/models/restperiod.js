'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class RestPeriod extends Model {
    static associate(models) {
      RestPeriod.belongsTo(models.OccupationalExam, { foreignKey: 'occupationalExamId' });
    }
  }
  RestPeriod.init({
    occupationalExamId: DataTypes.INTEGER,
    from: DataTypes.DATE,
    to: DataTypes.DATE,
    issuer: DataTypes.STRING,
    reason: DataTypes.STRING,
    observation: DataTypes.TEXT
  }, {
    sequelize,
    modelName: 'RestPeriod',
  });
  return RestPeriod;
};
