import { Router } from "express";
import * as visitService from "./Services/visit.service.js"
const visitController = Router();

visitController.post("/",visitService.createVisit)
visitController.get("/",visitService.getAllVisits)
visitController.get("/:id",visitService.getVisitById)
visitController.patch("/:id",visitService.updateVisit)
visitController.delete("/:id",visitService.deleteVisit)
export{visitController}