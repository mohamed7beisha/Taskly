import React, { useState } from "react";
import { db, Task } from "./db";
import { useLiveQuery } from "dexie-react-hooks";
import "./styles/App.css";
import SortSelect from './components/Sort';
import FilterPrioritySelect from "./components/FilterPrioritySelect";
import FilterStatusSelect from "./components/FilterStatusSelect";
import { AddTaskIcon, DeleteIcon } from "./components/Icons";
import PrioritySelect from "./components/PrioritySelect";
import StatusSelect from "./components/StatusSelect";
import TaskPrioritySelect from "./components/TaskPrioritySelect";
import TaskStatusSelect from "./components/TaskStatusSelect"; 

function App() {
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState<"date" | "priority">("date");
  const [filterPriority, setFilterPriority] = useState<"all" | "high" | "medium" | "low">("all");
  const [filterStatus, setFilterStatus] = React.useState<"all" | "pending" | "inProgress" | "done">("all");

  const [showForm, setShowForm] = useState(false);
  const [newTask, setNewTask] = useState<Task>({
    name: "",
    priority: "medium",
    status: "pending",
    dateAdded: Date.now(),
  });

  const tasks = useLiveQuery(async () => {
    let allTasks = await db.tasks.toArray();

    if (filterPriority !== "all") {
      allTasks = allTasks.filter((t) => t.priority === filterPriority);
    }
    if (filterStatus !== "all") {
      allTasks = allTasks.filter((t) => t.status === filterStatus);
    }

    if (search.trim()) {
      allTasks = allTasks.filter((t) =>
        t.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (sortBy === "date") {
      allTasks.sort((a, b) => b.dateAdded - a.dateAdded);
    } else if (sortBy === "priority") {
      const order = { high: 1, medium: 2, low: 3 };
      allTasks.sort((a, b) => order[a.priority] - order[b.priority]);
    }

    return allTasks;
  }, [search, sortBy, filterPriority, filterStatus]);

  const saveTask = async () => {
    if (!newTask.name.trim()) return alert("Task name is required!");
    await db.tasks.add({
      ...newTask,
      dateAdded: Date.now(),
    });
    setNewTask({ name: "", priority: "medium", status: "pending", dateAdded: Date.now() });
    setShowForm(false);
  };

  return (
    <div className="app">

      <h1 className="title">Your To Do</h1>

        <input
          type="text"
          id="task-search"
          className="search-input"
          placeholder="Search your tasks"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />


      <div className="controls">
        <SortSelect sortBy={sortBy} setSortBy={setSortBy} />

        <FilterPrioritySelect
          filterPriority={filterPriority}
          onChange={(val) => setFilterPriority(val as any)}
        />

        <FilterStatusSelect
          filterStatus={filterStatus}
          onChange={(val) => setFilterStatus(val as any)}
        />


        <button type="submit" className="add-task-btn" onClick={() => setShowForm(true)}>
          <span>Add Task</span>
          <AddTaskIcon/>
        </button>
      </div>

      <div className="tasks-wrap">
        {tasks && tasks.length > 0 ? (
          tasks.map((task) => (
            <div key={task.id} className={`task-box ${task.status}`}>
                <h3 className="task-name">{task.name}</h3>

                <StatusSelect
                  value={task.status}
                  onChange={(status) =>
                    db.tasks.update(task.id!, { status })
                  }
                />

                <PrioritySelect
                  value={task.priority}
                  onChange={async (priority) => {
                    await db.tasks.update(task.id!, { priority });
                  }}
                />

                <span className="task-date">{new Date(task.dateAdded).toLocaleString()}</span>
                <button
                  onClick={async () => {
                    if (task.id !== undefined) {
                      await db.tasks.delete(task.id);
                    }
                  }}
                  className="delete-btn"
                >
                  <DeleteIcon />
                </button>
            </div>
          ))
        ) : (
          <p className="no-data">No tasks found</p>
        )}
      </div>

      {showForm && (
        <div className="modal">
          <div className="modal-box">
            <h2 className="modal-title">Add New Task</h2>

            <div className="input-wrapper">
              <label className="modal-label">Task Name</label>
              <input
                type="text"
                className="modal-input"
                placeholder="Task name"
                value={newTask.name}
                maxLength={25}
                onChange={(e) => setNewTask({ ...newTask, name: e.target.value })}
              />
            </div>

            <div className="input-wrapper">
              <label className="modal-label">Priority</label>
              <TaskPrioritySelect
                value={newTask.priority}
                onChange={(value) => setNewTask({ ...newTask, priority: value })}
              />
            </div>

            <div className="input-wrapper">
              <label className="modal-label">Status</label>
              <TaskStatusSelect
                value={newTask.status}
                onChange={(value) => setNewTask({ ...newTask, status: value })}
              />
            </div>

            <div className="modal-actions">
              <button className="btn-cancel" onClick={() => setShowForm(false)}>Cancel</button>
              <button className="btn-save" onClick={saveTask}>Save</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;