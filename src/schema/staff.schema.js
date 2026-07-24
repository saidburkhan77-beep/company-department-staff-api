import mongoose from 'mongoose'

const staffSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  position: {
    type: String,
    required: true
  },
  department: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Department',
    required: true
  }
})

const Staff = mongoose.model('Staff', staffSchema)

export default Staff
