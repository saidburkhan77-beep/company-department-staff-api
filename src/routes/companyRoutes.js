import express from 'express'
import { getAllCompany, getOneCompany, createCompany, updateCompany, deleteCompany } from '../controllers/companyController.js'

const router = express.Router()

router.get('/', getAllCompany)
router.get('/:id', getOneCompany)
router.post('/', createCompany)
router.put('/:id', updateCompany)
router.delete('/:id', deleteCompany)

export default router