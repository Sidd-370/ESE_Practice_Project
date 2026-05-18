// // backend/controllers/candidateController.js

// const Candidate = require("../models/Candidate");

// const axios = require("axios");



// // ==========================
// // ADD CANDIDATE
// // ==========================

// exports.addCandidate = async (req, res) => {

//     try {

//         const candidate = new Candidate(req.body);

//         await candidate.save();

//         res.status(201).json(candidate);

//     } catch (error) {

//         res.status(500).json({
//             error: error.message
//         });
//     }
// };



// // ==========================
// // GET ALL CANDIDATES
// // ==========================

// exports.getCandidates = async (req, res) => {

//     try {

//         const candidates = await Candidate.find();

//         res.json(candidates);

//     } catch (error) {

//         res.status(500).json({
//             error: error.message
//         });
//     }
// };



// // ==========================
// // BASIC MATCHING
// // ==========================

// exports.matchCandidates = async (req, res) => {

//     try {

//         const {
//             requiredSkills,
//             minExperience
//         } = req.body;

//         const candidates = await Candidate.find();

//         const rankedCandidates = candidates

//         .map(candidate => {

//             // matched skills
//             const matchedSkills =
//             candidate.skills.filter(skill =>
//                 requiredSkills.includes(skill)
//             );

//             // score calculation
//             const score =
//             (
//                 matchedSkills.length /
//                 requiredSkills.length
//             ) * 100;

//             return {

//                 ...candidate._doc,

//                 matchedSkills,

//                 matchScore: score
//             };
//         })

//         // experience filter
//         .filter(candidate =>
//             candidate.experience >= minExperience
//         )

//         // sorting
//         .sort(
//             (a, b) =>
//             b.matchScore - a.matchScore
//         );

//         res.json(rankedCandidates);

//     } catch (error) {

//         res.status(500).json({
//             error: error.message
//         });
//     }
// };



// // ==========================
// // AI SHORTLISTING
// // ==========================

// exports.aiShortlist = async (req, res) => {

//     try {

//         const {
//             requiredSkills,
//             minExperience
//         } = req.body;

//         // fetch all candidates
//         const candidates = await Candidate.find();

//         // AI prompt
//         const prompt = `

//         Job requires:
//         ${requiredSkills.join(", ")}

//         Minimum Experience:
//         ${minExperience}

//         Candidates:
//         ${JSON.stringify(candidates)}

//         Rank candidates from best to worst.

//         Also explain:
//         - Why candidate is suitable
//         - Strengths
//         - Skill match
//         - Experience relevance
//         `;

//         // OpenRouter API call
//         const response = await axios.post(

//             "https://openrouter.ai/api/v1/chat/completions",

//             {
//                 model: "openai/gpt-5.2",

//                 messages: [
//                     {
//                         role: "user",
//                         content: prompt
//                     }
//                 ]
//             },

//             {
//                 headers: {

//                     Authorization:
//                     `Bearer ${process.env.OPENROUTER_API_KEY}`,

//                     "Content-Type":
//                     "application/json"
//                 }
//             }
//         );

//         // send AI response
//         res.json(response.data);

//     } catch (error) {

//         console.log(error);

//         res.status(500).json({
//             error: error.message
//         });
//     }
// };



// // ==========================
// // AI INTERVIEW QUESTIONS
// // ==========================

// exports.generateQuestions = async (req, res) => {

//     try {

//         const { skills } = req.body;

//         const prompt = `

//         Generate 5 technical interview questions for:

//         ${skills.join(", ")}

//         Also provide answers.
//         `;

//         const response = await axios.post(

//             "https://openrouter.ai/api/v1/chat/completions",

//             {
//                 model: "openai/gpt-5.2",

//                 messages: [
//                     {
//                         role: "user",
//                         content: prompt
//                     }
//                 ]
//             },

//             {
//                 headers: {

//                     Authorization:
//                     `Bearer ${process.env.OPENROUTER_API_KEY}`,

//                     "Content-Type":
//                     "application/json"
//                 }
//             }
//         );

//         res.json(response.data);

//     } catch (error) {

//         console.log(error);

//         res.status(500).json({
//             error: error.message
//         });
//     }
// };
import Candidate from "../models/Candidate.js";

export const addCandidate = async (req, res) => {
  try {
    const candidate = await Candidate.create(req.body);

    res.status(201).json(candidate);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const getCandidates = async (req, res) => {
  try {
    const candidates = await Candidate.find();

    res.json(candidates);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};