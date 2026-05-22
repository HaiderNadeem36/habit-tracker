import { useEffect, useState } from "react";
import "./App.css";

import {
  format,
  startOfWeek,
  addDays,
  isToday,
} from "date-fns";

function App() {
  const [habitInput, setHabitInput] = useState("");

  const [habits, setHabits] = useState(() => {
    const savedHabits = localStorage.getItem("habits");
    return savedHabits ? JSON.parse(savedHabits) : [];
  });

  // WEEK STATE
  const [currentWeekStart, setCurrentWeekStart] = useState(() => {
  const savedWeek =
    localStorage.getItem("currentWeekStart");

  return savedWeek
    ? new Date(savedWeek)
    : startOfWeek(new Date(), {
        weekStartsOn: 1,
      });
});

  useEffect(() => {
    localStorage.setItem("habits", JSON.stringify(habits));
  }, [habits]);

  useEffect(() => {
  localStorage.setItem(
    "currentWeekStart",
    currentWeekStart.toISOString()
  );
}, [currentWeekStart]);

  // WEEK DAYS
  const weekDays = Array.from({ length: 7 }, (_, index) =>
    addDays(currentWeekStart, index)
  );

  function handleAddHabit() {
    if (habitInput.trim() === "") return;

    const newHabit = {
      id: Date.now(),
      name: habitInput,
      completedDays: {},
    };

    setHabits([...habits, newHabit]);
    setHabitInput("");
  }

  function handleDeleteHabit(id) {
    setHabits(habits.filter((habit) => habit.id !== id));
  }

  function toggleDay(habitId, dateKey) {
    const updatedHabits = habits.map((habit) => {
      if (habit.id !== habitId) return habit;

      const updatedCompletedDays = { ...habit.completedDays };

      if (updatedCompletedDays[dateKey]) {
        delete updatedCompletedDays[dateKey];
      } else {
        updatedCompletedDays[dateKey] = true;
      }

      return {
        ...habit,
        completedDays: updatedCompletedDays,
      };
    });

    setHabits(updatedHabits);
  }

  // WEEK STREAK LOGIC
  function calculateStreakForWeek(completedDays, weekDays) {
    if (!completedDays) return 0;

    let maxStreak = 0;
    let currentStreak = 0;

    for (let i = 0; i < weekDays.length; i++) {
      const dateKey = format(weekDays[i], "yyyy-MM-dd");

      if (completedDays[dateKey]) {
        currentStreak++;
        maxStreak = Math.max(maxStreak, currentStreak);
      } else {
        currentStreak = 0;
      }
    }

    return maxStreak;
  }

  // NAVIGATION
  function goPreviousWeek() {
    setCurrentWeekStart((prev) => addDays(prev, -7));
  }

  function goNextWeek() {
    setCurrentWeekStart((prev) => addDays(prev, 7));
  }

  function goToCurrentWeek() {
    setCurrentWeekStart(startOfWeek(new Date(), { weekStartsOn: 1 }));
  }

  return (
    <div className="app">
      <header className="header">
        <h1>Habit Tracker</h1>

        <div className="week-navigation">
          <button onClick={goPreviousWeek}>Previous</button>

          <h2>
            {format(currentWeekStart, "MMM d")} -{" "}
            {format(addDays(currentWeekStart, 6), "MMM d")}
          </h2>

          <button onClick={goNextWeek}>Next</button>

          <button onClick={goToCurrentWeek}>Today</button>
        </div>
      </header>

      <section className="habit-input-section">
        <input
          type="text"
          placeholder="Enter a habit..."
          value={habitInput}
          onChange={(e) => setHabitInput(e.target.value)}
        />

        <button onClick={handleAddHabit}>Add Habit</button>
      </section>

      {habits.length === 0 ? (
        <section className="empty-state">
          <h3>No habits yet</h3>
          <p>Add your first habit to start tracking your streaks.</p>
        </section>
      ) : (
        <section className="habit-grid">
          <div className="grid-header">
            <div className="habit-column-title">Habit</div>

            {weekDays.map((day) => (
              <div
                key={format(day, "yyyy-MM-dd")}
                className={`day-header ${
                  isToday(day) ? "today-column" : ""
                }`}
              >
                <span>{format(day, "EEE")}</span>
                <strong>{format(day, "d")}</strong>
              </div>
            ))}

            <div className="streak-column-title">Streak</div>
          </div>

          {habits.map((habit) => (
            <div className="habit-row" key={habit.id}>
              <div className="habit-name">
                <span>{habit.name}</span>

                <button onClick={() => handleDeleteHabit(habit.id)}>
                  Delete
                </button>
              </div>

              {weekDays.map((day) => {
                const dateKey = format(day, "yyyy-MM-dd");
                const completed = habit.completedDays[dateKey];

                return (
                  <button
                    key={dateKey}
                    className={`day-cell ${
                      completed ? "completed" : ""
                    } ${isToday(day) ? "today-column" : ""}`}
                    onClick={() => toggleDay(habit.id, dateKey)}
                  >
                    {completed ? "✓" : ""}
                  </button>
                );
              })}

              <div className="streak-count">
                {calculateStreakForWeek(habit.completedDays, weekDays)}
              </div>
            </div>
          ))}
        </section>
      )}
    </div>
  );
}

export default App;