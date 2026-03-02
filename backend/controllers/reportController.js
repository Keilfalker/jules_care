const { MedicalRecord, Employee } = require('../models');
const { Op } = require('sequelize');
const ExcelJS = require('exceljs');
exports.getStats = async (req, res) => {
  const today = new Date(); today.setHours(0,0,0,0);
  const daily = await MedicalRecord.count({ where: { visitDate: { [Op.gte]: today } } });
  const first = new Date(today.getFullYear(), today.getMonth(), 1);
  const monthly = await MedicalRecord.count({ where: { visitDate: { [Op.gte]: first } } });
  res.json({ dailyVolume: daily, monthlyVolume: monthly });
};
exports.exportExcel = async (req, res) => {
  const records = await MedicalRecord.findAll({ include: [{ model: Employee, as: 'employee' }] });
  const wb = new ExcelJS.Workbook();
  const ws = wb.addWorksheet('Reporte');
  ws.columns = [
    { header: 'Fecha', key: 'date', width: 20 },
    { header: 'Empleado', key: 'employee', width: 30 },
    { header: 'Historia', key: 'history', width: 50 }
  ];
  records.forEach(r => ws.addRow({ date: r.visitDate, employee: `${r.employee.firstName} ${r.employee.lastName}`, history: r.medicalHistory }));
  res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
  res.setHeader('Content-Disposition', 'attachment; filename=reporte.xlsx');
  await wb.xlsx.write(res);
  res.end();
};
