## 1. How to run

## 1. Clone the repository
git clone https://github.com/HaiderNadeem36/habit-tracker.git

## 2. Open the project folder
cd habit-tracker

## 3. Install dependencies
npm install

## 4. Start the development server
npm run dev

## 5. Open in browser
## Go to http://localhost:5173
The project was built using React and Vite.


## 2. Stack & design choices

For the frontend structure, I used HTML for page structure, CSS for styling and responsiveness, and JavaScript for logic. Overall, I used React, which is a UI framework, and it still uses HTML, CSS, and JavaScript, but it organizes them better. It made it easier to manage interactive UI state like habits, weekly navigation, streak count, and checkmarks. Without React, managing dynamic UI becomes messy. For development/build, Vite is used because it provides a simple and fast development environment. 

First, I decided to use a weekly grid layout instead of a vertical list because the grid makes it easier to quickly scan progress across multiple habits, compare habits, and understand consistency over the week.

The second decision was to highlight the current day, specifically, which aims to help users immediately orient themselves when opening the app, especially after navigating across weeks. I have selected Monday as the starting day of the week to create a cleaner week structure for tracking routines and streaks.

For the streak logic, I decided to calculate streak count week-wise instead of combining all weeks together. This helps the user to track progress easily while remaining in the currently viewed week.


## 3. Responsive & accessibility

On 360px, which is a smaller screen, because space is limited so input section stacks vertically, and the grid becomes horizontally scrollable so that the habit cell remains readable and usable. While on the larger screen, 1440px, the full grid remains visible with more spacing and clearer visual hierarchy. Core functionality remains the same.

One accessibility consideration I handled was maintaining a strong color contrast between interactive elements and backgrounds so states can be easily distinguished. I also kept large buttons and checkboxes for better interaction on different devices.

One accessibility improvement I didn’t fully implement was complete keyboard-only navigation and screen reader optimization. It would be improved with more time.


## 4. AI usage

I used ChatGPT during the development to understand the concepts of frontend, backend, tech stacks, debug issues, and improve the parts of implementation. Since these concepts are new to me, and this was my first time building a frontend project like this. I mainly used AI for learning and debugging as an assistant. I also used AI to understand how React state updates work, how to structure habit data, and how to persist checkmarks and habits using local Storage, so that data remains intact after refreshing.

One example where I changed AI-generated output was the streak count logic. An earlier implementation calculated streaks globally across all stored dates, but I changed the logic so that streaks are calculated only for the current visible week. I made this change because this is the gap I feel while putting myself in the user's shoes, and UI is also already organized week by week, which matches the streak count behavior of the specific week the user is viewing.

Another change I made was adjusting the responsive grid behavior. Earlier versions felt overcrowded on smaller screens, so I updated the CSS layout to allow horizontal scrolling because smaller compressed cells made the habit tracker difficult to read and interact with.

I also modified several styling suggestions during development to simplify the interface, improve visual hierarchy, and make persistence behavior after page refreshes more reliable.


## 5. Honest gap

One area that still needs improvement is the visual polish and spacing of the header section, especially around the week navigation controls. Right now, the previous, next, and today buttons feel slightly compressed together, and overall alignment could be cleaner. When multiple habits are added at once, mobile responsiveness could also be improved. 

With another day, I would refine the spacing and layout hierarchy so that navigation stretches more naturally across the wide range available. I would also continue improving the mobile layout to make the interface feel more polished overall. 
