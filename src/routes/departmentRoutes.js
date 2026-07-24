import express from 'express'
import { getAllDepartment, getOneDepartment, createDepartment, updateDepartment, deleteDepartment } from '../controllers/departmentController.js'

const router = express.Router()

router.get('/', getAllDepartment)
router.get('/:id', getOneDepartment)
router.post('/', createDepartment)
router.put('/:id', updateDepartment)
router.delete('/:id', deleteDepartment)


export default router




