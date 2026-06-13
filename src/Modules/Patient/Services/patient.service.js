import prisma from "../../../DB/prisma.js";

export const createPatient = async (req,res) => {
    try {
        const {name,phone,age} = req.body;
        const patient = await prisma.patient.create({
            data:{
                name,
                phone,
                age
            },
        });
        res.status(201).json(patient);
    } catch(error){
        res.status(500).json({message:error.message});
    }
};

export const getAllPatients = async (req,res) => {
    try {
        const patients = await prisma.patient.findMany()
        return res.status(200).json(patients)
    } catch (error) {
        res.status(500).json({message:error.message})
    }
}


export const getPatientByID = async (req,res) => {
    try {
        const {id} = req.params;
        const patient = await prisma.patient.findUnique({where:{id}})
        return res.status(200).json(patient)
    } catch (error) {
        res.status(500).json({message:error.message})
    }
}