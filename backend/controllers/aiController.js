import Candidate from "../models/Candidate.js";
import SavedCandidate from "../models/SavedCandidate.js";
import openrouterAPI from "../services/openrouterService.js";

export const aiShortlist = async (req, res) => {
  try {
    const { requiredSkills = [], minExperience = 0 } = req.body;
    const cleanedSkills = requiredSkills
      .map((skill) => skill.trim())
      .filter(Boolean);

    if (cleanedSkills.length === 0) {
      return res.status(400).json({
        message: "Enter at least one required skill.",
      });
    }

    const candidates = await Candidate.find();

    const candidateText = candidates
      .map(
        (c, index) =>
          `${index + 1}. ${c.name} - Skills: ${c.skills.join(
            ", "
          )} - Experience: ${c.experience} years`
      )
      .join("\n");

    const prompt = `
Job requires:
Skills: ${cleanedSkills.join(", ")}
Minimum Experience: ${minExperience}

Candidates:
${candidateText}

Rank the top candidates in under 250 words. Include candidate name, match reason, and any concern.
`;

    const result = await openrouterAPI(prompt);

    res.json({
      success: true,
      result,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const generateQuestions = async (req, res) => {
  try {
    const { skill } = req.body;

    if (!skill?.trim()) {
      return res.status(400).json({
        message: "Enter a skill to generate interview questions.",
      });
    }

    const prompt = `
Generate 6 concise interview questions for ${skill.trim()} with short answers.
`;

    const result = await openrouterAPI(prompt);

    res.json({
      success: true,
      questions: result,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const projectChat = async (req, res) => {
  try {
    const { message } = req.body;

    if (!message?.trim()) {
      return res.status(400).json({
        message: "Type a message for the chatbot.",
      });
    }

    const [candidateCount, savedCount] = await Promise.all([
      Candidate.countDocuments(),
      SavedCandidate.countDocuments(),
    ]);

    const prompt = `
You are the AI chatbot for a Candidate Profile Shortlisting System.

Project scope:
- Candidate registration with name, email, skills, experience, and bio.
- Candidate list with search and skill filters.
- Job matching by required skills and minimum experience.
- Shortlisted candidates with match score and matched skills.
- Saved candidates that persist in MongoDB and can be deleted.
- AI tools: AI shortlist explanation and interview question generation.

Current app stats:
- Registered candidates: ${candidateCount}
- Saved candidates: ${savedCount}

Rules:
- Reply to greetings warmly.
- Answer only questions related to this project, recruitment workflow, candidate matching, saved candidates, interview questions, and how to use this app.
- If the user asks unrelated questions, politely say you can only help with this candidate shortlisting project.
- Keep answers concise and practical.

User message: ${message.trim()}
`;

    const reply = await openrouterAPI(prompt);

    res.json({
      success: true,
      reply,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
