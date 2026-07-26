import z from 'zod'

const studentSchema = z.object({
    roll_no: z.number(),


    name: z.string()
                .min(3,"Please Enter Full Name Of Student"),


    email: z.string() 
                .email("Enter The Valid Email For Student"),


    subject: z.string() 
                .min(2,"Please Enter Full Name Of Subject")
                .max(10, "Subject Name Can't Be Too Long")

})


const updateStudentSchema = studentSchema.partial()

export {studentSchema,updateStudentSchema}