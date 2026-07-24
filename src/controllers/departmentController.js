import Department from '../schema/department.schema.js'

export const getAllDepartment = async (req, res) => {
  try {
    const departments = await Department.find().populate('company').populate('staff')
    res.status(200).json(departments)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}
export const getOneDepartment = async (req, res) => {
  try {
    const department = await Department.findById(req.params.id).populate('company').populate('staff')
    if (!department) {
      return res.status(404).json({ message: 'Department topilmadi' })
    }
    res.status(200).json(department)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}
export const createDepartment = async (req, res) => {
  try {
    const department = await Department.create(req.body)
    res.status(201).json(department)
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
}

export const updateDepartment = async (req, res) => {
  try {
    const department = await Department.findByIdAndUpdate(req.params.id, req.body, { new: true })
    if (!department) {
      return res.status(404).json({ message: 'Department topilmadi' })
    }
    res.status(200).json(department)
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
}
export const deleteDepartment = async (req, res) => {
  try {
    const department = await Department.findByIdAndDelete(req.params.id)
    if (!department) {
      return res.status(404).json({ message: 'Department topilmadi' })
    }
    res.status(200).json({ message: 'Department ochirildi' })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}