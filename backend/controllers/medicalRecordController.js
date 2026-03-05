const { MedicalRecord, Attachment } = require('../models');
exports.create = async (req, res) => {
  const r = await MedicalRecord.create({ ...req.body, userId: req.user.id, visitDate: new Date() });
  if (req.files) {
    for (const f of req.files) {
      await Attachment.create({ medicalRecordId: r.id, fileName: f.originalname, filePath: f.path, fileType: f.mimetype });
    }
  }
  res.status(201).json(r);
};
exports.getHistory = async (req, res) => res.json(await MedicalRecord.findAll({ where: { employeeId: req.params.employeeId }, include: [{ model: Attachment, as: 'attachments' }], order: [['visitDate', 'DESC']] }));
