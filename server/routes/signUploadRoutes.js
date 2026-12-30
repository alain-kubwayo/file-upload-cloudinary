import express from "express";

import { generateSignature } from "../controllers/signUploadController.js";

const router = express.Router();

router.post("/", generateSignature);

export default router;
