import mongoose from 'mongoose'

const companySchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  address: {
    type: String,
    required: true
  }
}, {
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
})

companySchema.virtual('departments', {
  ref: 'Department',
  localField: '_id',
  foreignField: 'company'
})

const Company = mongoose.model('Company', companySchema)

export default Company