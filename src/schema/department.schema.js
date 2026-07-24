import mongoose from 'mongoose'

const departmentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  company: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Company',
    required: true
  }
}, {
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
})

departmentSchema.virtual('staff', {
  ref: 'Staff',
  localField: '_id',
  foreignField: 'department'
})

const Department = mongoose.model('Department', departmentSchema)

export default Department