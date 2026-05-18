import { useState } from "react";

import API from "../api/api";

import "../styles/Form.css";

function JobForm({ setShortlistedCandidates }) {
  const [job, setJob] = useState({
    requiredSkills: "",
    preferredSkills: "",
    minExperience: "",
  });
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setJob({
      ...job,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const requiredSkills = job.requiredSkills
      .split(",")
      .map((skill) => skill.trim())
      .filter(Boolean);

    try {
      setMessage("Matching candidates...");

      const res = await API.post("/match", {
        requiredSkills,
        preferredSkills: job.preferredSkills
          .split(",")
          .map((skill) => skill.trim())
          .filter(Boolean),
        minExperience: Number(job.minExperience),
      });

      setShortlistedCandidates(res.data);
      setMessage(`${res.data.length} candidates ranked successfully.`);
    } catch (error) {
      console.log(error);
      setMessage(error.response?.data?.message || "Unable to shortlist candidates.");
    }
  };

  return (
    <div className="form-card">
      <h2>Job Requirement</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Required Skills"
          name="requiredSkills"
          value={job.requiredSkills}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          placeholder="Preferred Skills"
          name="preferredSkills"
          value={job.preferredSkills}
          onChange={handleChange}
        />

        <input
          type="number"
          placeholder="Minimum Experience"
          name="minExperience"
          value={job.minExperience}
          onChange={handleChange}
          required
        />

        <button type="submit">
          Shortlist Candidates
        </button>

        {message && <p className="form-message">{message}</p>}
      </form>
    </div>
  );
}

export default JobForm;
