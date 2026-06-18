import express from "express";
import { config } from "dotenv";
config();

import {patientController} from "./src/Modules/Patient/patient.controller.js";
import { visitController } from "./src/Modules/Visit/visit.controller.js";
import { treatmentPlanController } from "./src/Modules/TreatmentPlan/treatmentplan.controller.js";
import { sessionController } from "./src/Modules/Session/session.controller.js";


const app = express()

app.use(express.json())
app.use("/patient",patientController);
app.use("/visit",visitController)
app.use("/treatmentPlan",treatmentPlanController)
app.use("/session",sessionController)

app.get("/",(req,res)=>{
    res.send("Physio System API is running 🚀");
});

app.listen(process.env.PORT || 3000, () => {
    console.log("Server running on port 3000");
});
