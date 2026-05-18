import express from "express";

import {
  deleteSavedCandidate,
  getSavedCandidates,
  saveCandidate,
} from "../controllers/savedCandidateController.js";

const router = express.Router();

router.get("/", getSavedCandidates);

router.post("/", saveCandidate);

router.delete("/:candidateId", deleteSavedCandidate);

export default router;
