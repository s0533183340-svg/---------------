export default function Candidate({
  candidate,
  isLeader,
  onVote,
  onUndo,
  onDelete,
}) {
  return (
    <div className={`candidate-card ${isLeader ? "leader" : ""}`}>
      <button
        className="delete-btn"
        onClick={() => onDelete(candidate.id)}
        title="מחק מועמד/ת"
      >
        ✕
      </button>
      {isLeader && <span className="leader-badge">👑 מובילה</span>}
      <span className="emoji">{candidate.image}</span>
      <h3>{candidate.name}</h3>
      <p>קולות: <strong>{candidate.votes}</strong></p>
      <div className="card-actions">
        <button className="vote-btn" onClick={() => onVote(candidate.id)}>
          הצבע
        </button>
        <button className="undo-btn" onClick={() => onUndo(candidate.id)}>
          בטל קול
        </button>
      </div>
    </div>
  );
}