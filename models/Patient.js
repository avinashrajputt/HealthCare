const mongoose = require('mongoose')
const PatientSchema = new mongoose.Schema({
  name: String,
  age: Number,
  gender: String,
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
})
module.exports = mongoose.model('Patient', PatientSchema)
