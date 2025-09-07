const router = require('express').Router()
const Patient = require('../models/Patient')
const auth = require('../middleware/auth')
router.post('/', auth, async (req, res) => {
  const patient = await Patient.create({ ...req.body, createdBy: req.user.id })
  res.json(patient)
})
router.get('/', auth, async (req, res) => {
  const patients = await Patient.find({ createdBy: req.user.id })
  res.json(patients)
})
router.get('/:id', auth, async (req, res) => {
  const patient = await Patient.findOne({ _id: req.params.id, createdBy: req.user.id })
  if (!patient) return res.sendStatus(404)
  res.json(patient)
})
router.put('/:id', auth, async (req, res) => {
  const patient = await Patient.findOneAndUpdate(
    { _id: req.params.id, createdBy: req.user.id },
    req.body, { new: true }
  )
  if (!patient) return res.sendStatus(404)
  res.json(patient)
})
router.delete('/:id', auth, async (req, res) => {
  const patient = await Patient.findOneAndDelete({ _id: req.params.id, createdBy: req.user.id })
  if (!patient) return res.sendStatus(404)
  res.json({ success: true })
})
module.exports = router
