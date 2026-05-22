# Habit Tracker

A responsive single-page habit tracker built with **React** and **Vite**.

Users can:  
- Add custom daily habits  
- Track weekly progress with checkmarks  
- Navigate between weeks  
- View streak counts for each week  
- Persist data across page reloads using `localStorage`  

---

## Features

- Weekly habit tracking grid  
- Current day highlighting  
- Week navigation (previous, next, today)  
- Per-week streak calculation  
- Persistent habit and completion data  
- Responsive layout for desktop and mobile  
- Empty state for first-time users  

---

## Tech Stack

- **React** – Frontend UI library  
- **Vite** – Build tool and dev server  
- **CSS** – Styling and responsiveness  
- **date-fns** – Date manipulation for weeks, days, and streaks  

---

## Run Locally

```bash
# 1. Clone the repository
git clone https://github.com/HaiderNadeem36/habit-tracker.git

# 2. Open the project folder
cd habit-tracker

# 3. Install dependencies
npm install

# 4. Start the development server
npm run dev

# 5. Open in browser
# Go to http://localhost:5173

## Design Notes

- The layout uses a grid structure so users can quickly scan habits across a week.
- The current day is highlighted to improve orientation.
- Habit progress is stored locally to preserve state after refresh.
- Horizontal scrolling is enabled on smaller screens to keep the weekly grid readable.

## Future Improvements

- Improve keyboard accessibility further
- Add edit/rename habit functionality
- Add habit completion analytics and charts
- Improve mobile scrolling experience for dense grids
