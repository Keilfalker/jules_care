'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Treatment extends Model {
    static associate(models) {
      Treatment.belongsTo(models.OccupationalExam, { foreignKey: 'occupationalExamId' });
    }
  }
  Treatment.init({
    occupationalExamId: DataTypes.INTEGER,
    medication: DataTypes.STRING,
    presentation: DataTypes.STRING,
    concentration: DataTypes.STRING,
    frequency: DataTypes.STRING,
    duration: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'Treatment',
  });
  return Treatment;
};
