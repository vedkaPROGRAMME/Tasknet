import React, { useState, useEffect } from 'react';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import { api } from './services/api';

function App() {
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        loadTasks();
    }, []);

    const loadTasks = async () => {
        try {
            setLoading(true);
            setError(null);
            const data = await api.getTasks();
            setTasks(data);
        } catch (err) {
            setError('Failed to load tasks. Please check if the backend is running.');
            console.error('Error loading tasks:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleTaskCreated = async (taskData) => {
        const newTask = await api.createTask(taskData);
        setTasks([newTask, ...tasks]);
    };

    const handleTaskUpdate = async (id, updates) => {
        const updatedTask = await api.updateTask(id, updates);
        setTasks(tasks.map(task => task.id === id ? updatedTask : task));
    };

    const handleTaskDelete = async (id) => {
        await api.deleteTask(id);
        setTasks(tasks.filter(task => task.id !== id));
    };

    return (
        <div className="app">
            <header className="app-header">
                <div className="container">
                    <h1>📝 TaskNest</h1>
                    <p className="subtitle">Simple task management for focused work</p>
                </div>
            </header>

            <main className="container">
                <section className="task-form-section">
                    <h2>Create New Task</h2>
                    <TaskForm onTaskCreated={handleTaskCreated} />
                </section>

                <section className="task-list-section">
                    <div className="section-header">
                        <h2>Your Tasks</h2>
                        <span className="task-count">
                            {tasks.length} {tasks.length === 1 ? 'task' : 'tasks'}
                        </span>
                    </div>

                    {loading && <div className="loading">Loading tasks...</div>}

                    {error && (
                        <div className="error">
                            <p>{error}</p>
                            <button onClick={loadTasks}>Retry</button>
                        </div>
                    )}

                    {!loading && !error && (
                        <TaskList
                            tasks={tasks}
                            onTaskUpdate={handleTaskUpdate}
                            onTaskDelete={handleTaskDelete}
                        />
                    )}
                </section>
            </main>

            <footer className="app-footer">
                <p>TaskNest - SRE Bootcamp Project</p>
            </footer>
        </div>
    );
}

export default App;
