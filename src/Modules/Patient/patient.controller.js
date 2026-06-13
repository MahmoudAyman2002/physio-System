import {Router} from "express";
import * as patientService from "./services/patient.service.js";
const patientController = Router();

patientController.post("/", patientService.createPatient);

export  {patientController};