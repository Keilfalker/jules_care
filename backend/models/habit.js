'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Habit extends Model {
    static associate(models) {
      Habit.belongsTo(models.OccupationalExam, { foreignKey: 'occupationalExamId' });
    }
  }
  Habit.init({
    occupationalExamId: DataTypes.INTEGER,
    type: DataTypes.STRING,
    status: DataTypes.BOOLEAN,
    quantity: DataTypes.STRING,
    time: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'Habit',
  });
  return Habit;
};
