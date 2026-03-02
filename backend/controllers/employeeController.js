const { Employee } = require('../models');
exports.getAll = async (req, res) => res.json(await Employee.findAll());
exports.getById = async (req, res) => res.json(await Employee.findByPk(req.params.id));
exports.create = async (req, res) => res.status(201).json(await Employee.create(req.body));
exports.update = async (req, res) => {
  await Employee.update(req.body, { where: { id: req.params.id } });
  res.json(await Employee.findByPk(req.params.id));
};
