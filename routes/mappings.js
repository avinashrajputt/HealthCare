const router = require('express').Router()
const Mapping = require('../models/Mapping')
const Patient = require('../models/Patient')
const Doctor = require('../models/Doctor')
const auth = require('../middleware/auth')
router.post('/', auth, async (req, res) => {
  const { patient, doctor } = req.body
  if (!(await Patient.findById(patient)) || !(await Doctor.findById(doctor))) return res.sendStatus(400)
  const mapping = await Mapping.create({ patient, doctor })
  res.json(mapping)
})
router.get('/', async (req, res) => {
  const mappings = await Mapping.find().populate('patient doctor')
  res.json(mappings)
})
router.get('/:patient_id', async (req, res) => {
  const mappings = await Mapping.find({ patient: req.params.patient_id }).populate('doctor')
  res.json(mappings)
})
router.delete('/:id', auth, async (req, res) => {
  const mapping = await Mapping.findByIdAndDelete(req.params.id)
  if (!mapping) return res.sendStatus(404)
  res.json({ success: true })
})
module.exports = router
