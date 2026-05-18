import { useState } from "react";

import API from "../api/api";

import "../styles/AI.css";

function AIShortlist() {
  const [requiredSkills, setRequiredSkills] =
    useState("");

  const [minExperience, setMinExperience] =
    useState("");

  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const handleAI = async () => {
    setLoading(true);
    setResult("");

    try {
      const res = await API.post(
        "/ai/shortlist",
        {
          requiredSkills:
            requiredSkills.split(",").map((skill) => skill.trim()).filter(Boolean),
          minExperience: Number(minExperience),
        }
      );

      setResult(res.data.result);
    } catch (error) {
      console.log(error);
      setResult(error.response?.data?.message || "AI shortlisting failed. Check your OpenRouter key or credits.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="ai-box">
      <h2>AI Candidate Shortlisting</h2>

      <input
        type="text"
        placeholder="Required Skills"
        value={requiredSkills}
        onChange={(e) =>
          setRequiredSkills(e.target.value)
        }
      />

      <input
        type="number"
        placeholder="Minimum Experience"
        value={minExperience}
        onChange={(e) =>
          setMinExperience(e.target.value)
        }
      />

      <button onClick={handleAI} disabled={loading}>
        {loading ? "Running..." : "Run AI Shortlisting"}
      </button>

      <div className="result-box">
        {result}
      </div>
    </div>
  );
}

export default AIShortlist;
