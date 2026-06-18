import { Router } from "express";
import * as sessionService from "./Services/session.service.js";

const sessionController = Router();

sessionController.post("/",sessionService.createSession)
sessionController.get("/",sessionService.getAllSessions)
sessionController.get("/:id",sessionService.getSessionById)
sessionController.patch("/:id",sessionService.updateSession)
sessionController.delete("/:id",sessionService.deleteSession)

export {sessionController};