import "./App.css";

function App() {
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
        <input type="text" placeholder="Enter a habit..." />
        <button>Add Habit</button>
      </section>

      <section className="empty-state">
        <h3>No habits yet</h3>
        <p>Add your first habit to start tracking your streaks.</p>
      </section>
    </div>
  );
}

export default App;