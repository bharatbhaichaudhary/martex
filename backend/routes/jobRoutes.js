import express from "express";
import {
  getJobs,
  getJobById,
  createJob,
  updateJob,
  deleteJob,
  applyToJob,
  getJobApplications,
} from "../controllers/jobController.js";
import { protect, admin } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", getJobs);
router.get("/applications", protect, admin, getJobApplications);
router.get("/:id", getJobById);
router.post("/", protect, admin, createJob);
router.put("/:id", protect, admin, updateJob);
router.delete("/:id", protect, admin, deleteJob);
router.post("/:id/apply", applyToJob);

export default router;
