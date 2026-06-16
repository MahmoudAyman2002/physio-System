import prisma from "../../../DB/prisma.js";

export const createVisit = async (req,res) => {
    try {
        const{status,currentStep,totalSessionsRemaining , patientId} = req.body;
        const visit = await prisma.visit.create({
            data:{
                status,
                currentStep,
                totalSessionsRemaining,
                patientId
            },
        });
        return res.status(201).json({message:"Visit Created Successfully" , visit})
    } catch (error) {
        res.status(500).json({message:error.message})
    }
};


export const getAllVisits = async (req,res) => {
    try {
        const visits = await prisma.visit.findMany()
        return res.status(200).json({message:"Visits Retrieved Successfully",visits})
    } catch (error) {
        res.status(500).json({message:error.message})
    }
};

export const getVisitById = async(req,res) => {
    try {
        const {id} = req.params
        const visit = await prisma.visit.findUnique({where:{id}})
        return res.status(200).json({message:"Visit Retrieved Successfully",visit}) 
    } catch (error) {
        res.status(500).json({message:error.message})
    }
};

export const updateVisit = async (req,res) => {
    try {
        const {id} = req.params
        const{status,currentStep,totalSessionsRemaining , patientId} = req.body;
        const visit = await prisma.visit.update({
            where:{id},
            data:{
                status,
                currentStep,
                totalSessionsRemaining,
                patientId
            },
        });

        return res.status(200).json({message:"Visit Updated Successfully",visit})
    } catch (error) {
        res.status(500).json({message:error.message})
    }
};

export const deleteVisit = async(req,res) => {
    try {
        const {id} = req.params

        const visit = await prisma.visit.delete({where:{id}})
        return res.status(200).json({message:"Visit Deleted Successfully",visit})
    } catch (error) {
        res.status(500).json({message:error.message})
    }
}