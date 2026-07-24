import Company from '../schema/company.schema.js'

export const getAllCompany = async (req, res) => {
  try {
    const companies = await Company.find().populate('departments')
    res.status(200).json(companies)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

export const getOneCompany = async (req, res) => {
  try {
    const company = await Company.findById(req.params.id).populate('departments')
    if (!company) {
      return res.status(404).json({ message: 'Company topilmadi' })
    }
    res.status(200).json(company)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

export const createCompany = async (req, res) => {
  try {
    const company = await Company.create(req.body)
    res.status(201).json(company)
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
}

export const updateCompany = async (req, res) => {
  try {
    const company = await Company.findByIdAndUpdate(req.params.id, req.body, { new: true })
    if (!company) {
      return res.status(404).json({ message: 'Company topilmadi' })
    }
    res.status(200).json(company)
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
}

export const deleteCompany = async (req, res) => {
  try {
    const company = await Company.findByIdAndDelete(req.params.id)
    if (!company) {
      return res.status(404).json({ message: 'Company topilmadi' })
    }
    res.status(200).json({ message: 'Company ochirildi' })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}