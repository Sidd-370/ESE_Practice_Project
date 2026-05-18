import express from "express";
import dotenv from "dotenv";
import cors from "cors";

import connectDB from "./config/db.js";

import candidateRoutes from "./routes/candidateRoutes.js";
import matchRoutes from "./routes/matchRoutes.js";
import aiRoutes from "./routes/aiRoutes.js";
import savedCandidateRoutes from "./routes/savedCandidateRoutes.js";

dotenv.config();

connectDB();

const app = express();

app.use(cors());

app.use(express.json());

app.get("/", (req, res) => {
  res.send("API Running");
});

app.use("/api/candidates", candidateRoutes);

app.use("/api/match", matchRoutes);

app.use("/api/ai", aiRoutes);

app.use("/api/saved-candidates", savedCandidateRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server Running On Port ${PORT}`);
});
