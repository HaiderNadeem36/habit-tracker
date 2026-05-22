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
    const savedHabits =
      localStorage.getItem("habits");

    return savedHabits
      ? JSON.parse(savedHabits)
      : [];
  });

  const weekStart = startOfWeek(new Date(), {
    weekStartsOn: 1,
  });

  const weekDays = Array.from(
    { length: 7 },
    (_, index) => addDays(weekStart, index)
  );

  useEffect(() => {
    localStorage.setItem(
      "habits",
      JSON.stringify(habits)
    );
  }, [habits]);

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
    const updatedHabits = habits.filter(
      (habit) => habit.id !== id
    );

    setHabits(updatedHabits);
  }

  function toggleDay(habitId, dateKey) {
    const updatedHabits = habits.map(
      (habit) => {
        if (habit.id !== habitId)
          return habit;

        const updatedCompletedDays = {
          ...habit.completedDays,
        };

        if (
          updatedCompletedDays[dateKey]
        ) {
          delete updatedCompletedDays[
            dateKey
          ];
        } else {
          updatedCompletedDays[
            dateKey
          ] = true;
        }

        return {
          ...habit,
          completedDays:
            updatedCompletedDays,
        };
      }
    );

    setHabits(updatedHabits);
  }

function calculateStreak(completedDays, weekStart) {
  if (!completedDays) return 0;

  let streak = 0;

  const today = new Date();

  let current = new Date(weekStart);

  while (current <= today) {
    const dateKey = format(current, "yyyy-MM-dd");

    if (completedDays[dateKey]) {
      streak++;
    } else {
      break; // IMPORTANT: break on first miss
    }

    current = addDays(current, 1);
  }

  return streak;
}

  return (
    <div className="app">
      <header className="header">
        <h1>Habit Tracker</h1>

        <div className="week-navigation">
          <button>Previous</button>

          <h2>
            {format(
              weekStart,
              "MMM d"
            )}{" "}
            -{" "}
            {format(
              addDays(weekStart, 6),
              "MMM d"
            )}
          </h2>

          <button>Next</button>
        </div>
      </header>

      <section className="habit-input-section">
        <input
          type="text"
          placeholder="Enter a habit..."
          value={habitInput}
          onChange={(event) =>
            setHabitInput(
              event.target.value
            )
          }
        />

        <button onClick={handleAddHabit}>
          Add Habit
        </button>
      </section>

      {habits.length === 0 ? (
        <section className="empty-state">
          <h3>No habits yet</h3>

          <p>
            Add your first habit to
            start tracking your streaks.
          </p>
        </section>
      ) : (
        <section className="habit-grid">
          <div className="grid-header">
            <div className="habit-column-title">
              Habit
            </div>

            {weekDays.map((day) => (
              <div
                key={format(day, "yyyy-MM-dd")}
                className={`day-header ${
                  isToday(day)
                    ? "today-column"
                    : ""
                }`}
              >
                <span>
                  {format(day, "EEE")}
                </span>

                <strong>
                  {format(day, "d")}
                </strong>
              </div>
            ))}

            <div className="streak-column-title">
              Streak
            </div>
          </div>

          {habits.map((habit) => (
            <div
              className="habit-row"
              key={habit.id}
            >
              <div className="habit-name">
                <span>{habit.name}</span>

                <button
                  onClick={() =>
                    handleDeleteHabit(
                      habit.id
                    )
                  }
                >
                  Delete
                </button>
              </div>

              {weekDays.map((day) => {
                const dateKey = format(
                  day,
                  "yyyy-MM-dd"
                );

                const completed =
                  habit.completedDays[
                    dateKey
                  ];

                return (
                  <button
                    key={dateKey}
                    className={`day-cell ${
                      completed
                        ? "completed"
                        : ""
                    } ${
                      isToday(day)
                        ? "today-column"
                        : ""
                    }`}
                    onClick={() =>
                      toggleDay(
                        habit.id,
                        dateKey
                      )
                    }
                  >
                    {completed ? "✓" : ""}
                  </button>
                );
              })}

              <div className="streak-count">
                {calculateStreak(habit.completedDays, weekStart)}
              </div>
            </div>
          ))}
        </section>
      )}
    </div>
  );
}

export default App;