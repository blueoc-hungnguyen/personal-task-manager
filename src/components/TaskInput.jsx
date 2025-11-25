import { useRef, useState } from "react";

export default function TaskInput({ onAdd }) {
  const inputRef = useRef(null);
  const [priority, setPriority] = useState("normal");
  const [deadline, setDeadline] = useState("");

  const handleAdd = () => {
    if (!inputRef.current.value.trim()) return;
    onAdd(inputRef.current.value, priority, deadline);
    inputRef.current.value = "";
    setPriority("normal");
    setDeadline("");
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleAdd();
    }
  };

  return (
    <div className="task-input-wrapper">
      <input
        ref={inputRef}
        className="form-control"
        placeholder="Enter a new task..."
        autoFocus
        onKeyPress={handleKeyPress}
      />

      <select 
        className="form-select" 
        value={priority}
        onChange={(e) => setPriority(e.target.value)}
      >
        <option value="normal">Normal</option>
        <option value="high">High Priority</option>
      </select>

      <input 
        type="date" 
        className="form-control" 
        value={deadline}
        onChange={(e) => setDeadline(e.target.value)} 
        title="Set deadline"
      />

      <button className="btn btn-primary" onClick={handleAdd}>
        ➕ Add Task
      </button>
    </div>
  );
}
