import "../styles/Candidate.css";

function CandidateList({
  title = "Candidates",
  candidates,
  savedCandidates,
  onSaveCandidate,
}) {
  const savedIds = new Set(
    savedCandidates.map((candidate) => candidate._id)
  );

  return (
    <div>
      <h2 className="section-title">
        {title}
      </h2>

      <div className="candidate-grid">
        {candidates.length === 0 && (
          <p className="empty-state">
            No candidates to display.
          </p>
        )}

        {candidates.map((candidate) => (
          <div
            className="candidate-card"
            key={candidate._id}
          >
            <h3>{candidate.name}</h3>

            <p>{candidate.email}</p>

            <div className="skills">
              {candidate.skills.map(
                (skill, index) => (
                  <span key={index}>
                    {skill}
                  </span>
                )
              )}
            </div>

            {candidate.matchScore && (
              <p className="match-score">
                Match Score: <strong>{candidate.matchScore}%</strong>
              </p>
            )}

            {candidate.matchedSkills?.length > 0 && (
              <p>
                Matched Skills:{" "}
                <strong>{candidate.matchedSkills.join(", ")}</strong>
              </p>
            )}

            <p>
              Experience:
              <strong>
                {" "}
                {candidate.experience} Years
              </strong>
            </p>

            <p className="bio">
              {candidate.bio}
            </p>

            <button
              onClick={() =>
                onSaveCandidate(candidate)
              }
              disabled={savedIds.has(candidate._id)}
            >
              {savedIds.has(candidate._id) ? "Saved" : "Save Candidate"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CandidateList;
