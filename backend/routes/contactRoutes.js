import express from "express";
import { submitContactForm, getContactQueries, deleteContactQuery } from "../controllers/contactController.js";
import { protect, admin } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", submitContactForm);
router.get("/", protect, admin, getContactQueries);
router.delete("/:id", protect, admin, deleteContactQuery);

export default router;
