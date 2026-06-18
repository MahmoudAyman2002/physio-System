import { Router } from "express";
import * as treatmentPlanService from "./Services/treatmentplan.service.js";
const treatmentPlanController = Router();

treatmentPlanController.post("/",treatmentPlanService.createTreatmentPlan)
treatmentPlanController.get("/",treatmentPlanService.getAllTreatmentPlans)
treatmentPlanController.get("/:id",treatmentPlanService.getTreatmentPlanById)
treatmentPlanController.patch("/:id",treatmentPlanService.updateTreatmentPlan)
treatmentPlanController.delete("/:id",treatmentPlanService.deleteTreatmentPlan)
export{treatmentPlanController}