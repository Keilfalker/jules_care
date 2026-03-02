const { Appointment, Employee, User } = require('../models');
exports.getAll = async (req, res) => res.json(await Appointment.findAll({ include: [{ model: Employee, as: 'employee' }, { model: User, as: 'doctor', attributes: ['name'] }] }));
exports.create = async (req, res) => res.status(201).json(await Appointment.create(req.body));
exports.checkIn = async (req, res) => {
  const a = await Appointment.findByPk(req.params.id);
  a.status = 'checked-in';
  await a.save();
  res.json(a);
};
