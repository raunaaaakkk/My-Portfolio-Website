import { Router } from "express";
import { submitContact } from "../controllers/contactController.js";
import { contactValidationRules, handleValidation } from "../utils/validate.js";
import { contactRateLimiter } from "../middleware/rateLimiter.js";

const router = Router();

router.post("/", contactRateLimiter, contactValidationRules, handleValidation, submitContact);

export default router;
