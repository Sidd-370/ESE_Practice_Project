import Candidate from "../models/Candidate.js";

export const matchCandidates = async (req, res) => {
  try {
    const { requiredSkills = [], minExperience = 0 } = req.body;

    const normalizedRequiredSkills = requiredSkills
      .map((skill) => skill.trim().toLowerCase())
      .filter(Boolean);

    if (normalizedRequiredSkills.length === 0) {
      return res.status(400).json({
        message: "At least one required skill is needed.",
      });
    }

    const candidates = await Candidate.find();

    const rankedCandidates = candidates
      .map((candidate) => {
        const matchedSkills = candidate.skills.filter((skill) =>
          normalizedRequiredSkills.includes(skill.trim().toLowerCase())
        );

        const skillScore =
          matchedSkills.length / normalizedRequiredSkills.length;

        const experienceScore =
          Number(candidate.experience) >= Number(minExperience) ? 1 : 0;

        const totalScore =
          (skillScore * 0.8 + experienceScore * 0.2) * 100;

        return {
          ...candidate._doc,
          matchedSkills,
          matchScore: totalScore.toFixed(2),
        };
      })
      .sort((a, b) => b.matchScore - a.matchScore);

    res.json(rankedCandidates);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
