import prisma from "../../../DB/prisma.js";

export const createTreatmentPlan = async (req,res) => {
    try {
        const {patientId,totalSessions,remainingSessions,notes,isActive} = req.body;

        const plan = await prisma.treatmentPlan.create({
            data:{
                patientId,
                totalSessions,
                remainingSessions,
                notes,
                isActive
            },
        });

        return res.status(201).json({message:"TreatmentPlan Created Successfully",plan})
    } catch (error) {
        res.status(500).json({message:error.message})
    }
};

export const getAllTreatmentPlans = async(req,res) => {
    try {
        const plans = await prisma.treatmentPlan.findMany()

        return res.status(200).json({message:"TreatmentPlans Retrieved Successfully",plans})
    } catch (error) {
        res.status(500).json({message:error.message})
    }
};

export const getTreatmentPlanById = async(req,res) => {
    try {
        const {id} = req.params;
        
        const plan = await prisma.treatmentPlan.findUnique({where:{id}})
        return res.status(200).json({message:"TreatmentPlan Retrieved Successfully",plan})
    } catch (error) {
        res.status(500).json({message:error.message})
    }
};

export const updateTreatmentPlan = async (req,res) => {
    try {
        const {id} = req.params;
        const {patientId,totalSessions,remainingSessions,notes,isActive} = req.body;

        const plan = await prisma.treatmentPlan.update({
            where:{id},
            data:{                
                patientId,
                totalSessions,
                remainingSessions,
                notes,
                isActive
            },
        });
        return res.status(200).json({message:"TreatmentPlan Updated Successfully",plan})
    } catch (error) {
        res.status(500).json({message:error.message})
    }
};

export const deleteTreatmentPlan = async (req,res) => {
    try {
        const {id} = req.params;

        const plan = await prisma.treatmentPlan.delete({where:{id}})
        return res.status(200).json({message:"TreatmentPlan Deleted Successfully"})
    } catch (error) {
        res.status(500).json({message:error.message})
    }
}