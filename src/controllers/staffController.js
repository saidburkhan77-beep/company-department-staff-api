import Staff from '../schema/staff.schema.js'

export const getAllStaff = async (req, res) => {
  try {
    const staff = await Staff.find().populate('department')
    res.status(200).json(staff)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

export const getOneStaff = async (req, res) => {
  try {
    const staff = await Staff.findById(req.params.id).populate('department')
    if (!staff) {
      return res.status(404).json({ message: 'Staff topilmadi' })
    }
    res.status(200).json(staff)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

export const createStaff = async (req, res) => {
  try {
    const staff = await Staff.create(req.body)
    res.status(201).json(staff)
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
}

export const updateStaff = async (req, res) => {
  try {
    const staff = await Staff.findByIdAndUpdate(req.params.id, req.body, { new: true })
    if (!staff) {
      return res.status(404).json({ message: 'Staff topilmadi' })
    }
    res.status(200).json(staff)
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
}

export const deleteStaff = async (req, res) => {
  try {
    const staff = await Staff.findByIdAndDelete(req.params.id)
    if (!staff) {
      return res.status(404).json({ message: 'Staff topilmadi' })
    }
    res.status(200).json({ message: 'Staff ochirildi' })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}
