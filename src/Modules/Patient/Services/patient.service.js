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
        return res.status(201).json({message:"Patient Created Successfully",patient});
    } catch(error){
        res.status(500).json({message:error.message});
    }
};

export const getAllPatients = async (req,res) => {
    try {
        const patients = await prisma.patient.findMany();
        return res.status(200).json({message:"Patients Retrieved Successfully",patients})
    } catch (error) {
        res.status(500).json({message:error.message})
    }
};


export const getPatientById = async (req,res) => {
    try {
        const {id} = req.params;
        const patient = await prisma.patient.findUnique({where:{id}})
        return res.status(200).json({message:"Patient Retrieved Successfully",patient})
    } catch (error) {
        res.status(500).json({message:error.message})
    }
};


export const updatePatient = async (req,res) => {
    try {
        const {id} = req.params;
        const {name , phone , age } = req.body;

        const patient = await prisma.patient.update({
            where:{id},
            data:{
                name,
                phone,
                age
            },
        });

        return res.status(200).json({message:"Patient Updated Successfully",patient})
    } catch (error) {
        res.status(500).json({message:error.message})
    }
};

export const deletePatient = async (req,res) => {

    try {
        const {id} = req.params

        const patient = await prisma.patient.delete({where:{id}})
        return res.status(200).json({message:"Patient Deleted Successfully"})
    } catch (error) {
        return res.status(500).json({message:error.message})
    }
};

