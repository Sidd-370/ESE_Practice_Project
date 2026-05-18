import "../styles/Saved.css";

function SavedCandidates({
  savedCandidates,
  onDeleteCandidate,
}) {
  return (
    <div>
      <h2 className="section-title">
        Saved Candidates
      </h2>

      <div className="saved-grid">
        {savedCandidates.length === 0 && (
          <p className="empty-state">
            No saved candidates yet.
          </p>
        )}

        {savedCandidates.map(
          (candidate) => (
            <div
              className="saved-card"
              key={candidate._id}
            >
              <h3>
                {candidate.name}
              </h3>

              <p>
                {candidate.email}
              </p>

              <p>
                Experience: <strong>{candidate.experience} Years</strong>
              </p>

              <div className="saved-skills">
                {candidate.skills?.map((skill, index) => (
                  <span key={index}>{skill}</span>
                ))}
              </div>

              <button
                className="delete-button"
                onClick={() => onDeleteCandidate(candidate._id)}
              >
                Delete
              </button>
            </div>
          )
        )}
      </div>
    </div>
  );
}

export default SavedCandidates;
