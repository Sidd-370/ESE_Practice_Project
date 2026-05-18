import { useState } from "react";

import API from "../api/api";

import "../styles/AI.css";

function InterviewQuestions() {
  const [skill, setSkill] = useState("");

  const [questions, setQuestions] =
    useState("");
  const [loading, setLoading] =
    useState(false);

  const generateQuestions = async () => {
    setLoading(true);
    setQuestions("");

    try {
      const res = await API.post(
        "/ai/questions",
        {
          skill,
        }
      );

      setQuestions(res.data.questions);
    } catch (error) {
      console.log(error);
      setQuestions(error.response?.data?.message || "Question generation failed. Check your OpenRouter key or credits.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="ai-box">
      <h2>
        AI Interview Questions
      </h2>

      <input
        type="text"
        placeholder="Enter Skill"
        value={skill}
        onChange={(e) =>
          setSkill(e.target.value)
        }
      />

      <button
        onClick={generateQuestions}
        disabled={loading}
      >
        {loading ? "Generating..." : "Generate Questions"}
      </button>

      <div className="result-box">
        {questions}
      </div>
    </div>
  );
}

export default InterviewQuestions;
