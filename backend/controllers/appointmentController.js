const { Appointment, Employee, User } = require('../models');
exports.getAll = async (req, res) => res.json(await Appointment.findAll({ include: [{ model: Employee, as: 'employee' }, { model: User, as: 'doctor', attributes: ['name'] }] }));
exports.create = async (req, res) => {
  const { identificationNumber, appointmentDate, reason } = req.body;
  const emp = await Employee.findOne({ where: { identificationNumber } });
  if (!emp) return res.status(404).json({ error: 'Empleado no encontrado' });
  const appt = await Appointment.create({
    employeeId: emp.id,
    appointmentDate,
    reason,
    status: 'scheduled'
  });
  res.status(201).json(appt);
};
exports.checkIn = async (req, res) => {
  const a = await Appointment.findByPk(req.params.id);
  a.status = 'checked-in';
  await a.save();
  res.json(a);
};
