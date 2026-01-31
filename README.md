# React Coding Assessment

This repository contains the solution for the React Coding Assessment, covering 5 distinct tasks in a unified application interface.

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher recommended)
- npm or yarn

### Installation Steps

1. Clone this repository (or unzip the project folder).
2. Open a terminal in the project root directory:
   ```bash
   cd todolist
   ```
3. Install dependencies:
   ```bash
   npm install
   ```

### Running the App

Start the development server:
```bash
npm run dev
```

Open your browser and navigate to `http://localhost:5173`.

---

## 🛠️ Implementation Details

The application is built using **Vite + React** and **Tailwind CSS** for styling. It features a unified dashboard sidebar to navigate between different tasks.

### 1. Todo App
- **Design**: Uses a clean card-based layout with visual indicators for priority (colors) and completion (strikethrough/dimming).
- **Persistence**: `localStorage` is used to persist tasks.
- **Animations**: `framer-motion` is used for smooth addition/deletion animations.
- **Assumptions**: 
  - Priority levels are 'Low', 'Medium', 'High'.
  - "Filter" applies to the view only; data remains intact.

### 2. Form Handling
- **Validation**: Implemented custom validation function. Emails must match standard regex.
- **UX**: Errors appear inline below fields. Password toggle uses icons.
- **Submission**: Data is not sent to a backend but stored in local state to demonstrate the "Capture and display" requirement.
- **History**: A list of recent submissions is shown to verify the data capture.

### 3. Progress Bar
- **Interpretation**: "Fills according to the entered int value for all the inputs" was interpreted as an **Average** of all inputs for the main bar, while individual bars show their specific values.
- **Visuals**: Color changes dynamically based on thresholds (<40% Red, >70% Green).
- **Controls**: Users can add/remove input fields to test dynamic updates.

### 4. Countdown Timer
- **Precision**: Updates every ~16ms (60fps) for smooth display, though logic uses `Date.now()` delta for accuracy preventing drift.
- **Persistence**: Timer state (Running/Paused, Remaining Time, End Time) is saved to `localStorage`. Refreshing the page resumes the timer seamlessly.
- **Constraints**: Input is disabled while running. Start button hides when completed.

### 5. Live Search
- **Highlighting**: Uses a regex-based splitting approach to wrap matching text segments in a styled `<span>`.
- **Case Sensitivity**: Search is case-insensitive.
- **Performance**: `useMemo` is used to filter the list efficiently.

## 📦 Tech Stack

- **React 18**
- **Vite**
- **Tailwind CSS** (Styling)
- **Lucide React** (Icons)
- **Framer Motion** (Animations)
- **Clsx / Tailwind-merge** (Class utilities)
