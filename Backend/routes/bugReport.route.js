import express from "express";
import { submitBugReport } from "../controllers/bugReport.controller.js";

const router = express.Router();

router.post('/pushBugReport', submitBugReport);

export default router;