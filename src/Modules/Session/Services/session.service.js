import prisma from "../../../DB/prisma.js";

export const createSession = async (req,res) => {
    try {
        const {visitId,type,status} = req.body;

        const session = await prisma.session.create({
            data:{
                visitId,
                type,
                status
            },
        });
        return res.status(201).json({message:"Session Created Successfully",session});
    } catch (error) {
        res.status(500).json({message:error.message})
    }
};

export const getAllSessions = async (req,res) => {
    try {
        const sessions = await prisma.session.findMany();
        return res.status(200).json({message:"Sessions Retrieved Successfully",sessions});
    } catch (error) {
        res.status(500).json({message:error.message})
    }
};

export const getSessionById = async (req,res) => {
    try {
        const {id} = req.params;

        const session = await prisma.session.findUnique({where:{id}})
        return res.status(200).json({message:"Session Retrieved Successfully",session});
    } catch (error) {
        res.status(500).json({message:error.message})
    }
};

export const updateSession = async(req,res) => {
    try {
        const {id} = req.params;
        const {visitId,type,status} = req.body;

        const session = await prisma.session.update({
            where:{id},
            data:{
                visitId,
                type,
                status
            },
        });
        return res.status(200).json({message:"Session Updated Successfully",session});
    } catch (error) {
        res.status(500).json({message:error.message})
    }
};

export const deleteSession = async (req,res) => {
    try {
        const {id} = req.params;

        const session = await prisma.session.delete({where:{id}})
        return res.status(200).json({message:"Session Deleted Successfully"});
    } catch (error) {
        res.status(500).json({message:error.message})
    }
};