import express from "express";
import {
  createLeadController,
  getLeadsController,
  updateLeadController,
  deleteLeadController
} from "../controllers/lead.controller.js";

import { identifyUser } from "../middleware/authMiddleware.js";

const router = express.Router();

// Create lead
router.post("/newLead",identifyUser, createLeadController);

// Get all leads
router.get("/allLeads",identifyUser, getLeadsController);

// Update lead
 router.put("/update/:id",identifyUser, updateLeadController);

 // Delete leads
router.delete("/remove/:id",identifyUser, deleteLeadController);


export default router;