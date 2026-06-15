import {Router} from "express";
import * as patientService from "./services/patient.service.js";
const patientController = Router();

patientController.post("/", patientService.createPatient);
patientController.get("/",patientService.getAllPatients);
patientController.get("/:id",patientService.getPatientByID)
patientController.patch("/:id",patientService.updatePatient)
patientController.delete("/:id",patientService.deletePatient)
export  {patientController};