export default function TaskItem({ task, onToggle, onDelete, onEdit }) {
  return (
    <li className="task-item list-group-item">
      <div className="d-flex justify-content-between align-items-start">
        <div className="task-content d-flex align-items-center flex-grow-1">
          <input
            type="checkbox"
            className="form-check-input task-checkbox"
            checked={task.completed}
            onChange={() => onToggle(task.id)}
          />

          <div className="task-info ms-3">
            <span className={`task-title ${task.completed ? "task-completed" : ""}`}>
              {task.title}
            </span>
            
            <div className="task-meta mt-2">
              {task.priority === "high" && (
                <span className="badge bg-danger">🔴 High Priority</span>
              )}
              {task.deadline && (
                <span className="badge bg-info ms-2">
                  📅 {new Date(task.deadline).toLocaleDateString()}
                </span>
              )}
              {task.completed && (
                <span className="badge bg-success ms-2">✓ Completed</span>
              )}
            </div>
          </div>
        </div>

        <div className="task-actions">
          <button 
            className="btn btn-sm btn-outline-warning me-2" 
            onClick={() => {
              const newTitle = prompt("New title:", task.title);
              if (newTitle && newTitle.trim()) {
                onEdit(task.id, newTitle);
              }
            }}
            title="Edit task"
          >
            ✏️
          </button>
          <button 
            className="btn btn-sm btn-outline-danger" 
            onClick={() => onDelete(task.id)}
            title="Delete task"
          >
            🗑️
          </button>
        </div>
      </div>
    </li>
  );
}
