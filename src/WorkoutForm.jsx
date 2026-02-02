const WorkoutForm = ({ workout, setWorkout, onClear }) => {
  const handleChange = (e) => {
    const { name, value } = e.target;
    setWorkout({
      ...workout,
      [name]: name === "name" ? value : Number(value)
    });
  };

  const isEmpty = !workout.name && !workout.duration && !workout.caloriesPerMinute;

  return (
    <div className="form">
      
      <div className="form-group">
        <label htmlFor="name">Exercise Name</label>
        <input 
          id="name"
          className="task-input"
          name="name" 
          placeholder="e.g., Running" 
          value={workout.name} 
          onChange={handleChange} 
        />
      </div>

      <div className="form-group">
        <label htmlFor="duration">Duration (minutes)</label>
        <input 
          id="duration"
          className="task-input"
          name="duration" 
          type="number" 
          placeholder="" 
          min="0"
          value={workout.duration || ''} 
          onChange={handleChange} 
        />
      </div>

      <div className="form-group">
        <label htmlFor="caloriesPerMinute">Calories Per Minute</label>
        <input 
          id="caloriesPerMinute"
          className="task-input"
          name="caloriesPerMinute" 
          type="number" 
          placeholder="" 
          min="0"
          step="0.1"
          value={workout.caloriesPerMinute || ''} 
          onChange={handleChange} 
        />
      </div>

      <button onClick={onClear} className="clear-btn" disabled={isEmpty} title={isEmpty ? "Nothing to clear" : "Clear all fields"}>
        Clear Log
      </button>
    </div>
  );
};

export default WorkoutForm;