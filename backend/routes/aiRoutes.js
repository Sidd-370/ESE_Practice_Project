import express from "express";

import {
  aiShortlist,
  generateQuestions,
  projectChat,
} from "../controllers/aiController.js";

const router = express.Router();

router.post("/shortlist", aiShortlist);

router.post("/questions", generateQuestions);

router.post("/chat", projectChat);

export default router;
