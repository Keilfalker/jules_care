const { OccupationalExam, Employee } = require('../models');
const ExcelJS = require('exceljs');

exports.exportOccupational = async (req, res) => {
  try {
    const exams = await OccupationalExam.findAll({
      include: [{ model: Employee, as: 'employee' }]
    });

    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet('Historia Ocupacional');

    worksheet.columns = [
      { header: 'Fecha', key: 'date', width: 15 },
      { header: 'Empleado', key: 'name', width: 25 },
      { header: 'ID', key: 'idNum', width: 15 },
      { header: 'Tipo Exam', key: 'type', width: 20 },
      { header: 'Aptitud', key: 'aptitude', width: 25 },
      { header: 'Conclusiones', key: 'conclusions', width: 40 }
    ];

    exams.forEach(e => {
      worksheet.addRow({
        date: e.date,
        name: `\${e.employee.firstName} \${e.employee.lastName}`,
        idNum: e.employee.identificationNumber,
        type: e.examType,
        aptitude: e.aptitudeStatus,
        conclusions: e.conclusions
      });
    });

    res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    res.setHeader('Content-Disposition', 'attachment; filename=reporte_ocupacional.xlsx');
    await workbook.xlsx.write(res);
    res.end();
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
