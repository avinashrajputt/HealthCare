const router = require('express').Router()
const Doctor = require('../models/Doctor')
const auth = require('../middleware/auth')
router.post('/', auth, async (req, res) => {
  const doctor = await Doctor.create(req.body)
  res.json(doctor)
})
router.get('/', async (req, res) => {
  const doctors = await Doctor.find()
  res.json(doctors)
})
router.get('/:id', async (req, res) => {
  const doctor = await Doctor.findById(req.params.id)
  if (!doctor) return res.sendStatus(404)
  res.json(doctor)
})
router.put('/:id', auth, async (req, res) => {
  const doctor = await Doctor.findByIdAndUpdate(req.params.id, req.body, { new: true })
  if (!doctor) return res.sendStatus(404)
  res.json(doctor)
})
router.delete('/:id', auth, async (req, res) => {
  const doctor = await Doctor.findByIdAndDelete(req.params.id)
  if (!doctor) return res.sendStatus(404)
  res.json({ success: true })
})
module.exports = router
