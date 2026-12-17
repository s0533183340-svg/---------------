import { useState } from 'react';
import Candidate from "./Candidate";
import Scoreboard from "./Scoreboard";
import AddCandidate from './AddCandidate';

const INITIAL_CANDIDATES = [
  { id: 1, name: "שרה", image: "🌼", votes: 0 },
  { id: 2, name: "ציפורה", image: "(❁´◡`❁)", votes: 0 },
  { id: 3, name: "צוות יחד", image: "👨‍👩‍👧‍👦", votes: 0 },
  { id: 4, name: "אוחנה", image: "😍", votes: 0 },
];

export default function App() {
  const [candidates, setCandidates] = useState(INITIAL_CANDIDATES);

  const handleVote = (id) => {
    setCandidates((prev) =>
      prev.map((c) => (c.id === id ? { ...c, votes: c.votes + 1 } : c))
    );
  };

  const handleUndo = (id) => {
    setCandidates((prev) =>
      prev.map((c) =>
        c.id === id ? { ...c, votes: Math.max(0, c.votes - 1) } : c
      )
    );
  };

  const handleReset = () => {
    setCandidates((prev) => prev.map((c) => ({ ...c, votes: 0 })));
  };

  const handleDelete = (id) => {
    setCandidates((prev) => prev.filter((c) => c.id !== id));
  };

  const handleAdd = (name, image) => {
    const newCandidate = {
      id: Date.now(),
      name,
      image,
      votes: 0,
    };
    setCandidates((prev) => [...prev, newCandidate]);
  };

  const maxVotes =
    candidates.length > 0 ? Math.max(...candidates.map((c) => c.votes)) : 0;
  const hasVotes = maxVotes > 0;

  return (
    <main>
      <h1>בחירות לוועד כיתה!</h1>
      <Scoreboard candidates={candidates} onReset={handleReset} />
      <AddCandidate onAdd={handleAdd} />
      <div className="candidates-grid">
        {candidates.map((c) => (
          <Candidate
            key={c.id}
            candidate={c}
            isLeader={hasVotes && c.votes === maxVotes}
            onVote={handleVote}
            onUndo={handleUndo}
            onDelete={handleDelete}
          />
        ))}
      </div>
    </main>
  );
}