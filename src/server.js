import express from 'express'
import mongoose from 'mongoose'
import { config } from 'dotenv'
config()

import companyRoutes from './routes/companyRoutes.js'
import departmentRoutes from './routes/departmentRoutes.js'
import staffRoutes from './routes/staffRoutes.js'

const app = express()

app.use(express.json())

app.use('/api/company', companyRoutes)
app.use('/api/department', departmentRoutes)
app.use('/api/staff', staffRoutes)

app.listen(process.env.API_PORT, () => console.log('Server running on port'))

await mongoose.connect(process.env.MONGO_URI)
console.log('Database connected')
