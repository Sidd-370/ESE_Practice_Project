import SavedCandidate from "../models/SavedCandidate.js";

export const getSavedCandidates = async (req, res) => {
  try {
    const savedCandidates = await SavedCandidate.find()
      .populate("candidate")
      .sort({ createdAt: -1 });

    res.json(
      savedCandidates
        .filter((item) => item.candidate)
        .map((item) => ({
          ...item.candidate._doc,
          savedId: item._id,
        }))
    );
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const saveCandidate = async (req, res) => {
  try {
    const { candidateId } = req.body;

    if (!candidateId) {
      return res.status(400).json({
        message: "Candidate id is required.",
      });
    }

    const savedCandidate = await SavedCandidate.findOneAndUpdate(
      { candidate: candidateId },
      { candidate: candidateId },
      { new: true, upsert: true, setDefaultsOnInsert: true }
    ).populate("candidate");

    res.status(201).json({
      ...savedCandidate.candidate._doc,
      savedId: savedCandidate._id,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const deleteSavedCandidate = async (req, res) => {
  try {
    const { candidateId } = req.params;

    await SavedCandidate.findOneAndDelete({
      candidate: candidateId,
    });

    res.json({
      message: "Candidate removed from saved list.",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
