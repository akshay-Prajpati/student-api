
import {studentSchema,updateStudentSchema} from '../validations/StudentValidate.js'

import 'dotenv/config'
import { PrismaClient } from '../generated/prisma/client.ts'
import { PrismaPg } from '@prisma/adapter-pg'

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL
})

const client = new PrismaClient({ adapter })

const createStudent = async(req,res) =>{
    try{
        const validData = studentSchema.parse(req.body)
        const student = await client.Student.create({data:
            validData
        })

        if(student)
        {
            res.status(200).json(student)
        }
    }
    catch(err){
        if(err.name === "ZodError")
        {
            res.status(400).json({message : err.issues})
        }
        res.status(500).json({message : err.message})
    }
}


const getAllStudents = async(req,res) =>{
    try
    {
        const students = await client.Student.findMany();
        if(students)
        {
            res.status(200).json(students)
        }
    }
    catch(err){
        if(err.name === "ZodError")
        {
            res.status(400).json({message : err.issues})
        }
        res.status(500).json({message : err.message})
    }
}


const updateStudent = async(req,res) =>{
    try{
        const validData = updateStudentSchema.parse(req.body)
        const roll_no = Number(req.params.id)
        const studentUpdate = await client.Student.update({
            where:{roll_no},
            data:validData
        })

        if(studentUpdate)
        {
            res.status(200).json({message:"Student Updated Successfully"},studentUpdate)
        }
    }
    catch(err)
    {
        if(err.name === "ZodError")
        {
            res.status(400).json({message : err.issues})
        }
        res.status(500).json({message:err.message})   
    }
}

const deleteStudent = async(req,res) =>{
    try{
        const roll_no = Number(req.params.id)
        const student = await client.Student.delete({
        where:{roll_no}
        })

        res.status(200).json({message: "Student Deleted Successfully"},student)
    }
    catch(err)
    {
        if(err.name === "ZodError")
        {
            res.status(400).json({message : err.issues})
        }
        res.status(500).json({message : err.message})
    }
}




const searchStudent = async(req,res) =>{
    try{
        const roll_no = Number(req.params.id)
        const student = await client.Student.findUnique({
            where:{roll_no}
        })
        if(student)
        {
            res.status(200).json(student)
        }
        else
        {
            res.status(500).json({message : "Student IS  Not Exist"})
        }
    }
    catch(err)
    {
        if(err.name === "ZodError")
        {
            res.status(400).json({message : err.issues})
        }
        res.status(500).json({message : err.message})
    }
}

export {getAllStudents,createStudent,updateStudent,deleteStudent,searchStudent}
