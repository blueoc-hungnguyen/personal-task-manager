// src/app.jsx
import React, { useState, useContext } from "react";
import { useTasks } from "./hooks/useTasks";
import { useFilter } from "./hooks/useFilter";
import { ThemeContext } from "./context/ThemeContext";

import TaskInput from "./components/TaskInput";
import FilterControls from "./components/FilterControls";
import TaskList from "./components/TaskList";

const App = () => {
  const { tasks, addTask, toggleTask, deleteTask } = useTasks();
  const [filter, setFilter] = useState("all");
  const filteredTasks = useFilter(tasks, filter);
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <div className="app-wrapper" data-theme={theme}>
      <div className="app-container">
        <div className="app-header">
          <div className="header-content">
            <h1 className="app-title">Task Manager</h1>
            <button 
              className="btn theme-toggle-btn" 
              onClick={toggleTheme}
              title={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
            >
              {theme === "light" ? "Light Mode" : "Dark Mode"}
            </button>
          </div>
        </div>

        <div className="app-content">
          {/* Input */}
          <TaskInput onAdd={addTask} />

          {/* Filter */}
          <FilterControls filter={filter} setFilter={setFilter} />

          {/* Tasks List */}
          <TaskList tasks={filteredTasks} onToggle={toggleTask} onDelete={deleteTask} />
        </div>
      </div>
    </div>
  );
};

export default App;
