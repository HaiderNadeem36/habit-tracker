import { useState } from "react";
import "./App.css";

function App() {
  const [habitInput, setHabitInput] = useState("");
  const [habits, setHabits] = useState([]);

  function handleAddHabit() {
    if (habitInput.trim() === "") return;

    const newHabit = {
      id: Date.now(),
      name: habitInput,
    };

    setHabits([...habits, newHabit]);
    setHabitInput("");
  }

  function handleDeleteHabit(id) {
    const updatedHabits = habits.filter((habit) => habit.id !== id);
    setHabits(updatedHabits);
  }

  return (
    <div className="app">
      <header className="header">
        <h1>Habit Tracker</h1>

        <div className="week-navigation">
          <button>Previous</button>
          <h2>This Week</h2>
          <button>Next</button>
        </div>
      </header>

      <section className="habit-input-section">
        <input
          type="text"
          placeholder="Enter a habit..."
          value={habitInput}
          onChange={(event) => setHabitInput(event.target.value)}
        />

        <button onClick={handleAddHabit}>Add Habit</button>
      </section>

      {habits.length === 0 ? (
        <section className="empty-state">
          <h3>No habits yet</h3>
          <p>Add your first habit to start tracking your streaks.</p>
        </section>
      ) : (
        <section className="habit-list">
          {habits.map((habit) => (
            <div className="habit-card" key={habit.id}>
              <span>{habit.name}</span>

              <button onClick={() => handleDeleteHabit(habit.id)}>
                Delete
              </button>
            </div>
          ))}
        </section>
      )}
    </div>
  );
}

export default App;