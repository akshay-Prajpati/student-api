import express from 'express'
import {getAllStudents,createStudent,updateStudent,deleteStudent,searchStudent} from '../controller/StudentController.js'

const routes = express.Router()


routes.get('/',getAllStudents);
routes.post('/',createStudent);
routes.put('/:id',updateStudent);
routes.delete('/:id',deleteStudent)
routes.get("/:id",searchStudent)

export default routes
