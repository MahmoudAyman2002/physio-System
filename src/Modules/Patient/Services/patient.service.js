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

