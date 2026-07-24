import express from 'express'
import { getAllStaff, getOneStaff, createStaff, updateStaff, deleteStaff } from '../controllers/staffController.js'

const router = express.Router()

router.get('/', getAllStaff)
router.get('/:id', getOneStaff)
router.post('/', createStaff)
router.put('/:id', updateStaff)
router.delete('/:id', deleteStaff)

export default router