const {
  OccupationalExam, MedicalHistory, WorkHistory, RiskAnalysis, Habit,
  ExamResult, Diagnostic, Interconsulta, Treatment, RestPeriod, sequelize
} = require('../models');

exports.createExam = async (req, res) => {
  const t = await sequelize.transaction();
  try {
    const {
      employeeId, examType, reason, currentIllness, observation,
      aptitudeStatus, aptitudeObservation, conclusions, recommendations,
      habitSleep, habitFood, habitSexual, treatmentObservations,
      medicalHistory, workHistories, riskAnalyses, habits,
      examResults, diagnostics, interconsultas, treatments, restPeriods
    } = req.body;

    const exam = await OccupationalExam.create({
      employeeId, userId: req.user.id, date: new Date(), examType, reason, currentIllness,
      observation, aptitudeStatus, aptitudeObservation, conclusions, recommendations,
      habitSleep, habitFood, habitSexual, treatmentObservations
    }, { transaction: t });

    if (medicalHistory) await MedicalHistory.create({ ...medicalHistory, occupationalExamId: exam.id }, { transaction: t });

    const createRelated = async (model, data) => {
      if (data && Array.isArray(data)) {
        for (const item of data) {
          await model.create({ ...item, occupationalExamId: exam.id }, { transaction: t });
        }
      }
    };

    await createRelated(WorkHistory, workHistories);
    await createRelated(RiskAnalysis, riskAnalyses);
    await createRelated(Habit, habits);
    await createRelated(ExamResult, examResults);
    await createRelated(Diagnostic, diagnostics);
    await createRelated(Interconsulta, interconsultas);
    await createRelated(Treatment, treatments);
    await createRelated(RestPeriod, restPeriods);

    await t.commit();
    res.status(201).json(exam);
  } catch (error) {
    await t.rollback();
    res.status(400).json({ error: error.message });
  }
};

exports.getEmployeeExams = async (req, res) => {
  try {
    const exams = await OccupationalExam.findAll({
      where: { employeeId: req.params.employeeId },
      include: [
        { model: MedicalHistory, as: 'medicalHistory' },
        { model: WorkHistory, as: 'workHistories' },
        { model: RiskAnalysis, as: 'riskAnalyses' },
        { model: Habit, as: 'habits' },
        { model: ExamResult, as: 'examResults' },
        { model: Diagnostic, as: 'diagnostics' },
        { model: Interconsulta, as: 'interconsultas' },
        { model: Treatment, as: 'treatments' },
        { model: RestPeriod, as: 'restPeriods' }
      ],
      order: [['date', 'DESC']]
    });
    res.json(exams);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
