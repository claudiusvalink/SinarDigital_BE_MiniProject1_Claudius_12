import express from "express";
import { processRecommendation, showForm } from "../controllers/apiController.js";
import validateForm from "../middlewares/validator.js";

const router = express.Router();

router.get("/form", showForm);
router.post("/recommend", validateForm, processRecommendation);

export default router;
