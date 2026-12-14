
import { useState, type FormEvent } from 'react';

type PracticeRecord = {
  id: number;
  game: string;
  category: string;
  hours: number;
};

function Practice() {
  const [records, setRecords] = useState<PracticeRecord[]>([
    { id: 1, game: 'F1 2018', category: 'Formula Racing', hours: 2 },
    { id: 2, game: 'Forza Horizon', category: 'Open World Racing', hours: 1.5 },
  ]);

  const [game, setGame] = useState('');
  const [category, setCategory] = useState('Formula Racing');
  const [hours, setHours] = useState('');

  // Add a new practice record
  const addRecord = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!game.trim() || Number(hours) <= 0) {
      alert('Please enter a game name and valid practice hours.');
      return;
    }

    const newRecord: PracticeRecord = {
      id: Date.now(),
      game: game.trim(),
      category: category,
      hours: Number(hours),
    };

    setRecords([...records, newRecord]);
    setGame('');
    setHours('');
  };

  // Remove a practice record
  const removeRecord = (id: number) => {
    setRecords(records.filter((record) => record.id !== id));
  };

  // Calculate total practice hours
  const totalHours = records.reduce(
    (total, record) => total + record.hours,
    0
  );

  return (
    <div className="container py-5">
      <div className="text-center mb-5">
        <p className="text-danger fw-bold">IMPROVE YOUR SKILLS</p>
        <h1 className="display-4 fw-bold">
          PRACTICE <span className="text-danger">TRACKER</span>
        </h1>
        <p className="lead">
          Keep track of your racing practice sessions.
        </p>
      </div>

      <div className="mb-5">
        <img
          src="/images/practice.jpg"
          alt="Racing simulator setup"
          className="img-fluid rounded"
          style={{
            width: '100%',
            height: '280px',
            objectFit: 'cover',
          }}
        />
      </div>

      <div className="row g-4">
        <div className="col-lg-4">
          <div className="racing-card">
            <h3 className="mb-4">Add Practice</h3>

            <form onSubmit={addRecord}>
              <div className="mb-3">
                <label className="form-label">Game Name</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Example: F1 2018"
                  value={game}
                  onChange={(event) => setGame(event.target.value)}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Racing Category</label>
                <select
                  className="form-select"
                  value={category}
                  onChange={(event) => setCategory(event.target.value)}
                >
                  <option>Formula Racing</option>
                  <option>MotoGP</option>
                  <option>Open World Racing</option>
                  <option>Other Racing</option>
                </select>
              </div>

              <div className="mb-3">
                <label className="form-label">Practice Hours</label>
                <input
                  type="number"
                  className="form-control"
                  placeholder="Enter hours"
                  min="0.5"
                  step="0.5"
                  value={hours}
                  onChange={(event) => setHours(event.target.value)}
                  required
                />
              </div>

              <button type="submit" className="btn btn-danger w-100">
                + Add Record
              </button>
            </form>
          </div>
        </div>

        <div className="col-lg-8">
          <div className="racing-card">
            <h3 className="mb-3">My Practice Records</h3>

            <div className="mb-4">
              <h5 className="text-danger">
                Total Practice Hours: {totalHours}
              </h5>
              <p className="text-secondary">
                Total Sessions: {records.length}
              </p>
            </div>

            <div className="table-responsive">
              <table className="table table-dark table-striped">
                <thead>
                  <tr>
                    <th>Game</th>
                    <th>Category</th>
                    <th>Hours</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>
                  {records.map((record) => (
                    <tr key={record.id}>
                      <td>{record.game}</td>
                      <td>{record.category}</td>
                      <td>{record.hours}</td>
                      <td>
                        <button
                          className="btn btn-sm btn-outline-danger"
                          onClick={() => removeRecord(record.id)}
                        >
                          Remove
                        </button>
                      </td>
                    </tr>
                  ))}

                  {records.length === 0 && (
                    <tr>
                      <td colSpan={4} className="text-center">
                        No practice records yet.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Practice;
