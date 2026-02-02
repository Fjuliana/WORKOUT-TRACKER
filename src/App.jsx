import React, { useState } from 'react';
import WorkoutForm from './WorkoutForm';
import BurnSummary from './BurnSummary';
import './App.css';

function App() {
  const [workout, setWorkout] = useState({
    name: '',
    duration: 0,
    caloriesPerMinute: 0
  });

  const handleClear = () => {
    setWorkout({ name: '', duration: 0, caloriesPerMinute: 0 });
  };

  return (
    <div className="app-container">
      <div className="card">
        <h1 className="title">Workout Tracker</h1>
        <WorkoutForm workout={workout} setWorkout={setWorkout} onClear={handleClear} />
      </div>

      <div className="card">
        <BurnSummary duration={workout.duration} cpm={workout.caloriesPerMinute} />
      </div>
    </div>
  );
}

export default App;